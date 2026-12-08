# Scoreboard

A live scoreboard for streams, running on Cloudflare Workers.

- `/overlay` is the 1920x1080 board. Add it to OBS as a Browser source (width 1920, height 1080). The background is transparent.
- `/control` is where you change things: scores, sets, names, colors, title, timer. It also has Big screen mode (two halves in the team colors, tap a half for +1, small -1 button in the corner).

Changes appear on the overlay instantly, through a WebSocket.

## Run it on your computer

1. Install Node.js, then in this folder run `npm install`.
2. Run `npm run dev`.
3. Open http://localhost:8787/control and http://localhost:8787/overlay?bg=white
4. In the control page, type the admin key `test` (it comes from the `.dev.vars` file).

`?bg=white` only paints a background so you can see the board in a normal browser. Leave it off in OBS.

## Put it online

1. `npx wrangler login`
2. `npx wrangler secret put ADMIN_KEY` and type a password. Only people who know it can change the score. Anyone can watch the overlay.
3. `npm run deploy`

Wrangler prints your address, like `https://scoreboard.yourname.workers.dev`. Use `/overlay` in OBS and `/control` on your phone. Paste the admin key into the control page once. The browser remembers it.

## Notes

- Icons: paste a link to an image (it must start with https://) or an emoji.
- Text color on each card switches between white and black to stay readable on the card color.
- Names, subtitle and title that are too wide scroll left and back.
- The font (Prompt) is included in `public/fonts`, so the overlay does not depend on Google Fonts.

## Files

- `src/index.js` the Worker and the Durable Object that remembers the scores
- `public/overlay.html` the board
- `public/control.html` the control panel
- `public/fonts/` the Prompt font files (SIL Open Font License)
- `wrangler.jsonc` Cloudflare settings
