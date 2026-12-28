---
name: OASIX
description: Your social media, on autopilot.
colors:
  yellow: "#F9C80E"
  yellow-deep: "#E3B200"
  ink: "#14130F"
  ink-2: "#474A41"
  paper: "#F7FAF3"
  paper-bar: "#E1EEDB"
  paper-line: "#BFD0B8"
  blue: "#17468F"
  on-blue: "#DCE8FB"
  red: "#C62A17"
  green: "#14663B"
  green-deep: "#0D4A2A"
  amber: "#FFB52B"
  led: "#15110A"
  white: "#FFFFFF"
  highlighter: "#FFE03A"
typography:
  display:
    fontFamily: "'Anek Latin', sans-serif"
    fontSize: "clamp(2.85rem, 15.4vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 75"
  display-wide:
    fontFamily: "'Anek Latin', sans-serif"
    fontSize: "min(6.85vw, 5.9rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 100"
  display-hindi:
    fontFamily: "'Anek Hindi', 'Noto Sans Devanagari', sans-serif"
    fontSize: "clamp(1.45rem, 5.9vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.6
    fontVariation: "'wdth' 85"
  headline:
    fontFamily: "'Anek Latin', sans-serif"
    fontSize: "clamp(2.5rem, 1.5rem + 4.2vw, 4.75rem)"
    fontWeight: 800
    lineHeight: 0.96
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 75"
  title:
    fontFamily: "'Anek Latin', sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.12
    fontVariation: "'wdth' 85"
  lead:
    fontFamily: "'Anek Latin', sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.42
  body:
    fontFamily: "'Anek Latin', sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "'Anek Latin', sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1.5
  platform-post:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.38
rounded:
  none: "0"
  video: "10px"
  media: "14px"
  full: "50%"
spacing:
  gutter: "40px"
  section: "clamp(60px, 6.6vw, 96px)"
  block: "clamp(32px, 4vw, 52px)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    padding: "2px 24px 0"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.red}"
  button-approve:
    backgroundColor: "{colors.green}"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    padding: "2px 24px 0"
    height: "52px"
  button-approve-hover:
    backgroundColor: "{colors.green-deep}"
  button-outline:
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "2px 24px 0"
    height: "52px"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  input-email:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "2px 16px 0"
    height: "52px"
  tag-confirmed:
    backgroundColor: "{colors.green}"
    textColor: "{colors.white}"
    padding: "3px 8px 0"
  tag-backs-it-up:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.white}"
    padding: "3px 8px 0"
  tag-turned-down:
    backgroundColor: "{colors.white}"
    textColor: "{colors.red}"
    padding: "3px 8px 0"
  platform-display:
    backgroundColor: "{colors.led}"
    textColor: "{colors.amber}"
    height: "54px"
  chart-row-confirmed:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    padding: "9px 12px 8px"
    height: "58px"
  chart-row-confirmed-hover:
    backgroundColor: "{colors.yellow-deep}"
  ticket:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
---

# Design System: OASIX

## Overview

**Creative North Star: "The Reservation Chart"**

OASIX looks like an Indian railway station. Social posts are the passengers; OASIX reads each one and prints its status on the chart. Every surface is a piece of station material: a yellow name board, a black platform display with amber type, pale green chart paper with sprocket holes, a coach-blue field holding a paper ticket, and a route line with one red stop.

The system is flat, heavy and square. Large colour fields change at full-width edges, and type does the work of decoration. Against it sit the only foreign objects: social posts that look like real screenshots of Reddit, X, Reels and Shorts, moving along a rail and being read as you watch.

**Key Characteristics:**
- Full-width fields of yellow, black, paper and blue, with no gradients between them.
- One type family for OASIX, changing width rather than changing face.
- Square OASIX controls; rounded corners appear in platform posts and the Reel preview.
- Yellow highlight on the words OASIX picked out.
- Constant motion that the visitor can pause.

## Colors

Station-sign colours: saturated, few, and each with a job.

### Primary
- **Station Yellow** (`yellow`): the name board, navigation, access section, the confirmed row and the selected shot. Its deeper form (`yellow-deep`) is the confirmed row's hover.
- **Board Ink** (`ink`): lettering, buttons, heavy rules, the rail, the gate posts and the footer.

### Secondary
- **Coach Blue** (`blue`): the field behind the ticket, the ticket's perforation, the route line and the "Backs it up" verdict. Secondary text on it uses `on-blue`.

### Tertiary
- **Signal Red** (`red`): the post being read, the "Turned down" verdict, the approval stop and stamp, invalid input, and the hover of ink buttons.
- **Go Green** (`green`): the "Confirmed" verdict and the Approve button only. Hover is `green-deep`.
- **Display Amber** (`amber`) on **Display Black** (`led`): the platform display. Amber is also the focus ring on dark or blue fields.

