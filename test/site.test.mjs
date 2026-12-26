import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { render, stale } from '../scripts/build.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SOURCES = ['site.json', 'content', 'layout'];

function copyOfSources(t) {
	const copy = mkdtempSync(path.join(tmpdir(), 'site-'));
	t.after(() => rmSync(copy, { recursive: true, force: true }));
	for (const name of SOURCES) cpSync(path.join(root, name), path.join(copy, name), { recursive: true });
	return copy;
}

function edit(folder, file, change) {
	const target = path.join(folder, file);
	writeFileSync(target, change(readFileSync(target, 'utf8')));
}

function htmlFiles(folder, prefix = '') {
	return readdirSync(folder, { withFileTypes: true }).flatMap(entry => {
		if (entry.name === '.git' || entry.name === 'node_modules') return [];
		const relative = path.posix.join(prefix, entry.name);
		if (entry.isDirectory()) return htmlFiles(path.join(folder, entry.name), relative);
		return entry.name.endsWith('.html') ? [relative] : [];
	});
}

test('the committed pages are what the sources generate', () => {
	assert.deepEqual(stale(root), [], 'run "npm run build" and commit the pages');
});

test('every page in the repository has a source', () => {
	assert.deepEqual(htmlFiles(root).sort(), [...render(root).keys()].sort());
});

test('every address in use exists', () => {
	const lines = readFileSync(path.join(root, 'addresses-in-use.txt'), 'utf8').split('\n');
	const addresses = lines.filter(line => line.startsWith('/')).map(line => line.split(/\s+/)[0]);
	assert.ok(addresses.length > 0);
	for (const address of addresses) {
		const file = address.endsWith('/') ? `${address}index.html` : address;
		assert.ok(existsSync(path.join(root, file)), `${address} is in use and has no page`);
	}
});

test('links inside the site lead to a page', () => {
	for (const [file, html] of render(root)) {
		for (const [, href] of html.matchAll(/href="([^"]*)"/g)) {
			if (/^(https:|mailto:)/.test(href)) continue;
			assert.ok(href.endsWith('/'), `${file}: ${href} is neither https, mailto nor a folder`);
			const target = path.join(root, path.dirname(file), href, 'index.html');
			assert.ok(existsSync(target), `${file}: ${href} leads nowhere`);
		}
	}
});

test('an app that is not listed stays out of search results and off the home page', () => {
	const pages = render(root);
	const { apps } = JSON.parse(readFileSync(path.join(root, 'site.json'), 'utf8'));
	for (const app of apps) {
		const own = [...pages].filter(([file]) => file.startsWith(`${app.slug}/`));
		for (const [file, html] of own) {
			assert.equal(html.includes('<meta name="robots" content="noindex">'), !app.listed, file);
		}
		assert.equal(pages.get('index.html').includes(`href="${app.slug}/`), app.listed, app.slug);
	}
});

test('a policy that changed in one language only is refused', t => {
	const copy = copyOfSources(t);
	edit(copy, 'content/task-manager/privacy.en.md', text => text.replace('updated: 2026-10-18', 'updated: 2026-12-26'));
	assert.throws(() => render(copy), /changes in every language at once/);
});

test('a section added in one language only is refused', t => {
	const copy = copyOfSources(t);
	edit(copy, 'content/task-manager/privacy.vi.md', text => `${text}\n## 10. Mới\n\nNội dung.\n`);
	assert.throws(() => render(copy), /changes in every language at once/);
});

test('a language without its text, and a text without its language, are refused', t => {
	const copy = copyOfSources(t);
	edit(copy, 'site.json', text => text.replace('["vi", "en", "ja"]', '["vi", "en"]'));
	assert.throws(() => render(copy), /not in site.json: privacy.ja.md/);
	edit(copy, 'site.json', text => text.replace('["vi", "en"]', '["vi", "en", "ja", "ko"]'));
	assert.throws(() => render(copy), /unknown language ko/);
});

test('a date that is not a real day is refused', t => {
	const copy = copyOfSources(t);
	for (const language of ['vi', 'en']) {
		edit(copy, `content/flashcard/privacy.${language}.md`, text => text.replace('updated: 2026-12-24', 'updated: 2026-02-30'));
	}
	assert.throws(() => render(copy), /must be a date as YYYY-MM-DD/);
});

test('a new app gets its pages from one registry entry and its texts', t => {
	const copy = copyOfSources(t);
	edit(copy, 'site.json', text => {
		const site = JSON.parse(text);
		site.apps.push({ slug: 'new-app', name: 'New App', kind: 'play', package: 'a.b.c', languages: ['en'], listed: true, summary: 'Does things.' });
		return JSON.stringify(site);
	});
	cpSync(path.join(copy, 'content/flashcard/privacy.en.md'), path.join(copy, 'content/new-app/privacy.en.md'));
	const pages = render(copy);
	assert.ok(pages.has('new-app/privacy/index.html'));
	assert.ok(!pages.has('new-app/index.html'));
	assert.match(pages.get('new-app/privacy/en/index.html'), /<title>Privacy Policy — New App<\/title>/);
	assert.match(pages.get('index.html'), /<h2>New App<\/h2>\n<p>Does things\.<\/p>\n<p><a href="new-app\/privacy\/">Privacy Policy<\/a>/);
	assert.match(pages.get('index.html'), /details\?id=a\.b\.c/);
});
