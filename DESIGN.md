---
name: Scoreboard
description: A painted volleyball court for live stream scoring, one world across the OBS overlay and the courtside control panel.
colors:
  apron-navy: "#10192e"
  apron-raised: "#17233f"
  line-white: "#f4f2ea"
  field-rule: "#3a4766"
  chalk-blue: "#bfcae3"
  faded-chalk: "#93a3c7"
  fault-red: "#ff5a5f"
  default-floor-a: "#ff005c"
  default-floor-b: "#90e0d0"
typography:
  score:
    fontFamily: "Prompt, sans-serif"
    fontSize: "126px"
    fontWeight: 900
    lineHeight: 1.25
    letterSpacing: "-3px"
  team-name:
    fontFamily: "Prompt, sans-serif"
    fontSize: "92px"
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: "-4px"
  title-plate:
    fontFamily: "Prompt, sans-serif"
    fontSize: "92px"
    fontWeight: 900
    lineHeight: "104px"
    letterSpacing: "-2px"
  set-label:
    fontFamily: "Prompt, sans-serif"
    fontSize: "82px"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-2px"
  set-numeral:
    fontFamily: "Prompt, sans-serif"
    fontSize: "52px"
    fontWeight: 900
    lineHeight: "80px"
  boundary-bar:
    fontFamily: "Prompt, sans-serif"
    fontSize: "46px"
    fontWeight: 900
    lineHeight: "77px"
  subtitle:
    fontFamily: "Prompt, sans-serif"
    fontSize: "42px"
    fontWeight: 900
    lineHeight: 1.25
  panel-numeral:
    fontFamily: "Prompt, system-ui, sans-serif"
    fontSize: "48px"
    fontWeight: 900
    lineHeight: 1
    fontFeature: "tnum"
  panel-headline:
    fontFamily: "Prompt, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  panel-title:
    fontFamily: "Prompt, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  panel-button:
    fontFamily: "Prompt, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 900
    lineHeight: 1
  panel-input:
    fontFamily: "Prompt, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 500
    lineHeight: 1.2
  panel-body:
    fontFamily: "Prompt, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.4
  panel-label:
    fontFamily: "Prompt, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  none: "0px"
spacing:
  label: "6px"
  inline: "12px"
  stack: "14px"
  gutter: "16px"
  zone: "28px"
components:
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.line-white}"
    typography: "{typography.panel-button}"
    rounded: "{rounded.none}"
    padding: "0 18px"
    height: "52px"
  button-solid:
    backgroundColor: "{colors.line-white}"
    textColor: "{colors.apron-navy}"
    typography: "{typography.panel-button}"
    rounded: "{rounded.none}"
    height: "64px"
    width: "100%"
  button-fault:
    backgroundColor: "transparent"
    textColor: "{colors.fault-red}"
    typography: "{typography.panel-button}"
    rounded: "{rounded.none}"
    height: "52px"
  input-field:
    backgroundColor: "{colors.apron-raised}"
    textColor: "{colors.line-white}"
    typography: "{typography.panel-input}"
    rounded: "{rounded.none}"
    padding: "12px 12px 10px"
  boundary-bar:
    backgroundColor: "{colors.line-white}"
    textColor: "{colors.apron-navy}"
    typography: "{typography.boundary-bar}"
    rounded: "{rounded.none}"
    padding: "0 18px"
    height: "77px"
    width: "605px"
  title-plate:
    backgroundColor: "{colors.apron-navy}"
    textColor: "{colors.line-white}"
    typography: "{typography.title-plate}"
    rounded: "{rounded.none}"
    padding: "0 20px 0 16px"
  set-flip-card:
    backgroundColor: "{colors.line-white}"
    textColor: "{colors.apron-navy}"
    typography: "{typography.set-numeral}"
    rounded: "{rounded.none}"
    width: "82px"
    height: "80px"
  floor-card:
    rounded: "{rounded.none}"
    width: "628px"
    height: "338px"
  fault-toast:
    backgroundColor: "{colors.fault-red}"
    rounded: "{rounded.none}"
    padding: "12px 18px"
---

# Design System: Scoreboard

## Overview

**Creative North Star: "The Painted Court"**

