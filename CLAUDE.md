# openchannel.studio: the Open Channel games hub

Josh Litwin's studio hub, served by GitHub Pages at https://openchannel.studio/ (Josh, 21 December 2026: "The domain is to host the main page for the studio instead of joshlitwin.github.io"). The domain belongs to this repo only (`CNAME`). Never set it on the joshlitwin.github.io repo: GitHub would then move every game there too, and players' saves would not follow. The studio is **Open Channel**, named for Josh, not for any one game.

- Each game keeps its own repo and play URL (Temperance Lanes: joshlitwin/bowl-rogue, Kubb: kubbgame.ca, and so on); this repo holds the hub page and each game's marketing page, e.g. `temperance-lanes/`.
- Josh's marketing decisions and the research behind them live in the bowl-rogue repo: `docs/decisions/marketing.md` and `docs/marketing/` (knowledge base, strategy, site directions). Follow them here.
- Pages are self-contained HTML, no build step; self-hosted fonts, no cookies, no outside requests but the GoatCounter visit count (site code `openchannel`), real Open Graph tags in static HTML, phone first.
- Commit as Josh: `Josh Litwin <312256629+joshlitwin@users.noreply.github.com>`.
