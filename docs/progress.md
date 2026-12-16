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

## Round 3 (16 Dec 2026): updated deck, revised creatives, the brand system, Campus only
- **Source deck is now "LS Raheja Creative (1).pptx" (41 slides).** Diffed against the 15 Dec deck with
  thums-up/scripts/deck-diff.py. 40 site slides now.
- **Roll Call (deck 12–15):** new idea line. The old story slide (four beats) is gone; the idea slide shows the
  script's places instead (our layout, words from the script). The script is rewritten: "Attendance, please.", eight
  names (Aarav, Diya, Kabir, Sana, Rohan, Meera, Arjun, Zoya), a fast montage, a full campus. The empty classroom
  filling up is gone, and so are the benches on the slide. On arrival four names answer; one click plays the rest.
- **What's Up (deck 26):** the deck now carries the news reel itself (media5), so it plays from /video/news-ref.mp4.
  The Instagram embed is gone; the Instagram link stays.
- **The school (deck 27–40):** the breaker loses its subline. New slides: social content approach (Hero / Hub / Hygiene
  with goal and description) plus the deck's three focus copies (the other two columns greyed; on phones only the
  focused column shows); Report Card Reimagined key visuals; Wait, That's A Lesson?; Bell to Bell; Our Promise To
  Every Child; Dear MJDS; Teacher's Take. Deck fix: "establish the school's identity" → "establishes".
- **Revised creatives (Atharv, WhatsApp 15 Dec):** slide 16 The Buzzer League poster (quiz-faceoff), 18 the agency's
  first campus cut "LS Raheja Video 5" (re-encoded 720p CRF 25, 77 MB → 9.9 MB, admission-film.mp4; replaces the
  third-party reference), 22 podcast thumbnail, 24 Only at Raheja, 25 Student Spotlight. Converted to WebP by hand;
  extract-deck.py no longer pulls the deck's older versions. The source files sit in the project root, gitignored.
- **Brand system (Atharv):** warm ivory #FFF3DF dominant, deep blue #123B52, fresh sky blue #6FA8C7, crimson #D0121E
  as a minimal accent; Playfair Display (headings, italics for emphasis) + Manrope (text). base.css tokens renamed to
  --deep / --sky / --red / --ivory; small labels use #3E7597 (the sky blue deepened to read on ivory). Montserrat and
  Open Sans removed.
- **Campus only:** the client picked Campus, so only it was restyled and checked. Spotlight and Notebook still load and
  pick up the new fonts, but keep their own old palettes; not reviewed.
- **Checks:** campus at 1920×945, all 40 slides, no console errors; phone 390 has no sideways scroll; Roll Call plays
  (arrival four ticks, one click to the super, step back clean).
- **Fixes after review (16 Dec, user):** (1) Roll Call "doesn't animate properly": a click during the opening
  sequence raced through every remaining step in under a second. deck.js now treats a click during a build as "finish
  this build" when a later step exists; the next click plays the next step (Report Card benefits too). Names come
  faster: 1.2 s each on arrival, 1.15 s after the click. (2) Vlog thumbnails invisible on a return visit: leaving
  restored a copy of the list's HTML taken with the entrance's inline opacity 0. Now the same buttons are put back.
  Checked: all 40 slides visited twice, no content left hidden, no errors.

## Motion pass (16 Dec 2026, Campus) — REVERTED the same day, see below

User: "more animation … just how award winners website" → "everywhere plus the big moments". All in
src/variants/campus.js (+ a few helpers in campus.css); other looks untouched.
- **Everywhere:** headlines rise line by line out of a mask at a slight angle (SplitText, reverted when the slide
  leaves); small labels open their letter-spacing; cards, columns and list items tip up in 3D; each picture gets one
  of four entrances (wipe from the left, from below, a 3D swing, wipe from the right), rotating with the slide so
  neighbours differ, and the photo settles from a slight zoom. Everything starts within ~0.8 s; a click mid-build
  still finishes it.
- **Big moments:** cover photos fly in at angles and stack (whole cover ~1.5 s; user found the first cut slow); breaker titles and "Thank you" come in letter by letter;
  each breaker's word slides in behind it as a giant outline; Report Card Reimagined (4 panels) and Our Promise (2)
  appear panel by panel as shutters lift (`data-shutters="n"` on the figure).
- **Engine fixes found while testing (deck.js):** (1) jumping away mid-build (menu) left the previous slide's killed
  tween looking "active", so the next slide's entrance was squeezed into 0.8 s; now cleared. (2) Leaving a breaker
  mid-sweep froze its bands on screen during the glide; they're hidden on every slide change.
- **Checks:** 1920×945 all 40 slides no errors; deck walked forward, back and forward again with nothing left hidden;
  hover-zoom opens after the wipes and swings; Roll Call still lands on Sana at ~6.6 s (timings unchanged); phone
  390 no sideways scroll; 1366×657 fine.
- **Phones fix (16 Dec, user: "in mobile not proper"):** the chapter bands are a full-screen overlay, so on the phone's
  scrolling page they swept blue/red blocks over whatever was on screen (often the slide before the chapter). Phones
  now skip the bands; the title starts at once and the outline word slides in faster (1.2 s), so builds aren't squeezed.
  Checked on an emulated iPhone 13 scrolling the whole page: no bands, no sideways scroll, no errors; cover fully in by ~1 s.

## Reverted: motion pass removed (16 Dec 2026, user)

