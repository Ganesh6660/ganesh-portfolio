# Story and craft pass: implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the Tomorrow screen and hand drawing, crafted text motion, a progress line, a large contact email and a full-screen phone menu to the letters portfolio.

**Architecture:** Everything stays in the existing files. PHP prints plain text. A small text-effects block in `letters.js` splits headings and links into letter spans at runtime and animates them with CSS transforms. The phone menu is a `<button>` plus a full-screen `<div>` in `front-page.php`.

**Tech Stack:** WordPress classic theme, PHP 7.4+, hand-written JS and CSS, no build step.

**Spec:** `docs/superpowers/specs/2026-12-25-story-craft-design.md`

## Global Constraints
- Colours `#000000`, `#ff5c00`, `#ffd900`, `#fff6e0`. No gradients, shadows, pills or icons.
- One typeface: Anek. Headings `font-stretch:75%`, weight 700.
- No libraries, no npm, no build step. Escape all output, sanitize all settings.
- Reduced motion: no intro, no scramble, no stagger.
- Check 1440x900, 1280x640, 390x844 and 360x740: no sideways scroll, no text over a drawing, clean console.
- Raise `Version` in `style.css`, run `./build.sh`.

## Review Focus
1. Long Customizer text (a 3-line heading, a long email): must wrap, never overflow at 360px. Test: the overflow check runs with the real copy, plus a long email.
2. Fast scrolling past several screens: only the active heading animates, and no letter stays mid-scramble. Test: jump straight from the top to Contact, then check that every heading's text equals its `aria-label`.
3. Phone menu open, then the phone rotates or resizes to desktop: the menu must close and scroll must be restored. Test: open at 390px, resize to 1280px, check scrolling isn't locked.
4. Keyboard only: Tab reaches Menu, Enter opens it, focus stays inside, Escape closes it and returns focus. Test: a keyboard sequence in the browser script.
5. No WebGL: the fallback path still shows the text, the menu works, and the text effects don't throw. Test: a run with WebGL disabled and a console check.

No git repo here, so there are no commit steps. The test harness is the headless Chrome DevTools script in the scratchpad (`cdp.py`), run against a static render of `front-page.php` (`gen.py`), because PHP isn't installed.

---

### Task 1: Tomorrow screen, motto list, hand drawing
**Files:** `inc/content.php`, `inc/customizer.php`, `front-page.php`, `assets/js/letters.js` (`ART.hand`), `assets/css/front.css` (`.motto`)
**Produces:** screen id `tomorrow`, list type `motto`, `ART.hand`.
- [ ] Add the `tomorrow` entry after `about`, with the spec's exact text, `list => 'motto'` and `lines => "I dream it. Then I build it. If it fails, I learn and build again."`
- [ ] In `front-page.php`, render `motto` lines as `<p class="motto">`. In the Customizer, use the hint "One short line, shown in bold."
- [ ] Draw `ART.hand` per spec section 2.
- [ ] Verify: Tomorrow shows at all four sizes, the motto wraps at 360px, and the hand reads as a hand.

### Task 2: Text effects (arrival, screen change, hover and focus)
**Files:** `assets/js/letters.js`, `assets/css/front.css`
**Produces:** `split(el)` (sets `aria-label` and builds `aria-hidden` letter spans with class `ch`), `reveal(el)`, `scramble(el, ms)`.
- [ ] `split` runs once on `.p h1`, `.p h2`, the menu links and `.act a`. Letter widths are locked while scrambling.
- [ ] `panel(i)` calls `reveal` on the new screen's heading: a 40ms stagger, 2 to 3 glyphs from `CH`, about 450ms in total. The paragraph and list fade up with CSS delays.
- [ ] Arrival: `reveal` on the h1 after the fonts load; the paragraph, buttons and menu fade in. 1.6s at most.
- [ ] Hover and focus on links: `scramble(el, 300)`.
- [ ] Reduced motion: these functions do nothing beyond setting the final text.
- [ ] Verify (Review Focus 2): after jumping straight to Contact, every split element's text equals its `aria-label`.

### Task 3: Eased progress, progress line, large email
**Files:** `assets/js/letters.js`, `assets/css/front.css`, `front-page.php`
- [ ] In `frame()`, ease the progress used for the morph toward `prog()` (lag under 0.25 of a screen). Panel switching stays on the raw `prog()`.
- [ ] Add `<i id="bar">` under the menu: 2px tall, `transform:scaleX(p/LAST)`, in the current text colour.
- [ ] Set the Contact email (the first `.act a` in `.p.long`) large and condensed.
- [ ] Verify (Review Focus 1): a long email wraps at 360px with no sideways scroll.

### Task 4: Phone menu
**Files:** `front-page.php`, `assets/css/front.css`, `assets/js/letters.js`
- [ ] Markup: `<button id="menu" aria-expanded="false" aria-controls="sheet">Menu</button>` and `<div id="sheet" hidden>` holding a copy of the menu links, all inside `#stage`.
- [ ] At the phone breakpoint, hide the row of links and show the button. On desktop, hide the button and the sheet.
- [ ] Open: remove `hidden`, set the sheet's colours to the current scene colours, scramble the links in, move focus to the first link, trap Tab, lock scrolling. The button reads "Close".
- [ ] Close (on Close, Escape, a link tap, or a resize to desktop): undo all of that and return focus to the button.
- [ ] Verify (Review Focus 3, 4): the keyboard sequence works and scrolling unlocks after the resize.

### Task 5: Docs, version, build, full check
- [ ] Update the `CLAUDE.md` menu rule, add Tomorrow and `hand` to its notes, and add Tomorrow and CV to the README table.
- [ ] Set `Version: 1.2.0`, then run `./build.sh`.
- [ ] Run the full browser check at four sizes, with and without reduced motion, and with WebGL off (Review Focus 5).
- [ ] Serve the preview at `http://localhost:8765/index.html`.
