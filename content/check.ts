// The 60-second self-check that opens the site. The visitor tests their
// own body and finds something measurable before anyone asks for anything.
//
// Every `will` line is Will's, from his voice notes of 2026-12-04. The
// `how` and `miss` lines are the test instructions Arvin drafted around
// them on 2026-12-10. TODO: Will confirms each check is the one he would
// use in class, or swaps it, and films each one (30 seconds, phone,
// vertical is fine).

export type Check = {
  key: "neck" | "toe" | "breath";
  name: string;
  will: string;
  how: string;
  miss: string;
  video: string; // TODO: YouTube id of Will's clip. Empty until he sends it.
};

export const CHECKS: Check[] = [
  {
    key: "neck",
    name: "Neck",
    will: "You lost range of motion by not using it.",
    how: "Sit up. Turn your head and look over your right shoulder, then your left.",
    miss: "If your chin can't reach your shoulder without the shoulder coming to meet it, that joint stopped moving.",
    video: "",
  },
  {
    key: "toe",
    name: "Big toe",
    will: "How to move your big toe, and the other four.",
    how: "Barefoot, feet flat. Lift only your big toe and keep the other four down. Then the reverse.",
    miss: "Most people can't do either. That's the foot that's supposed to carry you.",
    video: "",
  },
  {
    key: "breath",
    name: "Breath",
    will: "Diaphragmatic breathing, in through the nose, out through the mouth.",
    how: "One hand on your chest, one on your belly. Breathe in through your nose.",
    miss: "If the top hand moves first, you're breathing with your neck and chest, not your diaphragm.",
    video: "",
  },
];

export const CHECK = {
  eyebrow: "Sixty seconds, no email",
  heading: ["Before you read a word,", "check three joints."],
  intro: "Stand up and try these. Nobody's watching. Tap what happened.",
  could: "I could",
  couldnt: "I couldn't",
  // Will's question, verbatim.
  question: "How do you have pain if you have full range of motion?",
  // TODO: the one line on the page that is not from a voice note. Will
  // approves or rephrases it, ideally on camera.
  reveal: "You just found out where you don't have it.",
  allClear: "All three. Keep it that way: the routine below is how.",
  next: "Here's why",
};
