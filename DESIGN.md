---
name: OASIX
description: Your social media, on autopilot.
colors:
  night: "#2B0711"
  wine: "#6B1024"
  flame: "#FF4B1F"
  peach: "#FFB98F"
  blush: "#FFE6D6"
  pink: "#FF94AE"
typography:
  display:
    fontFamily: "Bagel Fat One"
    fontSize: "min(6rem, sun diameter * 0.11)"
    lineHeight: 0.92
  headline:
    fontFamily: "Bagel Fat One"
    fontSize: "clamp(2.7rem, 1.6rem + 4.6vw, 5.75rem)"
    lineHeight: 0.94
  body:
    fontFamily: "Onest"
    fontSize: "1.0625rem"
    lineHeight: 1.5
rounded:
  control: "26px"
  post: "16px"
  reel: "34px"
---

# Design System: OASIX

## Overview

A hot evening online. The feed is the heat: Reels, Shorts, Threads, tweets and
Reddit comments flash up and fall into the sun. The sun is the O in the logo,
dune included. It swallows the noise, and what comes out is calm and sorted.

The page runs noise, swallow, sort, draft, sleep. It gets quieter as it goes.

## Colors

- **Night** is all text on light grounds, the dune, the menu and the footer.
- **Flame** is the sky, the main button and sundown. Text on flame is night, never white.
- **Peach** is the sun, and the ground once the noise has gone.
- **Pink** is the draft Reel's section, stray comments, and hover.
- **Wine** is hover on night, and the sky's dark end. **Blush** is text on night.

No yellow: the owner rejected it. Posts keep their own apps' colours.

## Typography

Bagel Fat One for headings, the Reel's on-screen lines and stray comments. Onest
for everything explained. Posts use the system font, as the apps do; OASIX never does.

## Motifs

- **The sun:** always a full circle, flat peach. Content sits inside it.
- **The dune:** the logo's curve. Form sits on it in the hero, and it divides sections.
- **Pills:** every control is fully rounded. Night fill, or a 2px line.
- No shadows. Overlap and scale carry depth.

## Motion

- **The flood** (`Flood.jsx`): a post flashes in near the edge, holds long enough to
  read, then drops into the sun in 7.5s. Beside the sun on wide screens, above and
  below it on tall ones.
- **The sky** (`Sky.jsx`): a WebGL spiral at half resolution. A ripple marks each post
  swallowed. A CSS gradient stands in without WebGL.
- **The swallow** (`Hero.jsx`): scrolling grows the sun over the screen.
- **The sort** (`Sense.jsx`): posts slide from a mess into place. A button undoes it.
- Pause stops the flood, sky and every clip in the feed. Reduced motion shows a still
  flood, no pinned scroll and everything already sorted.

## Voice

Short, dry, a bit online. Reasons for skipping a post are one line and funny if
they can be: "10/10 dog. Zero noodles."

## Do

- Label sample posts wherever they appear, including the first screen.
- Make up every handle, and check it isn't someone's.
- Check the licence on each clip's own page, and list it in `public/feed/CREDITS.md`.

## Don't

- Don't use fashion or laundry as the example, or a yellow theme.
- Don't put text straight on the moving sky.
- Don't imply customers or results. There are none yet.
