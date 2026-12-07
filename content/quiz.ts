// The three-step quiz in the hero and the final CTA. Every path ends at the
// free routine. Options are things Will named on the call and in his notes.

export const QUIZ_STEPS = [
  {
    question: "What do you feel most right now?",
    options: [
      "Stiff, like my body is 20 years older",
      "Pain in my back, hips, or shoulders",
      "No time, no energy",
      "No gym, no equipment",
    ],
  },
  {
    question: "What did you used to do?",
    options: [
      "Played a sport",
      "Trained hard, then life happened",
      "Never really trained",
      "Rebuilding after injury or surgery",
    ],
  },
  {
    question: "How much time can you give it?",
    options: ["Ten minutes a day", "A few times a week", "I don't know yet"],
  },
];

export const QUIZ = {
  stepLabel: "Step",
  next: "Next",
  back: "Back",
  footnote: "Check if the daily routine fits you. No pressure, no spam.",
  done: {
    heading: "Good. Start here.",
    body: "The full daily routine, exactly as I do it. Ten minutes. Tell me where to send it.",
  },
};
