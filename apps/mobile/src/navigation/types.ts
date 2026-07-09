import { MealType } from "@/types/models";

export type RootStackParamList = {
  Welcome: undefined;
  OnboardingHousehold: undefined;
  OnboardingMeals: undefined;
  OnboardingGoal: undefined;
  OnboardingDiet: undefined;
  OnboardingAllergies: undefined;
  OnboardingPreferences: undefined;
  OnboardingCookTime: undefined;
  OnboardingEquipment: undefined;
  OnboardingSupermarkets: undefined;
  OnboardingBudget: undefined;
  OnboardingStyle: undefined;
  GeneratingPlan: undefined;
  Main: undefined;
  RecipeDetail: { recipeId: string };
  SwapRecipe: { dayIndex: number; mealType: MealType };
  ProductDetail: { ingredientId: string };
  Savings: undefined;
  Favorites: undefined;
  Subscription: undefined;
  Paywall: { source: string };
  Settings: undefined;
  PurchaseHistory: undefined;
  Pantry: undefined;
};

export type MainTabParamList = {
  Today: undefined;
  Plan: undefined;
  ShoppingList: undefined;
  Compare: undefined;
  Profile: undefined;
};

export const ONBOARDING_STEPS: Array<keyof RootStackParamList> = [
  "OnboardingHousehold",
  "OnboardingMeals",
  "OnboardingGoal",
  "OnboardingDiet",
  "OnboardingAllergies",
  "OnboardingPreferences",
  "OnboardingCookTime",
  "OnboardingEquipment",
  "OnboardingSupermarkets",
  "OnboardingBudget",
  "OnboardingStyle",
];
