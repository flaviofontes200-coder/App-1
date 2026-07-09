import { getIngredient } from "@/data/ingredients";
import { getRecipe } from "@/data/recipes";
import { MealPlan, ShoppingListItem } from "@/types/models";

export function generateShoppingList(plan: MealPlan): ShoppingListItem[] {
  const totals = new Map<string, { quantity: number; unit: ShoppingListItem["unit"] }>();

  for (const item of plan.items) {
    const recipe = getRecipe(item.recipeId);
    for (const ing of recipe.ingredients) {
      const existing = totals.get(ing.ingredientId);
      if (existing) {
        existing.quantity += ing.quantity;
      } else {
        totals.set(ing.ingredientId, { quantity: ing.quantity, unit: ing.unit });
      }
    }
  }

  const list: ShoppingListItem[] = [];
  for (const [ingredientId, { quantity, unit }] of totals) {
    const ingredient = getIngredient(ingredientId);
    list.push({
      ingredientId,
      quantity: Math.round(quantity * 100) / 100,
      unit,
      category: ingredient.category,
      ownedAtHome: false,
    });
  }

  return list.sort((a, b) => a.category.localeCompare(b.category));
}

export const CATEGORY_LABELS: Record<string, string> = {
  fruta_legumes: "Fruta e Legumes",
  carne_peixe: "Carne e Peixe",
  laticinios: "Laticínios",
  mercearia: "Mercearia",
  congelados: "Congelados",
  bebidas: "Bebidas",
  outros: "Outros",
};
