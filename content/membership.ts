// Offer and pricing. Prices set by Arvin on 2026-12-08, Will can revise.

export const CHECKOUT_MONTHLY = ""; // TODO: Stripe payment link
export const CHECKOUT_YEARLY = ""; // TODO: Stripe payment link
export const COACHING_APPLY_URL = ""; // TODO: application form

export const FREE = {
  heading: "Start with one routine, free",
  body: "The full daily routine, exactly as I do it. Ten minutes. Tell me where to send it.",
  button: "Send me the routine",
  afterSubmit: "Check your inbox. The routine is on its way. See you tomorrow, brother.",
};

export const MEMBERSHIP = {
  name: "Morales Mindset Daily",
  monthly: 29,
  yearly: 290,
  currency: "USD",
  heading: "Do the routine with me, every day",
  body: "This is a lifestyle, not a fix. Nothing here is a 21-day program or a summer shred. You show up, I show up, and we move every joint in the body together.",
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
  heading: "Coach with me",
  body: "A handful of people at a time. I send you one kettlebell, and with that kettlebell we teach you that the world is your gym. Never hire a fat personal trainer. When you work with me, I'm battling in the trenches with you.",
  button: "Apply to coach with Will",
};
