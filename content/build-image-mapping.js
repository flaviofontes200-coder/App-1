const fs = require("fs");
const path = require("path");

const IMAGES_DIR = "H:\\Flávio\\Imagens pratos app";
const recipes = require("./recipes.json");

// Parse "ChatGPT Image 9_07_2026, 21_54_51 (1).png" -> sortable key [HH,MM,SS,N]
function parseKey(filename) {
  const m = filename.match(/(\d{2})_(\d{2})_(\d{2}) \((\d+)\)\.png$/i);
  if (!m) throw new Error("Unexpected filename format: " + filename);
  const [, hh, mm, ss, n] = m;
  return [Number(hh), Number(mm), Number(ss), Number(n)];
}

function compareKeys(a, b) {
  for (let i = 0; i < 4; i++) {
    if (a[i] !== b[i]) return a[i] - b[i];
  }
  return 0;
}

const files = fs
  .readdirSync(IMAGES_DIR)
  .filter((f) => f.toLowerCase().endsWith(".png"))
  .map((f) => ({ f, key: parseKey(f) }))
  .sort((a, b) => compareKeys(a.key, b.key))
  .map((x) => x.f);

const sortedRecipes = [...recipes].sort((a, b) => a.name.localeCompare(b.name, "pt"));

if (files.length !== sortedRecipes.length) {
  console.error(`MISMATCH: ${files.length} imagens vs ${sortedRecipes.length} receitas`);
  process.exit(1);
}

const mapping = sortedRecipes.map((recipe, i) => ({
  recipeId: recipe.id,
  recipeName: recipe.name,
  imageFile: files[i],
  imagePath: path.join(IMAGES_DIR, files[i]),
}));

fs.writeFileSync(path.join(__dirname, "recipe-images-mapping.json"), JSON.stringify(mapping, null, 2));
console.log(`Mapeamento criado: ${mapping.length} pares receita<->imagem.`);
console.log("Primeiros 3:");
mapping.slice(0, 3).forEach((m) => console.log(`  ${m.recipeName} -> ${m.imageFile}`));
console.log("Últimos 3:");
mapping.slice(-3).forEach((m) => console.log(`  ${m.recipeName} -> ${m.imageFile}`));
