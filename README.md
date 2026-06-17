# Happy Birthday, Sony 🤍 — a website from Kiddo

A dark-romantic, multi-page birthday website. No build tools, no
frameworks — just HTML, CSS, and JavaScript, ready to deploy as-is.

## Folder structure

```
birthday-for-sony/
├── index.html        Home — hero, typewriter, confetti, heartfelt message
├── journey.html       Our Journey — timeline + live "together" counter
├── reasons.html       20 Reasons I Love You — flip cards
├── letters.html        Open When Letters — 5 gift boxes
├── dreams.html         Future Dreams — interactive star map
├── video.html          Birthday Video — your video + a closing message
├── secret.html         Hidden page, only reachable via the secret heart
├── css/
│   └── style.css       Every style for every page lives here
├── js/
│   └── main.js          Shared logic + all the text content (see below)
└── assets/
    ├── audio/           Drop background-music.mp3 here
    └── video/           Drop birthday-video.mp4 here
```

## What to customize

Almost everything you'd want to personalize lives in **one place**:
`js/main.js`, in the block at the top marked `CUSTOMIZE`. That's where
you'll find and can rewrite:

- `JOURNEY` — the timeline milestones (dates + stories)
- `REASONS` — all 20 reasons, in order
- `LETTERS` — the 5 "open when" letters
- `DREAMS` — the 6 future-dream stars

The home page message (`index.html`) and the video page's closing note
(`video.html`) are written directly in their HTML files — search for
`CUSTOMIZE` there too.

## Adding your media

- **Background music** — add an mp3 to `assets/audio/background-music.mp3`.
  The 🎵 button (bottom-right, every page) will play/pause it. Note: because
  this is a classic multi-page site rather than a single-page app, the
  music restarts each time she navigates to a new page — that's a known,
  intentional trade-off for keeping the site simple and dependency-free.
- **Birthday video** — add an mp4 to `assets/video/birthday-video.mp4`.
  It plays directly in the elegant frame on `video.html`.

## The hidden heart

There's a single, deliberately subtle 🤍 hidden in the bottom-left of the
hero section on the home page (`index.html`, search for `hidden-heart-egg`
if you want to move it). Clicking it unlocks `secret.html`. It isn't linked
from the navigation on purpose — it's meant to be found.

## The 60-second surprise

After 60 seconds on any page, a small toast and a soft burst of hearts
appear automatically — a little reward for lingering. No setup needed.

## Deploying it

**Easiest — just send the file.** Zip the folder (or the whole thing) and
send it to her, or AirDrop/email it. Opening `index.html` works straight
from a folder on her computer or phone, no internet required (aside from
the Google Fonts used for the typography, which will simply fall back to
a system font if she's offline).

**GitHub Pages**
1. Create a new repository and upload everything inside `birthday-for-sony/`.
2. Repository Settings → Pages → set the source branch to `main` / root.
3. Your site will be live at `https://yourusername.github.io/reponame/`.

**Netlify**
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag the whole `birthday-for-sony` folder onto the page.
3. You'll get a live link in seconds — no account strictly required.

## Notes on what's included

Dark romantic palette (near-black, deep purple, dark red, pink), an
animated starry/nebula background, floating glowing particles, a cursor
glow that follows the mouse on desktop, glassmorphism cards throughout,
a romantic preloader, fade transitions between pages, scroll reveal
animations, a live day/hour/minute/second counter since April 25, 2022,
confetti on load, a typewriter effect, and the hidden-heart secret page —
all built with plain CSS and vanilla JavaScript, no dependencies to install.