### Neutral
- **Chart Paper** (`paper`): the chart, ticket and route grounds.
- **Chart Bar** (`paper-bar`): alternate chart rows, the ground under the train, and row hover on the ticket.
- **Perforation Line** (`paper-line`): fine dividers and the dashed sprocket margin.
- **Soft Ink** (`ink-2`): reasons, notes and supporting text on paper.
- **White** (`white`): form fields, light tags and text on ink, blue or green.
- **Highlighter** (`highlighter`): the read mark inside posts, always under dark ink text.

### Named Rules
**The Read Mark Rule.** Highlighter yellow inside a post means OASIX read those words and picked them out. Never use it to decorate or emphasise OASIX's own copy.

**The Borrowed Colour Rule.** Platform colours (Reddit orange, Instagram pink, Shorts red, X black) stay inside posts, comment strips and app marks. OASIX chrome never uses them.

**The Verdict Rule.** Green is Confirmed, blue is Backs it up, red is Turned down. The words are always printed, so colour never carries a verdict alone. On the yellow confirmed row, the status is ink.

## Typography

**Display Font:** Anek Latin (with sans-serif)
**Body Font:** Anek Latin (with sans-serif)
**Hindi Font:** Anek Devanagari, loaded as "Anek Hindi" (with Noto Sans Devanagari)
**Platform Post Font:** the visitor's system app font

**Character:** One Indian family, packed tight and very heavy like painted station lettering, then relaxed to normal width for reading. Width is the voice: 75% for headings, 85% for titles, 100% for text.

### Hierarchy
- **Display** (800, `display`, 0.92): the station name. Condensed on small screens; from 820px it widens to 100% (`display-wide`) and runs across the board on one line.
- **Hindi Display** (700, `display-hindi`, 1.6): the same tagline in Devanagari, as the board's second script.
- **Headline** (800, `headline`, 0.96): section headings, condensed and balanced.
- **Title** (700, `title`, 1.12): the ticket's decision and the route stops.
- **Lead** (400, `lead`, 1.42): one short paragraph under a heading, 54ch at most.
- **Body** (400, `body`, 1.5): default text. Row topics and small headings use the same size at 700.
- **Label** (700, `label`): form labels, column heads and tags (tags at 800). The same size at 400 sets reasons and notes. Sentence case.
- **Platform Post** (400, `platform-post`): text inside posts, with each app's own sizes from 12px to 17px.

### Named Rules
**The Foreign Type Rule.** The system app font appears only where the page imitates an app: posts, comment strips and the Reel preview's on-screen text. Everything OASIX says in its own voice is Anek.

**The Tagline Subset Rule.** The Devanagari file holds only the letters of "आपका सोशल मीडिया, ऑटोपायलट पर". Rebuild the subset before changing or adding any Hindi, or letters will fall back to another font.

## Layout

Content sits in a centred container, 1280px at most, with 20px side margins; the chart uses 38px margins to clear its sprocket holes. Colour fields, the train and the chart bars run the full width. Sections use the `section` rhythm above and below, and `block` between a heading group and its main object.

Mobile is the base. At 700px the chart gains a reason column and the ticket's lists go side by side. At 820px the navigation opens out, the board and access sections become two columns, and the vertical route turns horizontal with five stops. At 960px the chart gains a sticky 372px viewer beside its rows, and the ticket puts the Reel (322px) beside its text. At 420px and below, the form button drops under the field.

The navigation stays pinned at 64px tall. Touch targets are at least 44px, and main actions are 52px.

## Elevation & Depth

Flat. Depth comes from colour fields, heavy ink rules and overlap (the gate over the train, the stamp over the ticket). A soft shadow is reserved for one case: a post lifted out of the feed onto the chart viewer.

### Shadow Vocabulary
- **Lifted post** (`box-shadow: 0 10px 28px rgb(20 40 15 / 0.18)`): a post opened from a chart row.
- **Reading ring** (`box-shadow: 0 0 0 4px #C62A17`): the post now at the gate.
- **Selected ring** (`box-shadow: inset 0 0 0 3px #14130F`): the chart row now shown.

### Named Rules
**The Flat Station Rule.** OASIX surfaces have no soft shadows. Rings show state; they are not decoration.

## Shapes

OASIX chrome is square: buttons, fields, tags, rows, the ticket and the viewer all have zero radius. Structure is drawn with ink rules: 2px for fields and outline buttons, 3px for the chart's top and bottom, 4px for the rail and stamp.

