import { create } from "zustand";
import { generateWeeklyPlan } from "@/services/planGenerator";
import { generateShoppingList } from "@/services/shoppingListGenerator";
import { MealPlan, ShoppingListItem, UserPreferences } from "@/types/models";

const DEFAULT_PREFERENCES: UserPreferences = {
  householdSize: 2,
  mealsPerDay: ["almoco", "jantar"],
  daysPerWeek: 7,
  goal: "poupar_dinheiro",
  dietTypes: ["saudavel"],
  allergies: [],
  dislikedIngredients: [],
  likedIngredients: [],
  cookTime: 30,
  equipment: ["fogao", "forno", "microondas"],
  supermarkets: ["continente", "pingo_doce", "lidl"],
  weeklyBudget: 50,
  recipeStylePriorities: ["baratas", "rapidas"],
};

interface AppState {
  onboardingComplete: boolean;
  preferences: UserPreferences;
  mealPlan: MealPlan | null;
  shoppingList: ShoppingListItem[];
  favoriteRecipeIds: string[];
  feedback: Record<string, "liked" | "disliked">;
  isPremium: boolean;
  monthlySavings: number;

  updatePreferences: (patch: Partial<UserPreferences>) => void;
  completeOnboardingAndGeneratePlan: () => void;
  regeneratePlan: () => void;
  swapRecipeInPlan: (dayIndex: number, mealType: MealPlan["items"][number]["mealType"], newRecipeId: string) => void;
  regenerateShoppingList: () => void;
  toggleOwnedAtHome: (ingredientId: string) => void;
  removeShoppingListItem: (ingredientId: string) => void;
  toggleFavorite: (recipeId: string) => void;
  setFeedback: (recipeId: string, value: "liked" | "disliked") => void;
  setPremium: (value: boolean) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  onboardingComplete: false,
  preferences: DEFAULT_PREFERENCES,
  mealPlan: null,
  shoppingList: [],
  favoriteRecipeIds: [],
  feedback: {},
  isPremium: false,
  monthlySavings: 32.4,

  updatePreferences: (patch) => set((state) => ({ preferences: { ...state.preferences, ...patch } })),

  completeOnboardingAndGeneratePlan: () => {
    const plan = generateWeeklyPlan(get().preferences, new Date().toISOString().slice(0, 10));
    set({ mealPlan: plan, shoppingList: generateShoppingList(plan), onboardingComplete: true });
  },

  regeneratePlan: () => {
    const plan = generateWeeklyPlan(get().preferences, new Date().toISOString().slice(0, 10));
    set({ mealPlan: plan, shoppingList: generateShoppingList(plan) });
  },

  swapRecipeInPlan: (dayIndex, mealType, newRecipeId) => {
    const plan = get().mealPlan;
    if (!plan) return;
    const items = plan.items.map((item) =>
      item.dayIndex === dayIndex && item.mealType === mealType ? { ...item, recipeId: newRecipeId } : item
    );
    const updatedPlan = { ...plan, items };
    set({ mealPlan: updatedPlan, shoppingList: generateShoppingList(updatedPlan) });
  },

  regenerateShoppingList: () => {
    const plan = get().mealPlan;
    if (!plan) return;
    set({ shoppingList: generateShoppingList(plan) });
  },

  toggleOwnedAtHome: (ingredientId) =>
    set((state) => ({
      shoppingList: state.shoppingList.map((item) =>
        item.ingredientId === ingredientId ? { ...item, ownedAtHome: !item.ownedAtHome } : item
      ),
    })),

  removeShoppingListItem: (ingredientId) =>
    set((state) => ({ shoppingList: state.shoppingList.filter((item) => item.ingredientId !== ingredientId) })),

  toggleFavorite: (recipeId) =>
    set((state) => ({
      favoriteRecipeIds: state.favoriteRecipeIds.includes(recipeId)
        ? state.favoriteRecipeIds.filter((id) => id !== recipeId)
        : [...state.favoriteRecipeIds, recipeId],
    })),

  setFeedback: (recipeId, value) => set((state) => ({ feedback: { ...state.feedback, [recipeId]: value } })),

  setPremium: (value) => set({ isPremium: value }),
}));
