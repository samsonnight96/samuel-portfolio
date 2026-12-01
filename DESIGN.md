---
name: Samuel Ferla
description: Director and screenwriter portfolio set as a run of jazz session sleeves, one flat spot colour per work.
colors:
  house-orange: "#F05A28"
  ink: "#0B0B0B"
  ink-night: "#161514"
  paper: "#F4F1E8"
  spot-rose: "#F29BB2"
  spot-bone: "#E9DCC0"
  spot-sap: "#8DBF5A"
  spot-mustard: "#F2C230"
  spot-lilac: "#B9A3E3"
  spot-sky: "#4FB3E0"
  spot-signal-red: "#E2412F"
  spot-slate: "#8A8680"
  spot-cornflower: "#6F9BE8"
  spot-amber: "#E8893A"
typography:
  display:
    fontFamily: "Anton, Barlow Condensed, sans-serif"
    fontSize: "clamp(4.2rem, 13vw, 10.5rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "0.005em"
  headline:
    fontFamily: "Anton, Barlow Condensed, sans-serif"
    fontSize: "clamp(3.5rem, 8vw, 6.5rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "0.005em"
  title:
    fontFamily: "Anton, Barlow Condensed, sans-serif"
    fontSize: "3rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "0.005em"
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Barlow Condensed, Barlow, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0.08em"
  button:
    fontFamily: "Barlow Condensed, Barlow, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 700
    letterSpacing: "0.06em"
rounded:
  none: "0px"
spacing:
  gutter-mobile: "16px"
  gutter: "32px"
  section-mobile: "80px"
  section: "112px"
  container: "1440px"
components:
  button-slab:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0.7rem 3.6rem 0.7rem 1.6rem"
    height: "48px"
  button-slab-night:
    backgroundColor: "{colors.house-orange}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
  button-slab-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.6rem"
    height: "48px"
  button-slab-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  title-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.45rem 0.8rem"
  title-line-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.house-orange}"
  input-slip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.8rem 1rem"
---

# Design System: Samuel Ferla

## Overview

**Creative North Star: "The Session Sleeve"**

Every surface is printed like a mid-century jazz record sleeve. A section is one flat field of spot colour at full strength. Photographs keep their original colour and are cropped hard into a corner. Titles are tight condensed caps that sit on a shallow angle. Each work owns its own spot colour, and that colour travels with it: the hero, the tracklist band, the trailer frame, the drawer sleeve and the modal accents all take on the spot of the work being shown. The orange house colour belongs to the author and fills any field that is not about a particular work.

The page reads as a catalogue rather than a showreel. Fields stack edge to edge with 2px ink rules between them. Ink, paper and spot are the only inks; there are no soft cards, no gradients behind content, no shadows. Depth comes from crop and overprint, never from elevation. The light theme is the front of the sleeve: spot and paper grounds with ink type. The dark theme is a night session: ink grounds, and the spot carries the type, the buttons and the reversed states.

Motion is spent in a few places only: the hero title slides in on its angle, the hero photograph wipes in from the right, and the tracklist recolours and recrops. Everything else changes state in 200ms or sits still.

**Key Characteristics:**
- Flat spot fields at full strength, one per work; house orange for the author.
- Photography always in its original colour, never tinted or filtered; the spot lives in the fields around it.
- Anton caps; the -4° angle is used sparingly, on sleeve-level titles only.
- Square corners everywhere; 2px ink rules as the only structure.
- Skewed slab buttons with a printed hatch.
- Light = sleeve front, dark = night session.

## Colors

Three inks (ink, paper, house orange) plus a catalogue of per-work spots, each printed flat at full strength.

### Primary
- **House Orange** (house-orange): the author's spot. Fills the body ground, the header, Bio and footer fields, and any field not tied to a work. It is also the fallback spot and the default `--spot`.

### Secondary
- **The Per-Work Spots** (spot-rose, spot-bone, spot-sap, spot-mustard, spot-lilac, spot-sky, spot-signal-red, spot-slate, spot-cornflower, spot-amber): one is assigned to each project and drawer script in the data file. Whenever a work is the subject, its spot is applied to the containing field as `--spot`. It fills the field and colours the trailer frame, the active trailer row and award chips. Spots may repeat across works; a new work picks from this set or adds a flat, mid-to-high lightness colour that keeps ink type legible.

### Neutral
- **Press Ink** (ink): all type on spot and paper grounds, rules, slab buttons in the light theme, the dark theme ground, the photo frame behind loading images, and the modal scrim (at 92%).
- **Night Ink** (ink-night): the ink-field variant in the dark theme, so ink sections stay distinct from spot sections that have turned ink.
- **Sleeve Paper** (paper): the drawer and modal panel ground, type on ink fields, slab text and input fill.

### Named Rules
**The One Spot Per Field Rule.** A field shows one spot at a time: the spot of the work it is currently about, or house orange. Two spots never share a field.

