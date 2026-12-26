# operationd8979.github.io

Developer website of **Hoàng Dũng IT**, served by GitHub Pages at
https://operationd8979.github.io — the Website named in every Google Play listing. The
privacy policy of every app and service is kept here and nowhere else.

| Path | What it is |
| --- | --- |
| `site.json` | The apps and services: `slug` (the folder in the address), `name`, `kind` (`play`, `personal`, `service`), `languages`, and `listed` (shown on the home page and open to search engines) |
| `content/<slug>/privacy.<language>.md` | The text of a policy, one file per language |
| `content/<slug>/about.md` | Optional: the page about the app at `/<slug>/` |
| `layout/style.css`, `scripts/` | The one look of every page, and the generator |
| `index.html`, `<slug>/**/index.html` | Generated pages. Never edit them |
| `app-ads.txt` | For AdMob; one file covers every app of the account |
| `addresses-in-use.txt` | The addresses that apps, Google Play and Google sign-in open |

GitHub Pages serves branch `main` as it is (`.nojekyll`), so the generated pages are committed
beside their sources and a merge publishes them within minutes.

## Change a policy

1. Edit `content/<slug>/privacy.<language>.md` in **every** language of the app and give them
   the same `updated` date. The build refuses a policy whose languages differ in date or in
   number of sections.
2. `npm run build`, then `npm test`. Commit the sources and the pages together.
3. For an app on Google Play, the Data safety answers in Play Console must say the same as
   the new text.

## Add an app or a service

1. Add its entry to `site.json`. A `play` app needs `package`; a `listed` one needs `summary`.
   An app for personal use that needs a public page (Google sign-in asks for one) gets
   `"listed": false`.
2. Write `content/<slug>/privacy.<language>.md` for each language, starting with

   ```
   ---
   title: <App> Privacy Policy
   updated: 2026-12-24
   ---
   ```

3. `npm run build`, `npm test`.
4. When an app, a store listing or a sign-in screen starts to open one of its pages, add the
   address to `addresses-in-use.txt`.

The pages of an app are `/<slug>/privacy/` (choose a language) and
`/<slug>/privacy/<language>/`. Once an address is in use it stays: an installed app keeps
opening it.

## The Markdown that is supported

`## ` headings, paragraphs, `- ` lists (a blank line before and after), `**bold**`, `*italic*`,
`` `code` `` and `[links](https://…)`. A block that starts with `<` is HTML and is kept as
written. Anything else stops the build.

A new language needs its strings in `scripts/languages.mjs`.
