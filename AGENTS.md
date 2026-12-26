# Developer website

The public website of the developer "Hoàng Dũng IT": the privacy policy of every app and
service, `app-ads.txt` and a home page. `README.md` says where everything is and how to
change a policy or add an app; read it first.

# Rules

- The rules shared by all factory repositories bind here too: section *Every change* of
  `plugins/factory/shared/conventions.md` on `main` of `operationd8979/app-factory`, and
  `shared/code-comments.md` before writing code.
- **This repository is public and a merge to `main` is live within minutes.** Every pull
  request waits for the owner's merge. Nothing private goes in: no name of a private
  repository, no path on the owner's machines, no key, no app that needs no public page.
- Never edit a generated page (`index.html`, `<slug>/**/index.html`). Edit `site.json`,
  `content/` or `layout/`, then `npm run build`.
- A policy says what the released app does. It changes in the same piece of work as the
  feature that changes what leaves the device, in every language at once.
- An address in `addresses-in-use.txt` never disappears.

# Commands

- `npm run build`: write the pages from the sources
- `npm test`: the pages match the sources, every address in use exists, links lead somewhere
