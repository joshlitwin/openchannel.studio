# openchannel.studio

Open Channel: Josh Litwin's games. Served by GitHub Pages at https://openchannel.studio/ (moved from the joshlitwin.github.io repo on 21 December 2026). The games stay at joshlitwin.github.io, where players' saves are.

- `index.html`: the hub (one card per game).
- `temperance-lanes/`: the Temperance Lanes page (The Sign After Dark, Josh's picks of 17 December 2026); Since 18 December it opens as a website about the game (the Open Channel bar, the sign as a framed banner, the first loop showing under Play), not as the game's cover; Play goes to the friends release's cover at https://joshlitwin.github.io/bowl-rogue/play/.
  Set `FEEDBACK_URL` at the top of `temperance-lanes/index.html` to show the Send notes link.
- `temperance-lanes/presskit/`: the press kit (factsheet, screenshots, logo, share image, fonts). The Contact slot is empty until there is an address.
- `tools/check-pages.js`: screenshots of every page at 390x700, 360x600 and 1440x900, with checks (sideways scroll, outside requests, errors, bytes).
- `tools/temperance-lanes/`: `make-qr.js` (the desktop QR code; qrcode-generator 1.4.4, MIT) and `make-logo.js` (the wordmark PNGs).
