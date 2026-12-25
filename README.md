# Ganesh Letters

**The portfolio of Ganesh Pattanshetti, AI engineer. Live at [ganesh.pattanshetti.com](https://ganesh.pattanshetti.com).**

One field of letters, from Indian scripts and Latin, forms my portrait. As you scroll, the same letters fly apart and rebuild into a telephone, a phone, a laptop, code and a desk, while the page moves from night to full sun.

![The opening screen: a portrait made of letters](docs/screenshots/hero.jpg)

## What's inside

- **A portrait made of letters.** A photo becomes thousands of letters on a WebGL canvas, sized by brightness. On the first screen your pointer is a light that makes them glow.
- **One material, many shapes.** Every screen's picture is rebuilt from the same letters. Scrolling moves them on a spring, so each picture flows into the next.
- **Headings that flicker through scripts.** Titles rise from behind an edge and pass through Devanagari, Kannada, Tamil, Telugu and Bangla before settling.
- **A sunrise for a colour story.** Black, then orange, then yellow. Three colours, one typeface ([Anek](https://github.com/EkType/Anek)), no gradients.
- **Hand-written.** No build step, no framework, no animation library, no jQuery. About 800 KB for the whole theme, fonts included.
- **Respects reduced motion,** works without WebGL, and every piece of text stays real, readable HTML.

| | | |
|---|---|---|
| ![AI](docs/screenshots/1-ai.jpg) | ![Apps](docs/screenshots/2-apps.jpg) | ![Websites](docs/screenshots/3-websites.jpg) |
| ![Skills](docs/screenshots/4-skills.jpg) | ![About](docs/screenshots/5-about.jpg) | ![Contact](docs/screenshots/6-contact.jpg) |

On phones, each picture sits above its text, and the menu opens full screen.

<p>
  <img src="docs/screenshots/phone-hero.jpg" width="260" alt="The opening screen on a phone">
  <img src="docs/screenshots/phone-ai.jpg" width="260" alt="The AI screen on a phone">
</p>

## How it works

1. **Pictures become grids.** Each picture is drawn to a canvas and averaged into cells. A local contrast step sharpens features, then brightness sets each letter's size and opacity.
2. **Every letter has a place in every scene.** The shader blends each letter's position, size and opacity between the current scene and the next, with its own small delay and a swirl.
3. **Scroll drives a spring,** not the letters directly, so fast scrolling feels heavy and settles.
4. **Text never sits on a picture.** Each screen measures its text and fits the picture into the space that's left, by layout.

The engine is [`assets/js/letters.js`](theme/ganesh-letters/assets/js/letters.js). Each picture's crop and brightness curve is tuned in its `PHOTO` table.

## Stack

A classic WordPress theme: PHP 7.4+, WordPress 6.4+, plain JavaScript (WebGL) and CSS. All text, pictures and colours can be changed in **Appearance > Customize > Portfolio**, without touching code.

## Repository

```
theme/ganesh-letters/   the WordPress theme (this is what gets installed)
  front-page.php        the portfolio page
  inc/content.php       default text and the list of screens
  inc/customizer.php    the editing screen, generated from that list
  assets/js/letters.js  the letter engine
  assets/css/           portfolio and blog styles
art-sources/            full-size source pictures (not shipped in the theme)
docs/SETUP.md           install on Hostinger, edit in the Customizer, work locally
docs/screenshots/       the images in this README
build.sh                packs the theme into ganesh-letters.zip
CLAUDE.md               design and content rules for anyone editing the theme
```

## Install

Download `ganesh-letters.zip` from the [latest release](../../releases), or run `./build.sh`, then upload it in **Appearance > Themes > Add New > Upload Theme**. The full steps, including caching settings, are in [docs/SETUP.md](docs/SETUP.md).

## Licence

- **Code** (PHP, JavaScript, CSS): [GPL v2 or later](LICENSE), like WordPress itself.
- **Fonts:** Anek and Noto Sans Devanagari, under the SIL Open Font License.
- **Portrait, pictures and written content:** © Ganesh Pattanshetti, all rights reserved. Please don't reuse my photo or words; swap in your own.