The board is a piece of painted volleyball court. Each team card is that team's floor: a matte field of whatever color the operator picks, crossed by white court lines, lit from above by one soft overhead light. Everything that stands on the floor (lettering, the attack line, the scorer's flip card) casts the same long extruded shadow down and to the right, so the whole board reads as one lit surface rather than a stack of broadcast bars. Around the court sits the apron, a deep navy free zone that holds the title plate and the entire control panel.

The overlay is dense, heavy and built to be read at a glance over moving, uncontrolled venue footage: huge Prompt Black numerals, solid fields, no thin detail. The control panel is the same court seen by the scorekeeper at night courtside: navy apron, white painted lines separating zones instead of boxes, flat floor strips in the team colors, thumb-sized square buttons. Big screen mode is the court from above, two halves split by a white center line.

The system explicitly refuses the broadcast default of navy bars, slants and neon accent. There are no rounded rectangles, no glass, no gradients beyond the overhead light, and no second typeface.

**Key Characteristics:**
- Operator-chosen floor color on every team surface; the system owns only the apron, the lines and the two inks.
- One long extruded shadow (about 26 degrees down-right) shared by type, lines and the flip card.
- Prompt Black everywhere a viewer or a thumb has to find something.
- Square ends: zero radius on every rectangle.
- Every text change rolls up like a click counter; a point lands as a ball mark on the floor.

## Colors

A two-ink system on navy apron and operator paint: the system supplies the apron, the white lines and the ink, and the teams supply the floor.

