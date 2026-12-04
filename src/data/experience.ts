export const bouncerRiddle = {
  prompt: "I have no real-world value, but every table needs me. You receive 1,000 of me when you enter the casino. What am I?",
  hint: "A HINT FROM THE DOOR: YOUR STARTING BALANCE IS 1,000.",
  answer: "chips",
  wrongAnswers: [
    "I've seen better guesses from a roulette wheel.",
    "Nice try. The velvet rope stays closed.",
    "My grandmother could answer that one.",
  ],
} as const;

export const takeover = {
  rivalName: "THE HOUSE",
  rivalTagline: "WE OWN THE NIGHT NOW",
  taunt: "We fixed your little casino. You're welcome. Our tables are better, our house is bigger, and your mascot works for us now.",
  mascotTaunt: "FEST? Finished.",
  rescueCode: "FEST",
  attackDelayMinimumMs: 30_000,
  attackDelayMaximumMs: 60_000,
  destructionDurationMs: 5_000,
  rescueDurationMs: 5_000,
} as const;
