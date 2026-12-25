# Story and craft pass: design

Date: 2026-12-25. Theme: `theme/ganesh-letters`. Rules in `CLAUDE.md` still apply in full.

## Intent

Ganesh wants the portfolio to tell a story, close to the craft of an Awwwards site. A visitor should come away feeling "this person can build anything, and he is very good", and should see where he is heading. The site's audience is clients first, then top IT companies and recruiters.

The story has two halves, carried by what the site already does:
- **Capabilities = the letters.** One field of letters becomes a face, a chat, a phone, a browser and glasses: one material, reshaped by one person.
- **Vision = the sunrise.** Night at the top, full sun at the end. The new **Tomorrow** screen sits in the last stretch, so the future arrives as the day does.

```
NIGHT ─────────── FIRST LIGHT ─────────── FULL SUN
Portrait          AI · Apps · Websites    Skills · About · Tomorrow → Contact
"who"             "what I can do"         "where I'm going"
```

## Goals
1. Add the Tomorrow screen with Ganesh's approved text and a new letter drawing of an open hand.
2. Make arriving and moving between screens feel crafted (details below).
3. Keep the site as fast and readable as it is now on a mid-range phone.

## Non-goals
- New fonts (MyFonts) or icon sets (Flaticon). They are inspiration only. Anek stays the one typeface, and every picture is made of letters.
- Headings drawn in WebGL (approach B). Can come later, on top of this.
- Projects or case studies. Ganesh adds them later.
- Sound, a replacement cursor, a loading screen, page scroll hijacking.

## Anti-goals (a failure even if it works)
- The first screen takes longer to read than today.
- Any text becomes hard to read mid-animation for more than a moment.
- Sideways scroll, text over a drawing, or a phone menu that hides any section.
- The portrait shown as a photo, when the letter field is working.
- Motion that ignores reduced-motion settings.

## Approaches considered
- **A. Add craft to the current engine.** Chosen by Ganesh. Lowest risk, stays fast, no libraries.
- **B. Headings made of WebGL letters.** The most striking, but 2 to 3 times the work, slower on phones and harder to read.
- **C. Three acts with title cards.** The most literal story, but more words and a longer scroll, against the "few words" rule and against recruiters' 10 seconds.

## What gets built

### 1. Tomorrow screen
- New `gl_screens()` entry `tomorrow`, after `about`, `art => 'hand'`. Menu, scroll length, sunrise and Customizer fields follow by themselves.
- Title: **Tomorrow**
- Text: "As a kid I wished for a friend who could make anything. Now I build one. I see AI as a partner that helps people turn ideas into real things, and I want to build the tools that make it so."
- Closing line, in bold: "I dream it. Then I build it. If it fails, I learn and build again."
- The bold line needs a new list type `motto`: each line is printed as a bold paragraph, wrapping normally. The current `items` grid uses `max-content` columns and would overflow at 360px. The Customizer hint for `motto` reads "One short line, shown in bold."
- Never name the cartoon or famous people anywhere on the site.

### 2. The hand drawing (`ART.hand`)
- An open hand reaching out, a friend's hand, drawn with canvas paths on the 1000 x 1000 square, white on transparent like the others.
- Palm and five slightly spread fingers, tilted about 12 degrees, so it reads as a greeting rather than a "stop".
- Brightness sets letter size: fingers bright (1), palm mid (about .6), two or three palm creases cut out.
- A sleeve cuff at the wrist with two cut stripes, a nod to the striped polo in his portrait.

### 3. Arrival
- The letter field already scatters and then gathers into the face over 2.6s on load (`nz` in `frame()`). Keep that.
- New: the name sets itself in, letter by letter, rising from a clip (about 40ms per letter). The introduction and buttons then fade up, and the menu fades in last. The whole sequence is 1.6s at most.
- No loading screen: the page is readable as soon as the fonts land.

### 4. Screen changes
- When a screen becomes active, its heading's letters rise in one after another. Each letter briefly flickers through two or three letters from the field's scripts (Devanagari, Kannada, Tamil, Telugu, Bangla, taken from `CH`) before settling on the real letter. About 450ms in total.
- The paragraph and list then fade up line by line.
- Leaving a screen stays the quick fade it is now.
- Smooth only the animation, never the page: the letter morph follows an eased copy of scroll progress, so it feels heavy while scrolling stays native.

### 5. Hover and focus
- Menu links and `.act` links scramble through the scripts for about 300ms on hover and on keyboard focus, ending on the real word.
- Each letter's width is fixed while it scrambles, so nothing jumps.

### 6. Progress line
- A 2px line along the bottom of the menu bar grows with scroll progress, in the current text colour (warm white at night, black by day). Flat colour, no gradient.

### 7. Closing
- On Contact the email link is set large: display size, condensed, weight 700, easy to tap.
- The नमस्ते word drawing is unchanged.

## Technical rules
- Hand-written JS and CSS in the existing files (`letters.js`, `front.css`). No libraries, no build step.
- Animate only transforms and opacity. New JS stays under about 4KB.
- Split text at runtime from what the page prints, so Customizer edits still work. Every split heading or link keeps its real text for screen readers: `aria-label` on the element, `aria-hidden` on the letter spans.
- Scrambling waits for the fonts promise that `letters.js` already has.
- Reduced motion: no intro sequence, no scramble, no letter stagger. Text simply appears.
- Without JS or WebGL, everything is still readable, as it is today.
- Escape output, sanitize settings, check 1440, 1280x640, 390 and 360 wide, check reduced motion and a clean console, raise `Version`, run `./build.sh`.

## Left to the builder
- Exact easing curves and stagger timings, within the totals above.
- Exact hand outline, as long as it reads clearly as an open, friendly hand at phone size.
- How the eased scroll progress is tuned, as long as it never lags by more than about a quarter of a screen.

### 8. Phone menu (decided by Ganesh: every link stays, phone menu redesigned)
- Applies at the existing phone breakpoint (`max-width:760px` or portrait aspect). Desktop keeps today's row of links.
- The top bar shows the word **Menu** on the right: plain text in the menu's colour, no icon, no pill.
- Tapping it opens a full-screen list over the stage: all sections in scroll order (AI, Apps, Websites, Skills, About, Tomorrow, Contact, plus Blog when on), set as large condensed headings. Flat background in the current scene colour (night, orange or yellow), with matching text colour.
- The headings scramble in one after another (the same effect as the screen changes). The current section is underlined. The word becomes **Close**.
- Tapping a link closes the menu and goes to that screen. Escape and Close also close it.
- Accessible: a real `<button>` with `aria-expanded` and `aria-controls`. Focus moves into the list on open, stays inside it while open, and returns to the button on close. The page behind does not scroll while it is open.
- Reduced motion: the list simply appears, with no scramble.
- `CLAUDE.md` is updated: "The menu must still fit a 360px phone" becomes "On phones the menu opens full screen from the word Menu."
