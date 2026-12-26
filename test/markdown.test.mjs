import assert from 'node:assert/strict';
import test from 'node:test';
import { inline, parseSource, toHtml } from '../scripts/markdown.mjs';

test('headings, paragraphs and lists', () => {
	assert.equal(
		toHtml('First line\nsecond line.\n\n## 1. Title\n\n- one\n- two\n'),
		'<p>First line second line.</p>\n<h2>1. Title</h2>\n<ul>\n\t<li>one</li>\n\t<li>two</li>\n</ul>',
	);
});

test('bold, italic, code and links', () => {
	assert.equal(
		inline('**Only** on *your* phone, package `a.b_c`, see [Google](https://policies.google.com/privacy).'),
		'<strong>Only</strong> on <em>your</em> phone, package <code>a.b_c</code>, see <a href="https://policies.google.com/privacy">Google</a>.',
	);
});

test('nothing inside a code span is read as Markdown', () => {
	assert.equal(inline('`a*b*c` and `[x](y)` and `<p>`'), '<code>a*b*c</code> and <code>[x](y)</code> and <code>&lt;p&gt;</code>');
});

test('text is escaped, a block of HTML is kept', () => {
	assert.equal(toHtml('a < b & c'), '<p>a &lt; b &amp; c</p>');
	assert.equal(toHtml('<p lang="vi">Xin chào</p>'), '<p lang="vi">Xin chào</p>');
});

test('what the converter does not support is refused, not passed on', () => {
	assert.throws(() => toHtml('# Title'), /Only "## " headings/);
	assert.throws(() => toHtml('Intro:\n- one'), /blank line/);
});

test('front matter', () => {
	assert.deepEqual(parseSource('---\ntitle: A: B\nupdated: 2026-10-18\n---\n\nBody\n', 'x.md'), {
		fields: { title: 'A: B', updated: '2026-10-18' },
		body: '\nBody\n',
	});
	assert.throws(() => parseSource('Body', 'x.md'), /x.md: no front matter/);
});
