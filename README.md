# flip7

Scorekeeper for Flip 7 with player stats.

A single-page app (`index.html`, plain HTML/CSS/JavaScript, no build step) for scoring the Flip 7 card game round by round:

- Tap each player's number cards, modifiers, ×2 and busts; ✓ moves to the next player.
- Flip 7 bonus (+15), the race to 200, and the winner (with confetti) are handled automatically.
- Every round is kept with its cards, so each game has a full round-by-round log.
- Stats: wins, bust rate, best round, a score-race chart, average score by round number, and a player-styles chart (safe rounds vs. average score when safe).

Games are saved in each browser's local storage, so no account or server is needed. A service worker (`sw.js`) caches the app so it opens without a signal; when online it always loads the latest version first. History can be exported from the History tab as CSV.

## Deploy

Any static host works. Point it at the repo root; there is nothing to build.

## License and disclaimer

Released under the [MIT License](LICENSE): fork it, change it, make it your own.

This is an unofficial, fan-made scorekeeper. It is not affiliated with or endorsed by the publisher of the Flip 7 card game, and "Flip 7" is used only to say which game it keeps score for.
