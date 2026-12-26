import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGUAGES } from './languages.mjs';
import { parseSource, toHtml } from './markdown.mjs';

const KINDS = ['play', 'personal', 'service'];

const escape = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function parseDate(value, file) {
	const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value ?? '');
	const date = match && new Date(Date.UTC(+match[1], match[2] - 1, +match[3]));
	if (!date || date.getUTCDate() !== +match[3] || date.getUTCMonth() !== match[2] - 1) {
		throw new Error(`${file}: "updated" must be a date as YYYY-MM-DD`);
	}
	return { year: +match[1], month: +match[2], day: +match[3] };
}

function readSource(root, file) {
	if (!existsSync(path.join(root, file))) throw new Error(`${file} is missing`);
	return parseSource(readFileSync(path.join(root, file), 'utf8'), file);
}

function loadApp(root, app) {
	if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(app.slug ?? '')) throw new Error(`Bad slug: ${app.slug}`);
	if (!KINDS.includes(app.kind)) throw new Error(`${app.slug}: kind must be one of ${KINDS.join(', ')}`);
	if (app.kind === 'play' && !app.package) throw new Error(`${app.slug}: a Play app needs "package"`);
	if (app.listed && !app.summary) throw new Error(`${app.slug}: a listed app needs "summary"`);
	if (!app.languages?.length) throw new Error(`${app.slug}: no languages`);

	const folder = `content/${app.slug}`;
	const policies = app.languages.map(language => {
		if (!LANGUAGES[language]) throw new Error(`${app.slug}: unknown language ${language}`);
		const file = `${folder}/privacy.${language}.md`;
		const { fields, body } = readSource(root, file);
		if (!fields.title) throw new Error(`${file}: no title`);
		return { language, file, title: fields.title, updated: fields.updated, date: parseDate(fields.updated, file), body };
	});

	const expected = new Set(policies.map(policy => path.basename(policy.file)).concat('about.md'));
	const extra = readdirSync(path.join(root, folder)).filter(name => !expected.has(name));
	if (extra.length) throw new Error(`${folder}: not in site.json: ${extra.join(', ')}`);

	const sections = body => body.split('\n').filter(line => line.startsWith('## ')).length;
	for (const policy of policies) {
		if (policy.updated !== policies[0].updated || sections(policy.body) !== sections(policies[0].body)) {
			throw new Error(`${policy.file} and ${policies[0].file} differ in date or in number of sections: a policy changes in every language at once`);
		}
	}

	const aboutFile = `${folder}/about.md`;
	const about = existsSync(path.join(root, aboutFile)) ? { file: aboutFile, ...readSource(root, aboutFile) } : null;
	return { ...app, policies, about };
}

export function loadSite(root) {
	const site = JSON.parse(readFileSync(path.join(root, 'site.json'), 'utf8'));
	const apps = site.apps.map(app => loadApp(root, app));
	const slugs = apps.map(app => app.slug);
	const known = readdirSync(path.join(root, 'content'));
	const stray = known.filter(name => !slugs.includes(name));
	if (stray.length || new Set(slugs).size !== slugs.length) {
		throw new Error(`content/ and site.json disagree: ${stray.join(', ') || 'a slug is listed twice'}`);
	}
	return { ...site, apps, style: readFileSync(path.join(root, 'layout/style.css'), 'utf8') };
}

function page(site, { language, title, listed, source, main }) {
	return `<!doctype html>
<!-- Generated from ${source} by scripts/build.mjs. Edit the source, then run "npm run build". -->
<html lang="${language}">
<head>
<meta charset="utf-8">
${listed ? '' : '<meta name="robots" content="noindex">\n'}<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<style>
${site.style.trim().replace(/^/gm, '\t')}
</style>
</head>
<body>
<main>
${main}
</main>
</body>
</html>
`;
}

function policyPage(site, app, policy) {
	const strings = LANGUAGES[policy.language];
	const languages = app.languages
		.map(language => (language === policy.language ? LANGUAGES[language].name : `<a href="../${language}/">${LANGUAGES[language].name}</a>`))
		.join(' · ');
	return page(site, {
		language: policy.language,
		title: `${strings.policy} — ${app.name}`,
		listed: app.listed,
		source: policy.file,
		main: [
			`<p class="lang">${languages}</p>`,
			`<h1>${escape(policy.title)}</h1>`,
			`<p class="meta">${escape(strings.meta(policy.date, site.developer))}</p>`,
			'',
			toHtml(policy.body),
		].join('\n'),
	});
}

function chooserPage(site, app) {
	const choices = app.languages.map(language => `\t<li><a href="${language}/" lang="${language}">${LANGUAGES[language].choice}</a></li>`);
	return page(site, {
		language: 'en',
		title: `Privacy Policy — ${app.name}`,
		listed: app.listed,
		source: 'site.json',
		main: [`<h1>${escape(app.name)} — Privacy Policy</h1>`, '<ul class="choices">', ...choices, '</ul>'].join('\n'),
	});
}

const mail = site => `<a href="mailto:${site.contact}">${site.contact}</a>`;

function aboutPage(site, app) {
	const words = ['en', ...app.languages.filter(language => language !== 'en')]
		.filter(language => app.languages.includes(language))
		.map(language => (language === 'en' ? LANGUAGES.en.policy : `<span lang="${language}">${LANGUAGES[language].policy}</span>`));
	return page(site, {
		language: 'en',
		title: app.about.fields.title ?? app.name,
		listed: app.listed,
		source: app.about.file,
		main: [
			`<h1>${escape(app.name)}</h1>`,
			toHtml(app.about.body),
			`<p><a href="privacy/">${words.join(' / ')}</a> · ${mail(site)}</p>`,
			`<p class="meta"><a href="../">${escape(site.developer)}</a></p>`,
		].join('\n'),
	});
}

function homePage(site) {
	const sections = site.apps.filter(app => app.listed).flatMap(app => [
		`<h2>${escape(app.name)}</h2>`,
		`<p>${escape(app.summary)}</p>`,
		`<p><a href="${app.slug}/privacy/">Privacy Policy</a> · ${mail(site)}</p>`,
		...(app.kind === 'play'
			? [`<p class="muted">Get it on Google Play: <a href="https://play.google.com/store/apps/details?id=${app.package}">${app.package}</a></p>`]
			: []),
	]);
	return page(site, {
		language: 'en',
		title: `${site.developer} — Apps`,
		listed: true,
		source: 'site.json',
		main: [`<h1>${escape(site.developer)}</h1>`, ...sections].join('\n'),
	});
}

/** Every generated page, as a map from its path in the repository to its HTML. */
export function render(root) {
	const site = loadSite(root);
	const pages = new Map([['index.html', homePage(site)]]);
	for (const app of site.apps) {
		if (app.about) pages.set(`${app.slug}/index.html`, aboutPage(site, app));
		pages.set(`${app.slug}/privacy/index.html`, chooserPage(site, app));
		for (const policy of app.policies) {
			pages.set(`${app.slug}/privacy/${policy.language}/index.html`, policyPage(site, app, policy));
		}
	}
	return pages;
}

/** The generated pages whose committed copy is missing or differs. */
export function stale(root) {
	return [...render(root)].filter(([file, html]) => {
		const target = path.join(root, file);
		return !existsSync(target) || readFileSync(target, 'utf8') !== html;
	}).map(([file]) => file);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
	for (const [file, html] of render(root)) {
		mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
		writeFileSync(path.join(root, file), html);
		console.log(file);
	}
}