**The Field Token Rule.** Components never hard-code ink-or-spot. They read the field's role variables (rule, muted, button background/foreground, accent, reversed background/foreground), which each field type sets, and the dark theme remaps them.

**The Muted Is Alpha Rule.** Secondary text is ink at 75–78% on light grounds, or paper at 72% on ink. It is never a separate grey.

## Typography

**Display Font:** Anton (with Barlow Condensed, sans-serif)
**Body Font:** Barlow (with system-ui, sans-serif)
**Label Font:** Barlow Condensed (with Barlow, sans-serif)

**Character:** Anton is the poster: uppercase, line-height 0.9, nearly no tracking. Barlow Condensed is the printed catalogue and credit line, always uppercase and tracked at 0.08em. Barlow keeps prose quiet and readable.

### Hierarchy
- **Display** (Anton 400, clamp(4.2rem, 13vw, 10.5rem), 0.9): the hero work title only, set at -4° with a 3px angled rule beneath it.
- **Headline** (Anton 400, clamp(3.5rem, 8vw, 6.5rem), 0.9): section headings, set straight with no rule. On ink fields they take the accent (spot) colour.
- **Title** (Anton 400, about 2.4–4.8rem, 0.95): sleeve and panel titles (Lavori sleeve, drawer sleeves, project and synopsis modals) at -4°; tracklist rows (1.7–2.1rem) and viewer captions are set straight.
- **Body** (Barlow 400, 1.05–1.125rem, relaxed 1.625): loglines, synopses and bio. Measure 44–62ch. Loglines inside panels use italic at 1.25rem.
- **Label** (Barlow Condensed 600–700, 0.8–1.25rem, 0.08em, uppercase): meta lines, nav, filters, field labels, list headers, credits. Italic is used for credit sublines.

### Named Rules
**The Spent Angle Rule.** The -4° tilt (with a 3px tilted rule where there is one) is used only on the hero title, sleeve and panel titles, modal titles and the footer name, plus the boxed wordmark tag in the header. Section headings, rows and body text are always straight. It is never more than -4°.

**The Meta Below Rule.** Nothing sits above a heading. Type, year, role and credit lines go below the title, in label style.

## Layout

The page is a single column of full-bleed fields stacked edge to edge, each separated by a 2px rule. The content container is 1440px wide with 16px gutters (32px from 640px up). Sections are padded 80px vertically on mobile and 112px from 640px up. The fixed header is 72px tall, and anchor scrolling is offset by 80px.

Inside a field, desktop layouts use a 12-column grid with 48px column gaps: the tracklist and sleeve split 6/6, bio 5/7, trailer player and list 8/4, project modal 4/8 (sized to fit the viewport without scrolling on desktop). Below 1024px everything collapses to one column. The Lavori sleeve panel is desktop-only; on mobile each row gets a 64px thumbnail instead. The drawer is a grid of square sleeves (1, then 2 from 640px, then 3 from 1024px) with 32px horizontal and 56px vertical gaps.

In the hero the photograph bleeds off the right and bottom edges, taking 44–46% of the width from 768px up, and stacks below the copy on mobile. There is no credits strip (the owner removed it). Directly under the hero, a streaming sleeve mirrors it: photograph on the left, copy on the right, in that work's spot field.

## Elevation & Depth

The system is flat. There is no box-shadow anywhere except the input focus ring. Depth comes from overprint and crop instead: photographs bleed off field edges, sleeve titles sit over cover crops, and the type-only sleeve's genre word is cropped off the corner. Modals sit on an ink scrim at 92% opacity, not on a shadow.

### Named Rules
**The Print Not Lift Rule.** Surfaces never float. If something needs separation, use a 2px rule, a field change or a reversed band.

## Shapes

Corners are square everywhere (0px radius). Borders are 2px solid in the field's rule colour, with 1px between list rows. Buttons are parallelograms skewed -10° with the label counter-skewed back upright. The second recurring silhouette is the square sleeve, and photographs are cropped into rectangles of fixed ratio (4:5 for portraits and sleeves, 4:3 for the mobile hero, 16:9 for trailers) and anchored to a per-image focal point.

## Components

### Buttons
Printed and decisive: a skewed slab of ink with speed-line hatching at its tail.
- **Shape:** parallelogram skewed -10°, square corners, minimum height 48px (44px in the header).
- **Primary (slab):** filled with the field's button colours (ink on paper text in light fields; spot with ink text on ink fields and throughout the dark theme). It has a 1.9rem hatch of 2px stripes at the right end and extra right padding to hold it. Barlow Condensed 700 italic, uppercase, 0.06em.
- **Hover / Focus:** slides 4px right in 200ms ease-out; focus shows a 3px currentColor outline offset by 3px.
- **Secondary (slab-outline):** the same parallelogram with a 2px currentColor border and a transparent fill. On hover it fills with the button colours.
- **Text action:** a label-style link underlined 2px with a 4px offset, taking the accent colour on hover.
- **Icon buttons:** 44px square with a 2px rule border, filling with the button colours on hover. The modal close button is a filled 44px square.

