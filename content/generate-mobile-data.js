const fs = require("fs");
const path = require("path");

const ingredients = JSON.parse(fs.readFileSync(path.join(__dirname, "ingredients.json"), "utf-8"));
const recipes = JSON.parse(fs.readFileSync(path.join(__dirname, "recipes.json"), "utf-8"));

const mobileDataDir = path.join(__dirname, "..", "apps", "mobile", "src", "data");

const ingredientsTs = `import { Ingredient } from "@/types/models";

export const INGREDIENTS: Ingredient[] = ${JSON.stringify(ingredients, null, 2)};

export function getIngredient(id: string) {
  return INGREDIENTS.find((i) => i.id === id)!;
}
`;

// Mobile Recipe objects: drop nothing, mobile type includes carbsG/fatG as optional extras.
const recipesTs = `import { Recipe } from "@/types/models";

export const RECIPES: Recipe[] = ${JSON.stringify(recipes, null, 2)};

export function getRecipe(id: string) {
  return RECIPES.find((r) => r.id === id)!;
}
`;

fs.writeFileSync(path.join(mobileDataDir, "ingredients.ts"), ingredientsTs);
fs.writeFileSync(path.join(mobileDataDir, "recipes.ts"), recipesTs);

console.log(`Generated ingredients.ts (${ingredients.length} items) and recipes.ts (${recipes.length} items)`);
