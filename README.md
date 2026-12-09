# Beyond the Brush

Personal branding for makeup artists, by Arafin Artistry.
Live at **https://www.arafinartistry.com**

A static site: plain HTML, CSS and JavaScript. No build step, no packages.
Any static host works (Netlify, Vercel, Cloudflare Pages, GitHub Pages).

## Folder

```
beyond-the-brush/
├── index.html            the page (all sections + the learning app)
├── 404.html              "page not found"
├── css/styles.css        all styles
├── js/
│   ├── config.js         settings: domain, demo mode, waitlist, AI endpoint
│   ├── content.js        courses, lessons, VIDEO LINKS, brands
│   ├── backend.js        sign in, progress, notes, AI, waitlist (one place to connect a backend)
│   └── app.js            site behaviour and the learning app
├── img/                  photos
│   └── brand/            app icons and the link preview image (og-image.jpg)
├── videos/               optional short clips (big videos go on a video service)
├── docs/
│   ├── BACKEND.md        plan for Google sign in, database, payments, live AI
│   ├── schema.sql        database tables (Supabase)
│   └── VIDEOS.md         how to add videos
├── favicon.ico / favicon.svg / apple-touch-icon.png / site.webmanifest
├── robots.txt / sitemap.xml
└── netlify.toml / vercel.json   hosting settings (use whichever host you pick)
```

## Common changes

| I want to… | Edit |
|---|---|
| Add a video to a lesson | `js/content.js` → that lesson's `video` |
| Add or rename a lesson or course | `js/content.js` |
| Change brands on the strip | `js/content.js` → `brands`, `brandLinks` |
| Change text on the page | `index.html` |
| Change colours or fonts | `css/styles.css` (top `:root` block) |
| Change the domain | `js/config.js`, the `<head>` of `index.html`, `robots.txt`, `sitemap.xml`, `netlify.toml` |

## Run locally

```
cd beyond-the-brush
python3 -m http.server 8000
```
Open http://localhost:8000

## Deploy

**Netlify** (recommended, the waitlist form works with no setup)
1. New site → Import from Git → pick the repo. Build command: empty. Publish directory: `.` (or the folder name if the repo has the folder inside).
2. Domain management → add `arafinartistry.com` and `www.arafinartistry.com`, then set the DNS records Netlify shows at the domain registrar.
3. Forms → enable form detection. "Join free" emails appear under Forms → waitlist. Turn on email notifications there.

**Vercel / Cloudflare Pages**: same idea, framework "Other", no build command. The waitlist form needs `waitlist: "none"` in `js/config.js` or a backend (see `docs/BACKEND.md`).

## Brand

| | |
|---|---|
| Onyx | `#141212` |
| Studio taupe | `#6E6A64` |
| Ivory | `#F6F1EA` |
| Nude glow | `#C99A82` |
| Champagne gold | `#B8925A` |
| Signature red | `#A3121C` (buttons only) |
| Headings | Playfair Display |
| Body | Inter |

## Status

- Demo mode is on (`js/config.js`): sign in asks for a name, data stays in the visitor's browser.
- Videos are placeholders until links are added.
- AI tools show example answers on the live site until `aiEndpoint` is set.
- Next: Google sign in + database + payments → `docs/BACKEND.md`.