User: "remove the new changes and animation … revert it … NO NEED THIS". campus.js, campus.css and deck.js are back to
08dda07 exactly (the pre-motion version: content rises softly; chapter bands as before), and the poster shutters are
gone from index.html. Everything in the motion pass above, including its phone and deck tweaks, is undone.
Kept (not animation): **faster first load.** On a normal line the cover's three photos used to arrive after their
entrance had played (10 Mbit: photos ~2.1 s, entrance from 1.6 s; 4 Mbit: ~5 s), because all 24 images (2.4 MB)
downloaded at once. Later slides' images are now `loading="lazy"` (the next slide's still load while the current one
shows), the cover photos are `fetchpriority="high"`, and the loader also waits for them (capped at 2.5 s).
Production build, 10 Mbit: loader gone 1.05 s with the photos in (live was 1.23 s without them); 4 Mbit 2.4 s (was 3.05 s).
Clicking through every slide at ~2.4 s a slide: every slide's images were in when it landed; a menu jump to a far slide
loads its pictures within ~1 s.

## Bigger type (16 Dec 2026, client via WhatsApp)
"Kahi kahi jagah more empty space is visible. Thoda font size increase kar sakte hain kya?" (screenshot: Only at LS
Raheja, a wide gap between the small copy and the poster). Body, lists, captions, labels, h2/h3 and card text are
~20% larger (base.css clamps). The Buzzer League copy keeps a step smaller (its column is narrow beside the poster and
reel). Checked every slide played to the end at 1366×657, 1280×720, 1440×900 and 1920×945: no text runs off screen.


## Cover (16 Dec 2026, Kruthika via WhatsApp)
"this logo on the home page remove" + "lets not have those creatives in the beginning itself": the cover loses the
shield + college/school name block and the three creatives; title, line and hint only. The loader no longer waits for
cover photos (fonts only, as before).

## Interactive cover (16 Dec 2026, user: "right side space is black … people will judge")
No logo and no creatives (Kruthika), so the right side is now a constellation: the eleven campus places from the Roll
Call script as chips around a twinkling star ("more than one way to shine"). Chips drift with the pointer at their own
depth and light up on hover; left alone they light up one by one (1.5 s), so the cover is never still on a projector.
Phones: the places wrap under the line, still lighting in turn. Checked 1920×945, 1366×657, 390; hover, drift and a
revisit work; no errors.

## Cover centred + new film cut (16 Dec 2026, Dhanya + Atharv via WhatsApp)
- Dhanya: removed "There's more than one way to shine." from the cover ("let's not give it away in the start"); the line stays later in the deck.
- User: cover title centred (star above it); the 11 place chips now ring the title across the full slide; hint centred. Phones: chips centred under the title.
- Atharv: "LS Raheja Video 6" replaces Video 5 on slide 18 (admission-videos). Re-encoded 720p CRF 25, 78 MB → 10.7 MB, same file name admission-film.mp4. Opening frame unchanged, so the poster stays.
- Follow-up (user, same day): the place capsules are removed from the cover too (they gave the idea away early). The cover is now the centred title, a twinkling star and a soft glow. The cover() build in slides.js is gone with them.

## Same layout on every desktop (16 Dec 2026, user + Dhanya's laptop photos)
- Deck mode now lays every slide out on a page 1920 wide and at least 945 tall, then zooms the page (CSS zoom on html) to fit the window. A 1366 or 1280 laptop shows exactly what a 1920 desktop shows, only smaller. Phones (scroll mode) are unchanged.
- How: every vw/vh in base.css and campus.css became `var(--vw)` / `var(--vh)`. They default to 1vw / 1vh (phones); deck.js `fit()` sets them to page px and adds html.is-stage. The narrow-laptop media rule is off in stage mode. zoom.js and the quiz board's re-sort divide screen px by `stage.z`; the report card's unroll uses `stage.h`.
- This fixes Dhanya's two photos (the report-card quote over its paragraph, the Roll Call card crowding the slide on her laptop).
- Roll Call register: rows size to their names (smaller hand font) instead of stretching to the bottom of the screen; the stage ends well above the presenter bar.
- Checked: all 40 slides at 1280×720 and 1536×730 match 1920; hover-to-enlarge lands right at 1366; phone 390 unchanged.
- Parked: a "Look & feel" section before the films with Atharv's palette, fonts and two reference boards (files in the project folder).

## Look & feel + film storyboards (16 Dec 2026, Atharv via WhatsApp)
- One "Look & feel" slide before the films (after "Hero, hub and hygiene"), id look-feel: Atharv's four images only, 2 x 2, hover to enlarge (user: "only four images, one slide"). public/img/lf-colour, lf-type, lf-refs-1, lf-refs-2 (.webp). The deck is now 41 slides: Roll Call 14, Admission videos 19.
- Storyboards: Roll Call 1–3 on rollcall-idea, Report Card 1–2 on reportcard-idea (replaces the little tilted progress-report card). Part 1 shows on arrival; each click or Part tab brings on the next frame (board() in slides.js); phones show all parts stacked.
- Flag for Atharv: the Report Card frames (an MJDS film) show "L.S. Raheja College" on the report card and on the end card; frame 6's own caption says the end card carries the M.J. Jayant Dalal High School logo.
- Summary slide before Thank you (Kruthika: "need a summary slide too"): the ambition, the insight, the idea, then the college and school plans as Hero / Hub / Hygiene, all in the deck's own titles. Deck: 42 slides.
- Roll Call register (user: "too much scroll here"): no click stops now. The whole roll call plays by itself on arrival (all 11 names, montage, full campus, super) and one click or scroll moves on at any point.
