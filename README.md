# operationd8979.github.io

Developer website of **Hoàng Dũng IT**, served by GitHub Pages at
https://operationd8979.github.io — the Website named in every Google Play listing.

- `index.html` — the developer page, one section per app.
- `<app>/privacy/{vi,en,ja}/` — each app's privacy policy (Task Manager: `task-manager/`,
  FlashCard: `flashcard/`, which also has the home page Google's sign-in screen links to).
- `app-ads.txt` — added at the root once the AdMob account exists; one file covers every app.
- `.nojekyll` — serve the files as they are, without Jekyll.

Task Manager's pages come from its repository's `docs/release/site/`: edit them there first,
then copy here. `index.html` and `flashcard/` are edited here.
