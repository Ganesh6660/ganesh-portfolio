# Setup and editing guide

## Put it on Hostinger
1. In hPanel, add a WordPress website for `ganesh.pattanshetti.com` (create the subdomain first if needed) and install WordPress.
2. Open `ganesh.pattanshetti.com/wp-admin`, then **Appearance > Themes > Add New > Upload Theme**.
3. Choose `ganesh-letters.zip` (from the latest GitHub release, or built with `./build.sh`), then **Install** and **Activate**. A Home page and a Blog page are made for you.
4. **Settings > Permalinks**: choose **Post name** and save.
5. **Posts**: delete "Hello world!". **Pages**: delete "Sample Page".
6. **Appearance > Customize > Portfolio > CV**: choose your CV PDF and publish.

## Change things without code
**Appearance > Customize > Portfolio**

| Section | What you can change |
|---|---|
| Photo and colours | Portrait, night colour, first light, full sun |
| Opening | Name, introduction, button, "Work with me" link |
| AI, Apps, Websites, Skills, About | Title (menu), heading, text, list, labels on the picture. Empty the title to hide the screen |
| Contact | Title, text, email, LinkedIn, GitHub, the word made of letters |
| CV | Your CV as a PDF, and its link text on the About screen. Choose a new file to replace it |
| Blog and search | Show Blog in the menu, Google description |

Write posts in **Posts > Add New**. After the first real one, tick **Show Blog in the menu**.

## Work on it in VS Code
1. Install [Local](https://localwp.com) and make a site in it.
2. Copy `theme/ganesh-letters` into that site's `app/public/wp-content/themes/` and activate it.
3. Open the repo in VS Code. If you use Claude Code, `CLAUDE.md` holds the design rules.
4. Run `./build.sh` from the repo root to make a new zip. Raise `Version` in `style.css` first, or browsers keep the old files.

## If something looks wrong on the live site
- **Old version showing:** clear the cache in LiteSpeed Cache and in hPanel.
- **Photo shows as a normal picture, not letters:** it is being served from another domain. Turn off image CDN for it.
- **Animation missing:** in your cache plugin, exclude `letters.js` from "delay" and "combine" JavaScript.
