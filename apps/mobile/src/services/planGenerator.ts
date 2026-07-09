import { RECIPES } from "@/data/recipes";
import { MealPlan, MealPlanItem, MealType, Recipe, UserPreferences } from "@/types/models";

const GOAL_LABEL_BOOST: Record<UserPreferences["goal"], string[]> = {
  poupar_dinheiro: ["economica", "barata"],
  comer_saudavel: ["saudavel"],
  ganhar_massa_muscular: ["proteica"],
  perder_peso: ["low_carb", "saudavel"],
  poupar_tempo: ["rapida_simples", "rápida"],
  comer_familia: ["familiares"],
  reduzir_desperdicio: [],
};

function isAllowed(recipe: Recipe, prefs: UserPreferences): boolean {
  const hasBlockedAllergen = recipe.allergens.some((a) => prefs.allergies.includes(a));
  if (hasBlockedAllergen) return false;

  const needsUnavailableEquipment = recipe.equipment.length > 0 && !recipe.equipment.some((eq) => prefs.equipment.includes(eq));
  if (needsUnavailableEquipment) return false;

  if (recipe.prepMinutes > prefs.cookTime + 10) return false;

  const dislikesHit = prefs.dislikedIngredients.some((disliked) =>
    recipe.ingredients.some((ing) => ing.ingredientId.includes(disliked.toLowerCase().trim()))
  );
  if (dislikesHit) return false;

  return true;
}

function scoreRecipe(recipe: Recipe, prefs: UserPreferences): number {
  let score = 0;
  const dietOverlap = recipe.dietTags.filter((t) => prefs.dietTypes.includes(t)).length;
  score += dietOverlap * 3;

  const goalLabels = GOAL_LABEL_BOOST[prefs.goal] ?? [];
  const goalMatch = recipe.dietTags.some((t) => goalLabels.includes(t)) || recipe.labels.some((l) => goalLabels.includes(l.toLowerCase()));
  if (goalMatch) score += 5;

  const likesHit = prefs.likedIngredients.some((liked) =>
    recipe.ingredients.some((ing) => ing.ingredientId.includes(liked.toLowerCase().trim()))
  );
  if (likesHit) score += 2;

  if (recipe.prepMinutes <= prefs.cookTime) score += 1;

  return score;
}

export function generateWeeklyPlan(prefs: UserPreferences, weekStartDate: string): MealPlan {
  const items: MealPlanItem[] = [];
  const recentByMeal: Record<MealType, string[]> = { pequeno_almoco: [], almoco: [], jantar: [], snack: [] };

  for (let day = 0; day < prefs.daysPerWeek; day++) {
    for (const mealType of prefs.mealsPerDay) {
      const candidates = RECIPES.filter((r) => r.mealType === mealType && isAllowed(r, prefs)).sort(
        (a, b) => scoreRecipe(b, prefs) - scoreRecipe(a, prefs)
      );

      if (candidates.length === 0) continue;

      const recentlyUsed = recentByMeal[mealType];
      const pick = candidates.find((c) => !recentlyUsed.includes(c.id)) ?? candidates[day % candidates.length];

      items.push({ dayIndex: day, mealType, recipeId: pick.id });
      recentByMeal[mealType] = [...recentlyUsed, pick.id].slice(-2);
    }
  }

  return { weekStartDate, items };
}
