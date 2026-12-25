# Chapters and motion: design

Date: 2026-12-25. Follows the jury review of version 1.2.0 (score about 6.8). Ganesh approved "write the design and build it".

## Why
The review found the site's best idea peaks in the first 3 seconds, then six screens repeat one layout: heading bottom-left, text, list, drawing on the right. Repetition reads as a template, the opposite of "this guy can build anything". The Tomorrow hand reads as "stop". Motion.dev was given as a reference for how motion should feel: springs, layout animation, mask reveals, press feedback.

## Goals
1. Each chapter has its own composition. No two neighbouring screens share a layout.
2. Text glides from one chapter's layout to the next (layout animation), instead of only fading.
3. Motion feels physical: the letter drawings spring between shapes, headings rise from behind an edge, links squash when pressed.
4. Tomorrow shows partnership, not "stop".
5. Tighter copy where the review found it weak, with no invented facts.

## Non-goals and anti-goals
- No Motion library or any other package: the techniques are hand-written (project rule: no npm, no libraries).
- No new colours, fonts, shadows, pill buttons or cards. No projects (deferred by Ganesh).
- Text never sits over a drawing. Reduced motion stays still.
- No change to the hero composition, the sunrise or the phone menu.

## Approaches considered
- **A. Use the Motion library from a CDN.** Gives springs and layout animation for free, but breaks the no-library rule and duplicates what the WebGL engine already does. Rejected.
- **B. Hand-write the techniques, layouts measured from the text** (chosen). Each screen names a layout. The text is placed by CSS, then the engine measures where the text is and fits the drawing in the free space, so text and drawing cannot collide at any screen size.
- **C. Fixed per-layout coordinates.** Simpler, but collides at 1280x640 and on phones. Rejected.

## Layouts
Each entry in `gl_screens()` gets `layout`. The engine gives every drawing its own box (x, y, width, height); letters already fly between boxes when the scene changes, so different boxes become movement for free.

| Screen | Layout | Desktop | Phone (drawing always above the text) |
|---|---|---|---|
| Opening | (portrait) | unchanged | unchanged |
| AI | `left` | Mirrored: drawing on the left, bleeding off the left edge; text on the right | drawing bleeds off the left edge |
| Apps | `side` | Today's layout: text left, drawing right | centred |
| Websites | `big` | Drawing about 1.25 screen-heights tall, bleeding off the right, top and bottom; text left | drawing wider than the screen, bleeding right |
| Skills | `wall` | Heading on top, skills as a 3-column wall of words across the full width; drawing in the free space beside the heading | 1 column; small drawing |
| About | `statement` | Larger paragraph across ~58% of the width; glasses small, top right | small drawing, right |
| Tomorrow | `centre` | Text centred under a wide drawing of two hands reaching toward each other | same, centred |
| Contact | `side` | unchanged (already distinct: the huge email) | unchanged |

Drawings may have a wide shape (`hands` is 2.4 : 1); others stay square.

## New and changed drawings
- **AI: `wave`.** A voice waveform: rounded vertical bars whose heights follow a smooth swell, the middle bars brightest. It says "voice agent" more directly than the chat bubble did. (`chat` stays available.)
- **Tomorrow: `hands`.** Two hands reaching in from the left and right edges, fingers nearly meeting in the middle. The right hand is brighter and denser (the AI), the left is softer (the person). It reads as partnership.
- **Phone portrait:** the bottom edge fades into the field instead of ending on a hard line.

## Motion
- **Springs:** the scroll position the drawings follow is a damped spring (it carries speed and settles with a small overshoot) instead of a flat ease. It stays within a quarter screen of the real position.
- **Layout glide:** when the screen changes, the new heading starts at the old heading's place and size and springs to its own place while its letters scramble in.
- **Mask reveal:** each heading letter rises from behind the word's bottom edge (the edge is invisible) instead of fading up.
- **Press:** links and buttons scale down slightly while pressed and spring back on release.
- **Reduced motion:** springs off (drawings follow the scroll exactly), no glide, no rise, no press scaling.

## Copy (defaults only; values saved in the Customizer still win)
- AI text: "AI is useful when it does a real job. I build voice agents that make and take phone calls, chat assistants that answer for your business, and AI steps inside the tools you already use."
- Apps list: "Databases" becomes "Backends and APIs".
- Skills, trimmed for clients, 6 groups for the 3-column wall: AI, Voice, Frontend, Backend, Design, Tools ("Docker, Git, Linux, testing"). The full list stays in the CV.
- Tomorrow: text "As a kid I wished for a friend who could make anything." then the large line "Now I build one." then "AI can be that friend for everyone: a partner that turns ideas into real things. I dream it, then I build it. If it fails, I build again."
  The `motto` list type changes: the first line is shown large, later lines as normal text.

## Small fixes
- Links and buttons at least 44px tall.
- Desktop menu bar shows "Ganesh" at the left once you leave the opening screen; it goes back to the top.
- On phones the opening shows "Work with me" before "Regenerate me".

## Left to the builder
Exact bar counts, curves and brightness of the drawings; spring constants; gaps between text and drawing; font sizes inside each layout, as long as every check in CLAUDE.md passes.
