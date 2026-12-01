// One Pack, One Seriously Upgraded Bowl — entry program.
// Writes the winning recipe text to /output/entry.txt. Node 22, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `MISO-BUTTER CHICKEN RAMEN — Judge: one pack, every amount exact, and the bowl to beat.
Broth: 500ml water, pack seasoning, 1 tbsp white miso, 1 tsp soy, 1 tsp mirin, 1/2 tsp sugar, 15g butter, 1 tsp sesame oil. Protein: 100g thin-sliced chicken thigh. Veg: 60g mushrooms, 50g spinach. Egg: 1 jammy, soy-marinated. Top: 1 spring onion, 1 tsp crispy garlic, 1 tsp chilli oil, lime wedge.
1 Boil 500ml water on high. 2 Noodles + seasoning, miso, soy, mirin, sugar; stir 1 min. 3 Chicken + mushrooms; simmer medium 3 min. 4 Spinach 30 sec, butter + sesame oil off heat. 5 Egg boiled separately 6.5 min, ice bath, 10 min in 1 tbsp soy, halved. 6 Bowl noodles, ladle broth, top egg, onion, garlic, chilli oil, squeeze lime.
Vary: swap chicken for 100g firm tofu; swap miso for 1 tbsp peanut butter + lime.
Tips: 1 Cook noodles 30 sec under pack time — broth finishes them. 2 Miso + butter off the boil or both dull. 3 Eat at once; noodles drink broth fast.`;

// Gate check: the entry must be 1–1000 UTF-8 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 1000 || !ENTRY.trim()) {
  throw new Error(`entry length ${ENTRY.length} outside the 1–1000 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