### Chips (title-line)
- **Style:** a label-style control with a 2px transparent border. Used for header nav and drawer filters.
- **State:** a currentColor border on hover. When pressed (aria-pressed) it reverses out of the band using the field's reversed colours.
- **Award chip:** a flat spot fill with ink label text and a small award icon.

### Cards / Containers (sleeves and panels)
- **Corner Style:** square.
- **Background:** the work's spot (drawer sleeve), paper (modal panel), or ink (viewer stage).
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 2px ink.
- **Internal Padding:** 20–24px on sleeves, 24–40px in panels.

### Inputs / Fields (slip)
- **Style:** paper fill, ink text, 2px ink border (paper border on ink fields), square, Barlow 500 1rem. The label sits above the field in label style.
- **Focus:** a 3px ring in the current spot.
- **Error / Status:** success is a flat spot band with ink text; an error is a 2px spot border.

### Navigation
The header is a fixed spot field with a 2px bottom rule. On the left is the wordmark, a boxed Anton tag at -4° with an italic role subline. The nav on the right uses title-line controls, the active section shown pressed. It also holds a 44px theme toggle and a "Contatti" slab. Below 1024px the nav becomes a full-width menu of Anton rows (36px), with the active row in the accent colour and underlined. The footer repeats the nav as underline-on-hover labels under the name, which is set huge at -4°.

### Photograph
All photography is shown in its original colour, with no filter. A `.photo` wrapper crops the image with `object-fit: cover` on a per-work focal point (`--focal`, also the transform origin). The Lavori sleeve recrops it with a 500ms scale 1.14→1 tween when the active work changes.

### Lavori Tracklist (signature)
Works are listed as Side A (directed) and Side B (writing), numbered A1, B1 and so on. Hovering or focusing a row sets the whole section's spot to that work's spot, reverses the row out of the band, and swaps the sleeve photograph, which recrops from a scale of 1.14 to 1 on its focal point. Field colour, row reversal and recrop all run at 500ms ease-out. Clicking a row opens the work's panel.

### Streaming Feature
Shown for any work whose data carries `streaming: { platform, url }` (today Primavera on WeShort). A full-bleed spot field in that work's spot, mirroring the hero: original-colour photograph bleeding off the left edge (44–46% width from 768px), copy on the right with the -4° title, tilted rule and credit line, then "Ora in streaming su <platform>", the synopsis, a slab link "Guarda ora su <platform>" (new tab) and an outline "Scheda del film". The same `streaming` field adds the slab to the scheda and the Lavori panel.

### Drawer Sleeve
This is a square spot field with a 2px ink border. The title is set at -4° top-left, with type, genre and year in label style. When a deck exists, a titleless cover crop fills the bottom-right 64%. When there is no deck, the sleeve is type-only: the genre word is set huge in ink at 85%, tilted and cropped off the bottom-right corner. Liner details (status, awards, logline, a slab and a text action) sit below the sleeve. A hidden entry is a blank ink sleeve of blurred placeholder shapes with a generic title and a contact link. No project data is rendered.

### Trailer Facade
The player area is a 16:9 frame with a 2px spot border. Until clicked, it shows a still of the work with a slab ("Guarda il trailer") bottom-left. A click mounts the youtube-nocookie iframe. The list beside it fills the active row with that row's spot.

## Do's and Don'ts

### Do:
- **Do** set every section as a single flat field (spot, ink or paper) and let components read the field's role variables.
- **Do** give every new work a spot in the data file and apply it as `--spot` wherever the work is the subject.
- **Do** show every photograph in its original colour, cropped with `object-fit: cover` on a focal point (`--focal`).
- **Don't** tint, duotone, desaturate or filter photographs: the owner requires originals.
- **Do** keep corners square, rules 2px and buttons as -10° slabs.
- **Do** put meta lines below titles, in Barlow Condensed caps.
- **Do** keep motion at 500ms ease-out (cubic-bezier(0.16, 1, 0.3, 1)) for field and photo changes and 200ms for control states, and switch it all off under reduced motion.

### Don't:
- **Don't** tilt section headings, rows or body text; the -4° angle belongs to sleeve-level titles only, and is never steeper.
- **Don't** put a label or kicker above a heading.
- **Don't** add shadows, rounded corners, soft cards or gradients behind content.
- **Don't** show a full-colour photograph at rest; colour is a hover/focus reveal.
- **Don't** mix two spots in one field, or use grey for secondary text instead of alpha ink/paper.
- **Don't** autoload video embeds; trailers are facades until clicked.