Circles belong to objects that are round in the station: sprocket holes, signal lamps, ticket notches and route stops. Platform posts keep their apps' corners: 10px video cards, 14px photos and comment sheets, pill-shaped Reddit actions, round avatars. The Reel preview has 14px corners.

## Components

### Buttons
Blunt and square, like a stamped plate.
- **Shape:** square corners (0), 52px tall, 24px side padding, 700 weight. Two pixels of top padding centre Anek optically.
- **Primary:** white on ink. Hover turns signal red over 160ms; pressing moves it down 1px.
- **Approve:** white on green, darker green on hover. Reserved for the brand's yes.
- **Outline:** a 2px inset ink line; fills with ink on hover.
- **Text button:** underlined 700 label, 44px tall, for playback and following the train.
- **Focus:** 3px ink outline, 3px away; amber on black and blue fields.
- **Loading:** soft ink ground, a progress cursor and the label "Requesting…".

### Chips
- **Team type:** square, 44px tall, 2px inset ink line. The selected one fills with ink and turns its text white.
- **Verdict tags:** square and small, 800 weight. Confirmed is white on green, Backs it up is white on blue, Turned down is red on white with a 2px red inset line. The reason follows in plain text.

### Inputs / Fields
- **Style:** a white field and its button joined inside one 2px ink frame, label above in bold.
- **Focus:** a 3px ink outline around the whole frame.
- **Error:** a 3px red inset line in the field and a bold ink message below.
- **Success:** the form is replaced by a white-on-ink confirmation.

### Navigation
Yellow and pinned, with the logo left, text links and an ink "Request access" button right. A 2px ink rule appears once the page scrolls. Links underline on hover. Below 820px the links move into a two-bar menu; the button stays visible.

### Platform Display
A black strip with 600-weight amber text. It names the app in white, quotes the words being read, and counts the posts. Each new line prints from left to right in 24 steps over 600ms. The Pause / Play control lives here.

### Platform Posts
Close copies of Reddit, X, Reels and Shorts, light or dark as the app would be. They use app marks, line icons, coloured initial avatars, and looping muted clips or slowly drifting photos. The phrase OASIX picks out is highlighted with a 420ms sweep.

### The Reading Gate
The signature. Two ink posts with red lamps and a yellow beam stand at 40% of the width (68% below 700px). The train of posts passes through them along a rail.
- **Reading:** the post gets a red ring; its key phrase is highlighted about a third of the way through.
- **Read:** its verdict tag and reason print above it, left to right, over 420ms.
- **Pace:** the train opens mid-read and stands still for 1.8s, then moves at 84px per second under the gate and 420px per second between posts. A line of comments above runs at 210px per second without slowing.
- **Pause:** one control stops the train, the comments and every clip, including the one open in the chart. Movement also stops when the feed is well out of view.
- **Reduced motion:** no gate, beam or copies. The train is still, can be scrolled by hand and keyboard, and shows every highlight and verdict.

### Chart
Chart paper with sprocket holes at both edges, alternating green bars and 58px rows: number, post, reason, status. Turned-down rows get the same care as the confirmed one, which alone is yellow. The row at the gate shows a red number and "Reading…", then prints its status. Each row opens its original post: in the sticky viewer from 960px, inline below that. The viewer follows the train until a row is picked.

### Ticket
A paper ticket on coach blue, with a dashed blue perforation and two round notches above its stub. The body holds the Reel storyboard, reasons, shots, caption and reply; the stub holds the brand's decision. Shots change every 3.2 seconds and can be paused; picking one pauses playback. Approving adds a red "Approved by you" stamp, tilted 7 degrees, landing in 320ms.

### Route Line
An 8px coach-blue line through white, blue-ringed stops. The brand's approval is the only red stop.

## Do's and Don'ts

### Do:
- **Do** build new surfaces from station material: board, display, chart paper, ticket or route line.
- **Do** keep OASIX's own controls and containers square.
- **Do** label sample content on the page, next to the feed, chart and draft, for as long as the case is a sample.
- **Do** make up every person, handle, community and number in a sample post.
- **Do** use only pictures, clips and fonts whose licence allows commercial use, and record source, author and licence in `public/feed/CREDITS.md`.
- **Do** give moving content a visible pause control and a complete still version for reduced motion.
- **Do** show turned-down posts with their reasons, as clearly as the confirmed one.

### Don't:
- **Don't** set OASIX's own copy in the system app font, or restyle platform posts in Anek or station colours. The read mark and reading ring are the only OASIX marks on a post.
- **Don't** put a real person's handle on a post they did not write.
- **Don't** present sample posts or numbers as customers or results.
- **Don't** use highlighter yellow on words OASIX has not picked out.
- **Don't** add Hindi text without rebuilding the Devanagari subset.
- **Don't** add soft shadows or rounded corners to station chrome.
