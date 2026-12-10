# Morales Mindset, Website Rebuild

## What this is

A rebuild of moralesmindset.com for Will Morales, Omaha, Nebraska. A daily
joint-by-joint mobility practice, taught by a guy who rebuilt his own body
twice (16 broken vertebrae at 23, prostate cancer at 36) with almost no
equipment. Side project, run by Will, built and maintained by Arvin De las
Alas. Hosted on Arvin's GitHub and Netlify. All edits run through Arvin.

Routes: / (home), /story, /free (free routine opt-in), /membership,
/members (login stub until the portal ships). No other routes. Do not add
pages that were not asked for.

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

Reference: https://www.thegrind.nl (Webflow, GSAP ScrollTrigger, SplitText,
Locomotive smooth scroll). Match its concept, structure, design and motion,
recolored and reworded for Will. Borrow the craft, never clone the copy.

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

Motion (components/Smooth.tsx, Reveal.tsx, Loader.tsx, ZoomGrid.tsx):
  Lenis smooth scroll driven by the GSAP ticker. Loader: the wordmark
  rises from the bottom edge, holds, the screen wipes up. Hero: headline
  lines rise from masks, then the quiz card and chips, once the loader
  ends. Every headline on the page is a masked line reveal on enter.
  Paragraphs and buttons fade up. Cards parallax by yPercent, scrubbed.
  The zoom grid: a pinned stage where the centre card scales down from
  full-stage into a 5 x 3 (phones 3 x 3) photo grid that staggers in.
  Marquee band, CSS keyframes. Everything off under reduced motion, and
  content is fully visible without JavaScript (the no-js class).

Page order (app/page.tsx), which follows the sale: Loader, split Hero
(insight, claim, proof line, one ask, the 3-question quiz: what do you
want back, what is in the way, ten minutes), dark rows (the insight "How
do you have pain if you have full range of motion", What I teach, The
daily with the price card, Will with his bio), Receipts (numbers only),
"You don't need a gym, you need a stick", ZoomGrid "The world is your
gym", Stats (1 stick, 2 balls, 10 minutes), Marquee, Stories (the
friend), TEDx video block, red WillStory with Read more, red
"Consistency is freedom" collage with Follow, FAQ, final CTA with the
quiz, footer.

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

Netlify Forms, App Router pattern: the static definition in
public/__forms.html (form "free-routine", honeypot "bot-field") is
detected at deploy. The opt-in form on /free posts urlencoded data with
form-name to /__forms.html. Field names: name, email, answers (the quiz choices). Keep them in sync
in both places. After deploy, set the notification email to Will in the
Netlify dashboard under Forms, and wire the routine video delivery
(Resend) in a later session.

## Stack

Next.js 16 App Router, TypeScript, Tailwind 4, GSAP 3 (ScrollTrigger),
Lenis. Deploy target Netlify. Note: next build prints a security upgrade
nudge for 16.4.2 on first run and passes on retry; upgrade Next in its own
PR when convenient.
metadataBase comes from DEPLOY_PRIME_URL, then URL, then localhost.

## GitHub workflow

main is the live site. Every change on its own branch, through a pull
request. git pull on main before starting a session.
