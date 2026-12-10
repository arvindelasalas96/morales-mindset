// Offer and pricing. Prices set by Arvin on 2026-12-08, Will can revise.

export const CHECKOUT_MONTHLY = ""; // TODO: Stripe payment link
export const CHECKOUT_YEARLY = ""; // TODO: Stripe payment link
export const COACHING_APPLY_URL = ""; // TODO: application form

export const FREE = {
  heading: "Do one routine with me. Free.",
  body: "The routine is on this page, no wall. If you want it waiting in your inbox every morning, and a word from me on the check you missed, leave your email.",
  button: "Send it",
  afterSubmit: "It's on the way. Check your inbox, then do it tomorrow morning. See you there, brother.",
};

export const MEMBERSHIP = {
  name: "Morales Mindset Daily",
  monthly: 29,
  yearly: 290,
  currency: "USD",
  heading: "Then do it with me every day",
  body: "Every morning there's a routine waiting. Ten minutes, every joint. The library is organized by joint so when your hips are the problem, you go straight to hips. New videos every week. Breathing and pelvic floor work, because that's where most people are leaking strength. And when the foundation is there, the progressions: handstands, the bent press, kettlebell flow.",
  body2: "This is a lifestyle, not a fix. Nothing here is a 21-day program or a summer shred. You show up, I show up.",
  includes: [
    "Today's routine, every day",
    "The full library, organized joint by joint",
    "New videos every week",
    "Breathing and pelvic floor work",
    "Progressions when you're ready: handstands, the bent press, kettlebell flow",
  ],
  button: "Join the daily",
  scholarship: {
    heading: "Can't afford it right now?",
    body: "Then write me. Coming from where I come from, the strategies I use should be gifted to the people who truly can't afford much. There are seats for you.",
    button: "Write to Will",
    href: "mailto:", // TODO: Will's email
  },
};

export const COACHING = {
  heading: "Or coach with me, one on one",
  body: "A handful of people at a time. I send you one kettlebell and with that kettlebell we teach you that the world is your gym. When you work with me I'm in the trenches with you. Never hire a fat personal trainer.",
  button: "Apply to coach with Will",
};

// A sample week inside the daily. The library is organized by joint
// (Arvin's offer design, 2026-12-08). Days are a sample, not a promise.
export const WEEK = [
  { day: "Mon", focus: "Neck and shoulders" },
  { day: "Tue", focus: "Spine, segment by segment" },
  { day: "Wed", focus: "Hips" },
  { day: "Thu", focus: "Knees and ankles" },
  { day: "Fri", focus: "Feet, down to the big toe" },
  { day: "Sat", focus: "Breath and pelvic floor" },
  { day: "Sun", focus: "The whole body, start to finish" },
];

// What happens after the button. Nothing hidden.
export const AFTER_STEPS = [
  "One email with the routine, and a line on the check you couldn't do. No sequence, no funnel.",
  "Ten minutes. Do it tomorrow morning, before coffee.",
  "If your body feels different, come back. If not, you lost ten minutes.",
];

export const NOT_FOR_YOU =
  "If you want a six-week shred, this isn't it. If you want to still be moving at seventy, keep reading.";
