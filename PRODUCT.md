# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Two groups.

- Viewers of a volleyball livestream, mostly on phones and TVs, who see the overlay on top of the match video. The board is shown full-size during intermissions while the camera pans around the venue, so it sits over moving, uncontrolled footage.
- The scorekeeper, who runs the control panel on a phone near the court (often one-handed, in varying light) and taps +1 for each point.

## Product Purpose
A live scoreboard for volleyball streams. Scores, sets, team names and a match timer update on the overlay the instant the scorekeeper taps. Success: a viewer reads both scores and the set count at a glance during an intermission, and the scorekeeper never fumbles a point.

## Positioning
Runs entirely on a free Cloudflare Worker with a Durable Object, no subscription scoreboard service. The overlay animates every change like a click counter (numbers slide up), and each team card takes any color the operator picks.

## Operating Context
- The overlay is a 1920x1080 transparent browser source in OBS. The board occupies the left side of the frame.
- The control panel and its Big screen mode (two tap-halves in team colors, +1 on tap, small -1) are used on a phone.
- The project is built and deployed from a phone and an internet cafe PC through GitHub and Cloudflare, so there is no local build step to rely on.

## Capabilities and Constraints
- Two teams. Each has name, subtitle, icon (image link or emoji), card color, score (0-9999), sets (0-99).
- Title, timer (start, pause, reset) and a combined score total.
- Fixed by the owner: the card layout. Inside each card the arrangement stays: team name with icon on top, subtitle under the name, set label with a counter box, big score bottom right. Card size and the left-side column position stay too.
- Text color on a card switches between white and black for contrast against the operator-chosen card color.
- Static files with no build step, system and Google Fonts only. Everything except the card layout may change.

## Brand Commitments
- Font: Prompt Black (Google Fonts, Prompt weight 900).
- Slide-up number and text animation on every change, and a flash when a score goes up.
- Owner's own original mockup (card layout) is binding for the card.

## Evidence on Hand
No logos, team icons, sponsor marks or photos supplied. Team names, subtitles and icons are entered by the operator at match time.

## Product Principles
- Legible over moving video first: big numerals, solid fields, no thin details.
- The operator's tap must feel instant and certain.
- Operator controls team color; the design must work for any color they choose.
- Motion confirms a change; it never delays reading it.

## Accessibility & Inclusion
Text must stay readable on any operator-chosen card color, at phone-screen scale. Control panel touch targets must be comfortable for a thumb.
