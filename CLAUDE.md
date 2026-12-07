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

Mode: Modern Minimal Studio, warmed up. Cast iron and Omaha winter, with
one amber accent (a fire, not clay).

Palette (CSS custom properties in app/globals.css):

  --iron:    #1F2A33  Deep blue-gray. Cast iron kettlebell. Dark surfaces.
  --chalk:   #E4E6E1  Cool pale gray. Gym chalk. Page background.
  --ink:     #15191C  Body text on chalk. 15.1:1 on chalk.
  --slate:   #5E6A71  Secondary text on chalk. 5.4:1 on chalk.
  --amber:   #C9731B  Accent. Fire. Buttons and the kit line drawings.
                      Ink text on amber 6.9:1. Amber on iron 4.6:1 (large
                      text and UI only). Never amber text on chalk at body
                      size (3.1:1).
  --bone:    #F2F1EC  Text on iron. 13.6:1.

Type:
  Display: Bricolage Grotesque (variable woff2, self-hosted in app/fonts, next/font/local), 600 to 800, tight
  tracking, line height 0.95. Headlines, numbers, the kit labels.
  Body: Instrument Sans (variable woff2, self-hosted, next/font/local), 400 and 500. Line length
  under 70 characters.

Signature motif: the kit. A stick, two balls, a yoga block, drawn as thin
amber line illustrations (inline SVG in components/Kit.tsx). The kit
section is the one bold moment on the home page. Everything else stays
quiet. Section dividers are a single 2px amber rule with rounded end caps
(the PVC pipe), used sparingly.

Layout: left aligned, editorial. Split hero (headline left, the kit
panel right on desktop, stacked on phones). Varied section rhythm, no
three-card rows. Rounded corners only on buttons and the kit panel
(12px). No shadows.

Motion: one moment only, the hero headline rises once on load. Hover
states on buttons. Everything respects prefers-reduced-motion.

## Content

All copy lives in content/*.ts, transcribed from Will's WhatsApp voice
notes of 2026-12-04. Edit copy there, not in components. Light cleanup
of spoken filler only. Facts stay exactly as Will said them.

## Seams (TODO, fill when Will sends them)

- Hero video of Will doing the routine (components/Hero.tsx).
- Photos of Will: training, kettlebell, Kilimanjaro.
- TED talk link (content/story.ts, TED_TALK_URL).
- Kyle's name and photo, after his OK.
- Stripe checkout links (content/membership.ts, CHECKOUT_MONTHLY,
  CHECKOUT_YEARLY). Until set, the buttons point at the free routine.
- Member portal (Supabase auth + Stripe webhook). /members is a stub.
- Social handles (content/links.ts).

## Forms

Netlify Forms, App Router pattern: the static definition in
public/__forms.html (form "free-routine", honeypot "bot-field") is
detected at deploy. The opt-in form on /free posts urlencoded data with
form-name to /__forms.html. Field names: name, email. Keep them in sync
in both places. After deploy, set the notification email to Will in the
Netlify dashboard under Forms, and wire the routine video delivery
(Resend) in a later session.

## Stack

Next.js 16 App Router, TypeScript, Tailwind 4. Deploy target Netlify.
metadataBase comes from DEPLOY_PRIME_URL, then URL, then localhost.

## GitHub workflow

main is the live site. Every change on its own branch, through a pull
request. git pull on main before starting a session.
