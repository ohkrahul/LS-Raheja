# LS Raheja: social media approach, pitch site

Source: `D:\ecco\LS Raheja Creative.pptx` (31 slides, 15 Dec 2026). TSBI's social media approach for LS Raheja
College and Malti Jayant Dalal High School (SES). Engine copied from the TACO site (deck.js, zoom.js, smoke).
Pitch: 16 Dec 2026; Hari sees it the evening before.

## Rulings (15 Dec 2026)
- **Open link, no login** (user's call). No api/, middleware or tracking; nothing reaches thums-up /admin.
- **Three looks, brand colours only** (Dhanya: "Pls stick to brand colors"), T switches on the same slide:
  `/campus` (default, light like the deck), `/spotlight` (deep teal stage), `/notebook` (ruled register paper).
  Brand from lsraheja.org's CSS and the SES logo: #0D4157 deep teal, #F05A28 SES orange, #0CA8BF teal; Montserrat
  (+ Open Sans from the deck, Caveat for handwriting). The report card's red pen (#D7262E) is the script's own red.
- **Four showpieces:** three-formats tabs (`#formats`), Roll Call register (`#rollcall`, one name per click, parent-cut
  button), Buzzer League round (`#quiz-play`, B buzzes, 1–4 answer, demo leaderboard), Report Card (`#reportcard`, the
  red pen writes A+ grades, the card unrolls, then the super).
- **Rebuilt in HTML from the deck's pictures:** the four category-audit charts (numbers copied from the chart images)
  and the white-space Venn.
- **Logos:** lsraheja.org `ls-logo.png` → `ses-shield.webp` (shield only) and `ls-logo.webp`; mjds.edu.in `logo.png`.
- **Copy we wrote (flag to the team):** headlines "Raheja posts the most, but is heard the least.", "Three audiences,
  one college.", "Where the three meet.", "Club handles: one family of pages.", "Hero, hub and hygiene.", "Fingers on
  the buzzer."; the spotlight / trends / news one-liners; the three quiz questions; the "ways to shine" chips.
- **Deck fixes:** "our student shine" → "our students shine"; "Highschool" → "High School"; "Ls Raheja" → "LS Raheja".
- **Kept as the deck has it (ask the team):** source "moe's art competition study"; the quiz is "Raheja Face Off" in the
  overview and the mockup, "The Buzzer League" on its own slide (site uses both, as the deck does); the vlog is "Through
  My Lens" in the overview and "Reel Life at Raheja" on its slide.
- **Third-party references shown as the deck shows them:** the four reels in the deck (media1–4), the three YouTube
  vlogs (play in place, youtube-nocookie) and the Instagram news reel (embed).
- **Not built:** "101 Reasons to Be at L.S. Raheja" is only a line in the Hero list; the deck has no slide for it.
- **Checks:** screenshots of every slide in all three looks (1920×945 Campus, 1440×900 Spotlight and Notebook); the
  showpieces played to the end; a quiz round scores and the arrows still drive the deck. Only console noise: the
  Instagram embed's own "unload" permission warnings.

## Round 2 (15 Dec 2026, user): less clicking, limited time per slide
- User: "too scrollable, don't add everything on scroll, some only… they will get limited time on each slide."
- Roll Call: the four names now answer on arrival (no clicks); one click plays the montage, the full house and the
  super. Report Card: the red pen writes every row on arrival; one click unrolls the card and brings up the super.
  The script's six stacked panels on the Report Card are now one fixed quote plus a scene line (they overlapped).
  The ambition (`#ask`) and the Venn's centre (`#whitespace`) no longer wait for a click.
- deck.js: a click while a build is still playing, or a step back, finishes or rewinds within 0.8 s.
- Bug fixed: after re-entering a slide from the next one and stepping back, the super stayed on screen (GSAP fromTo
  with immediateRender:false doesn't undo after a jump to the end). Panels and supers now start hidden in CSS and use
  plain to() tweens; no fromTo with immediateRender:false is left in slides.js.