### Primary
- **Apron Navy** (#10192e): the free zone around the court. Title plate default, control panel background, ink on white surfaces (boundary bar, flip card, solid button) and the dark ink on pale floors. Also the browser theme color.
- **Line White** (#f4f2ea): painted court line white, slightly warm, never pure white. Court lines, the boundary bar, the flip card, the light ink on dark floors, all control-panel text, outline button strokes and the focus ring.

### Tertiary (operator paint)
- **Team floor** (runtime `--c`): any hex the operator picks. Fills the overlay card, the control panel floor strip and +1 buttons, and one half of Big screen. Its shadow color is the floor itself multiplied to 55% (`rgb(r*0.55, g*0.55, b*0.55)`).
- **Default Floor A** (#ff005c) and **Default Floor B** (#90e0d0): only the Worker's starting values for a fresh match. They are placeholders the operator overwrites, not brand colors.

### Neutral
- **Apron Raised** (#17233f): input field fill on the control panel, one step up from the apron.
- **Field Rule** (#3a4766): resting input underline, color-picker frame and scrollbar thumb.
- **Chalk Blue** (#bfcae3): field labels and the connection status text.
- **Faded Chalk** (#93a3c7): input placeholder text only.
- **Fault Red** (#ff5a5f): destructive and error states only: the "New match" button, the offline status square, the error toast.

### Named Rules
**The Operator's Floor Rule.** The system never fixes a team color. Every surface that carries team paint must stay legible on any hex the operator picks, so ink is computed, never chosen.

**The Two-Ink Rule.** Text on a floor is either Apron Navy or Line White, nothing else. Text backed by the long shadow flips to navy only when perceived brightness `(299R + 587G + 114B) / 1000` exceeds 200; flat text with no shadow (control-panel floor strips, +1 buttons, the Big screen -1) takes whichever of the two has the higher WCAG contrast.

**The Overhead Light Rule.** The only gradient in the system is the floor's soft overhead light: `radial-gradient(120% 90% at 18% 0%, rgba(255,255,255,.16), transparent 60%)` laid over the floor (Big screen moves the center to 30% 0%). Nothing else is gradated.

## Typography

**Display Font:** Prompt Black 900 (self-hosted, `font-display: block`, latin, latin-ext and thai subsets)
**Body Font:** Prompt Medium 500 (self-hosted, `font-display: swap`), control panel only

**Character:** One geometric Thai-Latin family at its heaviest. Black carries every number, name and button; Medium is reserved for what the scorekeeper types and reads up close.

### Hierarchy
- **Score** (900, 126px, line-height 1.25, -3px): each team's points, bottom right of the card. The largest thing on the board.
- **Team Name** (900, 92px, line-height 1.1, -4px): top left of the card, with the icon (70px emoji or 72px-tall image) after it.
- **Title Plate** (900, 92px, 104px line, -2px): match title on the apron plate.
- **Set Label** (900, 82px, line-height 1, -2px): the lowercase word "set" beside the flip card.
- **Set Numeral** (900, 52px, 80px line): sets won, on the flip card.
- **Boundary Bar** (900, 46px, 77px line): the clock and combined total on the white bar. Each clock digit sits in a fixed 0.72em slot (colons 0.34em) so the time never jitters.
- **Subtitle** (900, 42px, line-height 1.25): under the team name, max 340px wide.
- **Panel Numeral** (900, 48px, line-height 1, tabular): control-panel score, sets and clock.
- **Panel Headline / Title** (900, 30px / 26px, line-height 1.05, -0.01em): page and zone headings.
- **Panel Button** (900, 18px; 22px on the solid "Open big screen" button; 24px on +1).
- **Panel Input** (500, 18px, line-height 1.2), **Panel Body** (500, 16px, line-height 1.4), **Panel Label** (500, 14px, Chalk Blue).
- **Big screen** scales with the viewport: name `min(5.5vw, 7vh)`, score `min(30vh, 17vw)`; in portrait `min(8vw, 4.5vh)` and `min(24vw, 22vh)`.

### Named Rules
**The One Family Rule.** Prompt is the only typeface. Black 900 for anything read at a distance or tapped; Medium 500 only for form text, labels and body copy on the control panel.

**The Slot Rule.** Text that would overflow its slot never shrinks or wraps: it scrolls left to reveal the rest and returns (marquee, `4s + overflow/40` per cycle, ease-in-out).

## Layout

The overlay is a fixed 1920x1080 transparent canvas. The board is a single left column at x168, y84, 628px wide: title plate (sized to its text, max 628px), the 605px boundary bar with a 3px gap below, then two 338px floor cards stacked with no gap. Inside each card the owner's layout is fixed: name and icon top left at 16px inset, subtitle at top 74px, set row right-aligned at top 92px, score right-aligned at top 174px, attack line at top 306px, half-width center line at the seam between the two cards.

The control panel is a single column, max 920px, with a 16px side gutter and 20px top padding. Zones are separated by 28px and a 4px Line White rule on top of each, never by boxes. Fields stack at 14px, labels sit 6px above their input, rows and button groups gap 10 to 12px. Team sections sit in an `auto-fit, minmax(290px, 1fr)` grid, so they pair side by side on wide screens and stack on phones. Each counter is a `64px 1fr 96px` grid: -1, the numeral, +1.

Big screen fills the viewport: two equal halves, side by side in landscape and stacked in portrait, on a Line White field with a 12px gap that reads as the center line. The -1 button sits 16px from the bottom left of each half; Exit is centered at the top.

### Named Rules
**The Lines Not Boxes Rule.** Panels are zones of the court, separated by painted lines (4px Line White) rather than cards, borders or shadows.

## Elevation & Depth

Depth comes from one light source and one shadow. The floor is matte with a soft overhead light; everything standing on it casts a single hard, long extruded shadow toward the lower right, in the floor's own color darkened to 55%. There are no ambient, blurred or elevation shadows anywhere. The control panel is flat: its only depth is the extruded lettering on Big screen.

### Shadow Vocabulary
- **Long extrusion, overlay** (320 stacked copies, step `1.8px 0.87px 0`, color `var(--sh)`): about 26 degrees down-right. Applied as `text-shadow` to name, icon, subtitle, set label and score, and as `box-shadow` to the attack line and the flip card.
- **Long extrusion, Big screen** (600 stacked copies, step `0.005em 0.00242em 0`): the same angle in em units so it scales with the type and always reaches the edge.
- **Line over shadow** (court lines redrawn above the lettering in `rgb(134,133,129)` with `mix-blend-mode: lighten`): keeps lines white on open floor and darkens them where they pass through a shadow, so lines and lettering share one light.

### Named Rules
**The One Light Rule.** One angle (about 26 degrees), one shadow color (floor at 55%), one hard edge. If an element stands on the floor, it casts this shadow; if it does not, it casts none.

## Shapes

Square ends throughout: every rectangle has a 0px radius, including inputs, buttons, color swatches, the status square and the toast. Court lines are 8px (attack line) or 4px (each half of the center line, 8px combined at the seam), with square ends. The one curve in the system is the ball mark, a circle, because a ball leaves a round mark.

### Named Rules
**The Square End Rule.** No rounded corners on any rectangle. The circular ball mark is the only round form.

## Components

### Floor Card (signature)
The team's own floor, owner-pinned layout.
- **Corner Style:** square (0px), 628x338px, `overflow: hidden`.
- **Background:** operator floor color with the overhead light on top; color changes cross-fade over 0.6s.
- **Lines:** 8px attack line at top 306px casting the long extrusion; 4px center line flush at the seam edge.
- **Content:** name, icon, subtitle, set row and score, all in computed ink with the long extrusion.
- **Ball mark:** when the score rises, a Line White ring (150px, 12px stroke) centered on the score expands `scale(.3)` to `scale(3.2)` over 1100ms (`cubic-bezier(.2,.7,.3,1)`), stroke thinning 26px to 3px, fading out; the floor lifts with a Line White wash at 38% opacity fading over 900ms ease-out.

### Set Flip Card
- **Style:** Line White square, 82x80px, Apron Navy numeral, casting the long extrusion like the lettering.

### Boundary Bar
- **Style:** Line White strip, 605x77px, 18px side padding, Apron Navy clock and total separated by an 8x38px navy rule with 20px margins.

### Title Plate
- **Style:** Apron Navy plate (or the operator's plate color, ink computed by the Two-Ink Rule), padding 0 20px 0 16px, sized to its text up to 628px.

### Buttons
- **Shape:** square (0px), minimum 52px tall, 18px side padding.
- **Line (default):** transparent with a 3px Line White stroke and Line White Black-weight label.
- **Solid:** Line White fill, Apron Navy label, 64px tall, full width (the "Open big screen" action).
- **Floor (+1):** team floor fill and stroke, flat-ink label, 64px tall, 24px label.
- **Fault:** Fault Red stroke and label ("New match"), full width.
- **Hover / Active / Focus:** hover adds a 10% Line White wash; press drops 2px (`translateY(2px)`); focus shows a 3px Line White outline at 3px offset.

### Inputs / Fields
- **Style:** Apron Raised fill, no frame, 3px Field Rule underline, square, 18px Medium text, Line White caret.
- **Focus:** underline turns Line White; no glow.
- **Color picker:** 48px tall, full width, 3px Field Rule frame turning Line White on focus, square swatch.

### Floor Strip
- **Style:** a flat band of the team floor at the head of each team zone, 14px 16px padding, team name in Panel Title in flat ink, ellipsized.

### Big Screen Half
- **Style:** full half of the viewport in floor color with the overhead light, team name and score centered in computed ink with the em-based long extrusion.
- **Tap:** the whole half is the +1 target; on tap it flashes `brightness(1.35)` back to normal over 500ms (`cubic-bezier(.16,1,.3,1)`) and vibrates 20ms. Reduced motion removes the flash.

### Roll (text slot)
Every text and numeral on the overlay sits in a roll slot. On change, the old text slides up and out while the new text slides up in from below, 450ms `cubic-bezier(.2,.8,.2,1)`. The slot clips only while sliding, so the long extrusion is never cut at rest. First draw does not animate.

### Named Rules
**The Click Counter Rule.** Changes roll up; they never fade, scale or cross-dissolve. Motion confirms a change and is finished inside half a second.

## Do's and Don'ts

### Do:
- **Do** let the operator's floor color fill every team surface, and compute the ink from it with the Two-Ink Rule.
- **Do** cast the one long extrusion (about 26 degrees, floor at 55%) from anything that stands on the floor: lettering, the attack line, the flip card.
- **Do** use Prompt Black 900 for every number, name, heading and button.
- **Do** separate control-panel zones with a 4px Line White rule, not boxes.
- **Do** keep touch targets at least 52px tall, and 64px for score actions.
- **Do** roll every text change upward in 450ms.

### Don't:
- **Don't** round any rectangle; the circular ball mark is the only curve.
- **Don't** add gradients other than the floor's overhead light.
- **Don't** add blurred, ambient or elevation shadows.
- **Don't** introduce a second typeface or a system display face.
- **Don't** use broadcast-default navy bars, slanted panels or neon accents.
- **Don't** fix a team color in the design; team paint is always the operator's.
- **Don't** put text on a floor in any ink other than Apron Navy or Line White.
