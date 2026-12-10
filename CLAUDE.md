# Morales Mindset, Website Rebuild

## What this is

A rebuild of moralesmindset.com for Will Morales, Omaha, Nebraska. A daily
joint-by-joint mobility practice, taught by a guy who rebuilt his own body
twice (16 broken vertebrae at 23, prostate cancer at 36) with almost no
equipment. Side project, run by Will, built and maintained by Arvin De las
Alas. Hosted on Arvin's GitHub and Netlify. All edits run through Arvin.

Routes: / (home, six beats), /free (the landing page: the routine, then
the form), /membership (price, the week card, scholarship,
coaching, FAQ), /story (the long story, TEDx, credentials). No /members
until the portal exists. No other routes.

## Hard rules

1. Never invent content. Every word on the site comes from Will's own
   voice notes (content/*.ts) or from Arvin. No invented testimonials,
   results, numbers, prices beyond the ones in content/membership.ts, or
   credentials. Missing things are clearly marked TODO seams.
2. No em dashes anywhere: copy, code comments, commit messages.
3. Mobile first. Build and check at 390px before desktop.
4. Will's story about his father stays off the site. He can opt in later.
5. Kyle (the friend's story) is not named and not pictured until Will
   confirms Kyle's permission. Until then the section reads "a childhood
   friend" and the photo slot is a TODO seam.
6. Commit after each working section. Never push straight to main.

## Positioning

"I'm no different than you." Not a guru. A normal guy who heals bodies
with consistency and a five dollar kit. The reader should feel welcomed,
not intimidated, in the first five seconds. Nothing on the site may read
as a quick fix, a 21-day or 90-day program, or a summer shred. It is a
lifestyle. Selling is quiet: one free routine, one membership, one
coaching application.

Audience for v1: the guy who used to be an athlete, now a dad whose body
hurts, with little time and maybe no gym.

## Brand DNA (locked)

Reference, loosely: thegrind.nl for the inset dark hero card and photo
cards, arvindelasalas.co for the floating pill nav, the tag pills around
the headline, the before/after card and the word-fill statement. The page
is light (bone) most of the way; night only for the hero, the ten-minutes
section and the close. Ember only on dots, numbers and one button. No red
slabs, no giant wordmarks, no marquee, no icons, no smooth scroll
library: native scroll with reveals.

Palette (CSS custom properties in app/globals.css):

  --bone:  #E7E6E2  Page background and text on dark.
  --night: #041514  Near-black green. The hero, the dark section, cards.
  --ember: #F2452F  The one hot accent: dots, progress, red sections.
                    Swap this single token for the reference's #FA3139 if
                    Will wants the exact red.
  --ink:   #0D0D0D  Footer only.

Type:
  Display: Bricolage Grotesque 800 (self-hosted variable woff2), sentence
  case, tight tracking. Never all caps, never Anton or Impact: the caps
  condensed look read as a template. Numbers use .num.
  Body: Instrument Sans (self-hosted), 400 and 500.

Copy rules (from Dennis's 2026-12-08 sales training, applied to Will):
  Lead with an insight the reader does not know about their own body,
  then one measurable claim, then one ask, then stop. Sell the outcome
  (play with your kids, mornings without the back thing), never the
  product (a routine, a membership). Proof is numbers, not adjectives
  (content/story.ts RECEIPTS). No bullet lists in copy; write sentences
  in Will's cadence. Every photo sits in a card no wider than its own
  pixels; never upscale.

Surfaces: every photo, video and panel is a rounded inset card (22px, 14px
for small). A 14px frame around the hero and the final CTA. Film grain
(SVG feTurbulence) fixed over the page at 9% plus a local pass on dark
sections. Eyebrows are an ember dot and a short condensed label. Buttons
are pills with an arrow that nudges right on hover.

Motion (components/Reveal.tsx, Counter.tsx, WordFill.tsx, Nav.tsx):
  Native scroll. Hero lines rise once on load. Headlines are masked line
  reveals on enter, paragraphs fade up, cards parallax a few percent.
  Counters count up once. The insight statement fills word by word on
  scroll. The pill nav shrinks past 80px. Tag pills bob. Everything off
  under reduced motion; everything visible without JavaScript.

Advisor, not seller (Dennis's training, applied 2026-12-10): the site
never pokes a bruise or gates the gift. No tag pills, no quiz, nothing
that bobs or floats. The visitor researches themselves, Will gives the
routine away, then asks once.

Page order (app/page.tsx), six beats, one ask: Hero = the 60-second
self-check (components/Hero.tsx, SelfCheck.tsx, Dissolve.tsx,
content/check.ts: neck, big toe, breath; each check a card with a clip
slot, the check in two sentences, "I could / I couldn't"; when all three
are answered Will's question lands). The hero opens as a pinned stage,
three screens of scroll (.hero-stage, data-motion="on" once JS runs): a
wall of night tiles, a few ember, over Will's windmill photo (1440px
square, never upscaled; cropped by object-fit). Scrolling peels the tiles
away in one diagonal sweep whose edge is smooth value noise, deterministic
by tile position (canvas, tiles only, so the photo is there without JS).
Scroll progress is smoothed (lerp 0.14 per frame) so the wipe, the copy
and the card glide instead of stepping with wheel ticks. Before the first scroll the wall is alive from one wave: a band of
lighter night crosses it diagonally every 5.5 s, the ember tiles (a fixed
sparse lattice) glow as it passes, and tiles on a second lattice open
while it passes to show the photo beneath, then seal; a centred cue ("Scroll to
reveal", an ember dot dropping down a line) sits at the bottom. The idle
motion fades over the first quarter of the scroll, draws only while the
stage is on screen and the tab visible, and is off under reduced motion. At 60% the eyebrow and headline rise, at 78% the first
check card slides in from the right, and from 70% his question decodes
letter by letter under the headline. The stage unpins into checks two and
three. All of it is scroll position, nothing autoplays; reduced motion
and no JS get a static full-height photo with every line visible. Then
the trust
strip (text only), Insight with word fill (the why), Before/After card
with counters (the proof), Routine (the full routine as a lite embed,
free, no wall, with the week card and a quiet membership link), Close
(the email ask, after the gift), one story. A sticky "free routine" bar
on phones once the self-check is past.

Signals: the self-check answers live in lib/check-store.ts (memory plus
sessionStorage) and ride with the email as the form's `answers` field
("neck: couldn't | toe: could | breath: couldn't"), so Will's first reply
can be about the joint they missed. Resend branches per check are a
later session.

## Loading screen (components/Loader.tsx, in the layout)

Plays on every full page load (about 1.1 s) and on every page change
(about 0.7 s): link clicks to another route, back and forward. Bone
screen with a faint tile grid (a nod to the hero wall), "Morales Mindset"
small, an ember square, one line typing in Will's words (rotating:
"Ten minutes. Every joint." / "Every joint, every day." / "Same 24 hours
as everyone else."), the destination route bottom left, "Omaha,
Nebraska" bottom right, then a wipe up into the page. Same-page links
(in-page anchors, the current route), external links and new tabs never
trigger it. Clicks are intercepted in the capture phase so next/link
does not navigate first; a 240 ms cover, then router.push, then the hold
and the wipe once the pathname changes. Under reduced motion it never
shows and navigation is instant. Add lines in LINES, in his words only.

## Content

All copy lives in content/*.ts, transcribed from Will's WhatsApp voice
notes of 2026-12-04. Edit copy there, not in components. Light cleanup
of spoken filler only. Facts stay exactly as Will said them.

## Media

public/media holds placeholders pulled from Will's old site
(moralesmindset.com, "Strength and Skill by Will") on 2026-12-08, captured
through the browser at about 1270px and saved as WebP, plus his logo keyed
to transparency and an OG image. content/media.ts maps them. Replace each
with Will's originals when he sends them (the originals are larger). The
four YouTube videos from the old site are lite embeds (components/YouTube.tsx).
The camp photo shows Will's daughter; it was public on his old site, but
confirm with Will before launch.

## Seams (TODO, fill when Will sends them)

- The three self-check clips (content/check.ts `video`, 30 seconds each)
  and the full ten-minute routine (components/Home.tsx Routine, today the
  old site's first YouTube video stands in). Will also confirms the three
  checks are the ones he would use and approves the one non-voice-note
  line, CHECK.reveal.
- Hero video of Will doing the routine (components/Hero.tsx): today the
  intro video's poster frame sits there with a slow push in. The old site's
  intro.mp4 (1.8 MB, 45 s) can replace it once it can be fetched.
- Will sent 11 originals on 2026-12-10 (content/media.ts, "Originals Will
  sent"); the old-site captures remain for a few grid tiles. His two raw
  video masters (WILL_7-9-11.mp4, WILL MORALES 3 QUESTIONS.mp4, 3.7 GB and
  3.3 GB on Drive) need uploading to YouTube or a video host before they
  can be embedded; the Drive files are not usable on the site directly.
- Bio (content/story.ts BIO) and TEDx (iZTsKFY9tUY) are in. Two more
  YouTube videos (WILL_VIDEO_IDS) have no titles yet.
- Kyle's name and photo, after his OK.
- Stripe checkout links (content/membership.ts, CHECKOUT_MONTHLY,
  CHECKOUT_YEARLY). Until set, the buttons point at the free routine.
- Member portal (Supabase auth + Stripe webhook). /members is a stub.
- Social handles (content/links.ts).

## Forms

Photos are served as the WebPs in public/media with next/image
unoptimized, because Netlify's image optimizer timed out on first hits.

Netlify Forms, App Router pattern: the static definition in
public/__forms.html (form "free-routine", honeypot "bot-field") is
detected at deploy. The opt-in form on /free posts urlencoded data with
form-name to /__forms.html. Field names: name, email, answers (the self-check results). Keep them in sync
in both places. After deploy, set the notification email to Will in the
Netlify dashboard under Forms, and wire the routine video delivery
(Resend) in a later session.

## Stack

Next.js 16 App Router, TypeScript, Tailwind 4, GSAP 3 (ScrollTrigger).
No Lenis. Plain CSS classes in globals.css (.btn, .card) are unlayered
and beat Tailwind utilities, so wrap an element in a span to hide it
responsively rather than adding md:hidden to a .btn. Deploy target Netlify. Note: next build prints a security upgrade
nudge for 16.4.2 on first run and passes on retry; upgrade Next in its own
PR when convenient.
metadataBase comes from DEPLOY_PRIME_URL, then URL, then localhost.

## GitHub workflow

main is the live site. Every change on its own branch, through a pull
request. git pull on main before starting a session.
