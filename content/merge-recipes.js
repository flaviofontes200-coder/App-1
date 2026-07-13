const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "recipes");
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json"));

let all = [];
for (const file of files) {
  const batch = JSON.parse(fs.readFileSync(path.join(dir, file), "utf-8"));
  all = all.concat(batch);
}

const ids = all.map((r) => r.id);
const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
if (dupes.length > 0) {
  console.error("Duplicate recipe ids across batches:", [...new Set(dupes)]);
  process.exit(1);
}

const ingredients = new Set(JSON.parse(fs.readFileSync(path.join(__dirname, "ingredients.json"), "utf-8")).map((i) => i.id));
let missing = [];
for (const r of all) {
  for (const ing of r.ingredients) {
    if (!ingredients.has(ing.ingredientId)) missing.push(r.id + " -> " + ing.ingredientId);
  }
  if (r.substitutions) {
    for (const s of r.substitutions) {
      if (!ingredients.has(s.originalIngredientId)) missing.push(r.id + " (subst) -> " + s.originalIngredientId);
    }
  }
}
if (missing.length > 0) {
  console.error("Missing ingredient refs:", missing);
  process.exit(1);
}

// Enriquece com URLs de imagem já carregadas (gerado por upload-recipe-images.js), se existir.
const imageUrlsPath = path.join(__dirname, "recipe-image-urls.json");
if (fs.existsSync(imageUrlsPath)) {
  const imageUrlById = new Map(JSON.parse(fs.readFileSync(imageUrlsPath, "utf-8")).map((e) => [e.recipeId, e.imageUrl]));
  let matched = 0;
  for (const r of all) {
    if (imageUrlById.has(r.id)) {
      r.imageUrl = imageUrlById.get(r.id);
      matched++;
    }
  }
  console.log(`Imagens associadas: ${matched}/${all.length}`);
}

fs.writeFileSync(path.join(__dirname, "recipes.json"), JSON.stringify(all, null, 2));
console.log("Merged", all.length, "recipes into content/recipes.json");

const byMealType = {};
const byDiet = {};
const byAllergen = {};
const byEquipment = {};
for (const r of all) {
  byMealType[r.mealType] = (byMealType[r.mealType] || 0) + 1;
  for (const d of r.dietTags) byDiet[d] = (byDiet[d] || 0) + 1;
  for (const a of r.allergens) byAllergen[a] = (byAllergen[a] || 0) + 1;
  for (const e of r.equipment) byEquipment[e] = (byEquipment[e] || 0) + 1;
}
console.log("By meal type:", byMealType);
console.log("By diet tag:", byDiet);
console.log("By allergen:", byAllergen);
console.log("By equipment:", byEquipment);
