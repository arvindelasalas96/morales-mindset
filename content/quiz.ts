// The three-step quiz in the hero and the final CTA. Every path ends at the
// free routine. Options are things Will named on the call and in his notes.

export const QUIZ_STEPS = [
  {
    question: "What do you want back?",
    options: [
      "Getting on the floor with my kids",
      "Training the way I used to",
      "Mornings without the back thing",
      "Feeling like my body is mine again",
    ],
  },
  {
    question: "What's in the way?",
    options: [
      "Pain in my back, hips, or shoulders",
      "Stiff, like I'm 20 years older",
      "No time",
      "No gym, no equipment",
    ],
  },
  {
    question: "Can you give it ten minutes a day?",
    options: ["Yes", "Most days", "I don't know yet"],
  },
];

export const QUIZ = {
  stepLabel: "Question",
  next: "Next",
  back: "Back",
  footnote: "Three questions. Then the routine is yours.",
  done: {
    heading: "Good. Here's where you start.",
    body: "One full routine, exactly as I do it, ten minutes. Where do I send it?",
  },
};
