// One Pack, One Seriously Upgraded Bowl.
// This program writes one complete upgraded instant-noodle recipe
// for a single pack to /output/entry.txt. Node 22, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The recipe, one line at a time. Every amount is exact, every step
// carries its time and heat, and the bowl is built on one pack only.
const RECIPE_LINES: string[] = [
  "MISO-BUTTER INDOMIE",
  "1 pack Indomie Mi Goreng. Boost: 1 tbsp miso, 15 g butter, 1 tsp soy, 1 tsp chilli crisp, 1/2 lime.",
  "Protein: 60 g chicken thigh, sliced. Veg: 40 g cabbage, 30 g corn. Egg: 1 large egg.",
  "Toppings: 1 tbsp crispy garlic, 1 tsp sesame, 2 spring onions.",
  "1. Boil 550 ml water. Egg in 6 min 30 sec; ice bath, peel, halve.",
  "2. Same water, high heat: noodles 2 min 30 sec; drain, keep 2 tbsp.",
  "3. Pan, medium-high: melt butter, fry chicken 2 min a side; cabbage, corn, 1 min.",
  "4. Stir in miso, soy, chilli crisp, noodle water, 30 sec, glossy.",
  "5. Off heat, toss noodles, sachets, lime, 30 sec; top with egg, garlic, sesame, onions.",
  "Variation 1 - Peanut-chilli: peanut butter (1 tbsp) for miso; double the chilli.",
  "Variation 2 - Breakfast: 2 rashers bacon, fried crisp, for chicken; jammy egg stays.",
  "Tip 1: Pull noodles 30 sec early; they finish in the pan, never soggy.",
  "Tip 2: Lime in off the heat, stays bright.",
  "Tip 3: Sauce dry? Noodle water, 1 tbsp at a time, glossy, never soupy.",
];

// Join the lines into the entry text. A trailing newline keeps the
// file tidy; it counts toward the 1-1000 character gate, so we check.
function buildRecipe(): string {
  return RECIPE_LINES.join("\n") + "\n";
}

function main(): void {
  const text: string = buildRecipe();
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`recipe must be 1-1000 characters, got ${text.length}`);
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
  console.log(`Wrote ${text.length} characters to ${OUTPUT_PATH}`);
}

main();
