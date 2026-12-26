const escape = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function inline(text) {
	return escape(text)
		.replace(/`([^`]+)`/g, '<code>$1</code>')
		.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
		.replace(/\*([^*]+)\*/g, '<em>$1</em>')
		.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => `<a href="${href.replace(/"/g, '&quot;')}">${label}</a>`);
}

/**
 * The subset the policies use: `## ` headings, paragraphs, `- ` lists, bold, italic, code and
 * links. A block that starts with `<` is HTML and is kept as written.
 */
export function toHtml(markdown) {
	return markdown
		.trim()
		.split(/\n{2,}/)
		.map(block => {
			const lines = block.split('\n');
			if (block.startsWith('<')) return block;
			if (block.startsWith('## ')) {
				if (lines.length > 1) throw new Error(`A heading takes one line: ${lines[0]}`);
				return `<h2>${inline(block.slice(3).trim())}</h2>`;
			}
			if (/^#/.test(block)) throw new Error(`Only "## " headings are supported: ${lines[0]}`);
			if (lines.every(line => line.startsWith('- '))) {
				return `<ul>\n${lines.map(line => `\t<li>${inline(line.slice(2).trim())}</li>`).join('\n')}\n</ul>`;
			}
			if (lines.some(line => line.startsWith('- '))) {
				throw new Error(`A list needs a blank line before and after it: ${lines[0]}`);
			}
			return `<p>${inline(lines.map(line => line.trim()).join(' '))}</p>`;
		})
		.join('\n');
}

/** Splits `---` front matter (plain `key: value` lines) from the body. */
export function parseSource(text, file) {
	const match = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
	if (!match) throw new Error(`${file}: no front matter`);
	const fields = {};
	for (const line of match[1].split('\n')) {
		const at = line.indexOf(':');
		if (at < 1) throw new Error(`${file}: not "key: value": ${line}`);
		fields[line.slice(0, at).trim()] = line.slice(at + 1).trim();
	}
	return { fields, body: match[2] };
}
