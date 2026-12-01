// One Pack, One Seriously Upgraded Bowl
// make.fun bounty u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4
//
// A single pack of chicken instant noodles, rebuilt as a charred-corn
// and lime peanut bowl. The program is fully deterministic: no clock,
// no randomness, no network, no input. It renders the recipe text and
// writes it to /output/entry.txt, the one file the grader reads.

import { mkdirSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 1000;

// ---------------------------------------------------------------------------
// The bowl, in parts. Every amount is exact: one pack, one bowl, one eater.
// ---------------------------------------------------------------------------

const title = "ONE PACK: CHARRED CORN & LIME PEANUT NOODLES";

const brothBoost =
  "BROTH: 400 ml water + sachet; 1 tbsp peanut butter, 1 tsp chilli " +
  "crisp, 1 tsp honey; off heat, 1 tsp vinegar + 1/2 lime juice.";

const protein = "PROTEIN: 1 large egg + 60 g rotisserie chicken.";

const vegetables =
  "VEG: 40 g sweetcorn, 30 g spinach, 1 spring onion.";

const toppings = "TOPPINGS: 1 tbsp peanuts, 1 tsp sesame seeds.";

// ---------------------------------------------------------------------------
// Cooking, in order. Times and heat levels are part of the step, so a
// beginner never has to guess when to turn the hob down.
// ---------------------------------------------------------------------------

const steps: string[] = [
  "1. Boil 500 ml water; egg 6 1/2 min, ice water 2 min, peel.",
  "2. Dry pan, high heat: char corn 2 min till speckled.",
  "3. Boil 400 ml water, high; noodles + sachet 2 min, 30 sec under packet.",
  "4. Stir in peanut butter, chilli crisp, honey, spinach, chicken; " +
    "simmer 30 sec, medium.",
  "5. Off heat, add vinegar + lime; top with egg, corn, spring onion, " +
    "peanuts, sesame.",
];

// ---------------------------------------------------------------------------
// Two ways to bend the bowl, and three habits that keep it rich,
// balanced and never soggy.
// ---------------------------------------------------------------------------

const variations =
  "VARIATIONS: (1) Smoky miso: peanut butter -> 1 tbsp white miso + " +
  "1/2 tsp paprika. (2) Green crunch: chicken -> 80 g mushrooms fried " +
  "3 min + 20 g edamame.";

const tips =
  "TIPS: (1) Undercook 30 sec: noodles finish springy, not soggy. " +
  "(2) Acid off heat keeps it bright. (3) Warm bowl, serve at once, " +
  "or noodles drink the broth dry.";

// ---------------------------------------------------------------------------
// Render + gate. The entry must be UTF-8 text of 1 to 1000 characters
// and more than whitespace, so check that here before writing.
// ---------------------------------------------------------------------------

function renderEntry(): string {
  const lines: string[] = [
    title,
    "",
    brothBoost,
    protein,
    vegetables,
    toppings,
    "",
    ...steps,
    "",
    variations,
    tips,
  ];
  return lines.join("\n") + "\n";
}

const entry = renderEntry();

if (entry.trim().length === 0) {
  throw new Error("entry is empty");
}
if (entry.length > MAX_CHARS) {
  throw new Error(
    `entry is ${entry.length} characters, over the ${MAX_CHARS} limit`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, entry, "utf8");
console.log(`wrote ${OUT_PATH} (${entry.length} characters)`);
