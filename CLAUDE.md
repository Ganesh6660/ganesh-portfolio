# Ganesh Portfolio: rules for Claude Code

A custom classic WordPress theme in `theme/ganesh-letters`. No page builder, no build step, no jQuery, no npm packages. PHP 7.4+, WordPress 6.4+.

## The idea (do not lose it)
One field of letters, from Indian scripts and Latin, forms Ganesh's portrait, then the same letters rebuild into each section as you scroll. Colour is a sunrise: pitch black, an orange sun rises, the page ends in full yellow.

## Design rules Ganesh has approved
- Colours: black `#000000`, orange `#ff5c00`, yellow `#ffd900`, warm white `#fff6e0` for text on black. Text on bright screens is black. No other colours, no gradients.
- One typeface: Anek. Headings are condensed (`font-stretch:75%`), weight 700. Noto Devanagari is only for the two big Hindi drawings.
- The real photo is never shown on the portrait. It is always letters.
- Portrait screen: the pointer is a light that makes letters glow. All other screens: the pointer parts the letters. Keep these different.
- Headings and links are split into letters by `letters.js` and flicker through the Indian scripts as they appear or on hover. Keep the real text in the `.sr` span, and keep reduced motion still.
- The story: night (who), first light then full sun (what I can do: AI, Apps, Websites, Skills, About), ending on Contact. The Tomorrow screen was removed at Ganesh's request.
- Every screen's picture is a photo-style image rebuilt from letters, like the portrait. No people and no hands in any picture except Ganesh's own portrait.
- Few words, flat colour, lots of empty space. No cards, pill buttons, emoji icons or drop shadows.
- Motion is hand-written, no animation libraries: drawings follow the scroll on a spring, headings glide between layouts and rise from behind an edge, links squash when pressed.

## Content rules
- Never name a city or state. Only "India".
- No temples, rangoli, mandala or truck art.
- Work is under NDA: no employer names, client names, project names or performance numbers in the site text. The only exception is the CV PDF that Ganesh uploads himself (Customizer > Portfolio > CV).
- Audience: clients first. Recruiters get one quiet line, the CV link on About, with no "open to work" wording.
- Lead with AI (voice agents, LLM apps), then apps, then websites. Never call it "years of coding".
- Never invent projects, testimonials, client counts or results.
- Simple English. No phone number on the site.

## Where things are
- `inc/content.php`: default text and the list of screens (`gl_screens()`)
- `inc/customizer.php`: the editing screen, generated from `gl_screens()`
- `front-page.php`: the portfolio markup
- `assets/ai.webp`, `apps.webp`, `websites.webp`, `skills.webp`, `about.webp`: the screen pictures, 1000 px greyscale (`photo` in `gl_screens()`). Each is tuned in `PHOTO` in `letters.js`: crop, lift (brightness curve), inv (dark as ink), wave (sound wave from a point), marks (where the labels point). Full-size sources are in `art-sources/` at the project root, outside the zip.
- `assets/js/letters.js`: the animation. Drawings are in `ART`, on a 1000 x 1000 square, white on transparent; brightness sets letter size
- `assets/css/front.css`: portfolio. `assets/css/blog.css`: blog. `style.css`: fonts, colours, base
- `index.php`: blog list. `singular.php`: post or page. `functions.php`: setup, search and share tags

## Add a screen (for example Projects)
1. Add an entry to `gl_screens()` in scroll order.
2. Give it a `photo` (black background, strong side light, no people) plus an `art` name with an entry in `PHOTO`, or an `art` name that exists in `ART` (wide drawings: add the shape to `ASP`).
3. Give it a `layout`: side, left, big, wall, statement or centre. Do not put the same layout on two neighbouring screens. The drawing is fitted around the text by `boxes()` in `letters.js`, so text never sits over it.
Menu, scroll length, colours and Customizer fields follow by themselves. On phones the menu opens full screen from the word Menu, so any number of screens fits.

## Before finishing any change
- Escape output (`esc_html`, `esc_attr`, `esc_url`) and sanitize every setting.
- Check 1440, 1280x640, 768, 390 and 360 wide: no sideways scroll, no text over any drawing, even margins.
- Check with reduced motion on, and that the browser console is clean.
- Raise `Version` in `style.css`, then run `./build.sh`.
