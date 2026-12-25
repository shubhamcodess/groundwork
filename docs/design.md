# Design rules

The page is a study ledger: one form of plain questions, then the sheet as ruled lines. Keep changes within
these rules.

## Controls

- One main button on each screen. On the form it builds the sheet. Nothing changes the sheet until it is pressed.
- Each choice appears once. Do not add a second control that filters the same thing.
- No browser-default selects, number boxes or disclosure triangles. Choices are real radios and checkboxes
  with their own drawn face; numbers use a minus and plus stepper.

## Tokens

Colours and fonts are set once at the top of `src/styles.css`. Use the tokens, not new values.
Light is a cool grey-green paper with ink blue text. Dark is a deep slate, not black. One accent (burnt
orange) for the main action and the current place; teal only for progress.

Type: Bricolage Grotesque for headings, Geist for text, Geist Mono for figures and row details.

## Things we do not do

Checked against the public AI-slop lists from Impeccable and Hallmark.

- No purple or blue gradients, gradient text, glows or glass blur.
- No cream background, no pure black or pure white.
- No centred hero, no row of three feature cards, no cards inside cards.
- No coloured stripe down the side of a box.
- No small label above a heading, no numbered section labels, no icon tile above a title.
- No pill shapes. Corners are 3 to 5 pixels.
- No emoji as icons, no italic headings, no fake browser or phone frames.
- No fade-in on scroll, bounce, pulsing dot or marquee. Motion only shows a change of state.
- No invented numbers, testimonials or logos. Counts on the page are computed from the content.
- Copy is plain: no em dashes, no "empower", "unlock" or "seamless", no "Not X. Y." lines.

Geist appears on Impeccable's list of overused fonts. It is used on purpose. To change it, edit
`--body` and the matching `@font-face` rule.

## Accessibility

Text contrast is at least 4.5:1 in both themes, focus is always visible, motion stops under
`prefers-reduced-motion`, and nothing scrolls sideways on a phone.
