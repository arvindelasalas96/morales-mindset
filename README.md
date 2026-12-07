# Morales Mindset

Website for Will Morales, moralesmindset.com. Next.js 16, Tailwind 4, Netlify.
Read CLAUDE.md first: it holds the brand lock, the content rules, and the
list of things still waiting on Will.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit copy

Every word on the site lives in `content/*.ts`. Change it there, not in
components.

- `content/story.ts` hero, the three beats, the long story
- `content/routine.ts` what the routine does, what Will teaches, the "not this" list
- `content/kit.ts` the stick, two balls, yoga block section
- `content/membership.ts` free offer, price, scholarship, coaching, Stripe links
- `content/credentials.ts` the credentials strip and the friend's story
- `content/links.ts` nav and social handles

## Deploy

Netlify, from `main`. Branch for every change, open a pull request, Netlify
builds a preview. After the first deploy, open Forms in the Netlify dashboard
and set the notification email for the `free-routine` form.

## Still to do

See the Seams list in CLAUDE.md: hero video, photos, TED talk link, Kyle's
permission, Stripe payment links, the member portal, social handles.
