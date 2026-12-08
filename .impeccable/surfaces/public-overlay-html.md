---
version: 1
slug: "public-overlay-html"
primary_target: "public/overlay.html"
related_targets: ["public/control.html"]
---

## Scope
Overlay `/overlay` (Experience: the board itself is the work, shown full-size during intermissions while the camera pans) and the control panel `/control` with Big screen mode (Operate, phone courtside). One world across both.

## Direction contract
THESIS: The board is a piece of painted volleyball court. Each team card is that team's floor, crossed by white court lines that cast the same long extruded shadow as the lettering. Refuses the broadcast default of navy bars, slants and neon accent.
OWN-WORLD: Apron navy #10192e as the free zone around the court; team color as matte painted floor; line white #f4f2ea; scorer-card white with ink #10192e. Prompt Black only. 8px white lines, square ends, no rounded corners anywhere, no gradients except the floor's soft overhead light.
STORY: A viewer reads both scores and sets at a glance over moving video; a point lands as a ball mark on the floor. The scorekeeper taps a half of the court to score.
FIRST VIEWPORT: Left column at x168 y84, 628 wide: title painted on an apron plate, white boundary-line bar holding timer and total, two floor cards in the owner's fixed card layout, set count on a white flip card, score bottom right at 126px.
FORM: Painted Court, position 2 of 7 on the grounded list (user chose it over the dealt candidate). seed:d3bd2d3a185a2bac
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Signature
Ball mark: when a score rises, an impact ring expands from the score on that team's floor and the floor briefly lifts in light. Every text change slides up like a click counter.

## Constraints
Card layout and Prompt Black are owner-pinned. Operator picks team colors freely; ink flips white/black.
