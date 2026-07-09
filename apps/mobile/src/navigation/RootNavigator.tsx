import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "./types";
import { MainTabNavigator } from "./MainTabNavigator";

import { WelcomeScreen } from "@/screens/Welcome/WelcomeScreen";
import { HouseholdSizeScreen } from "@/screens/Onboarding/HouseholdSizeScreen";
import { MealsPerWeekScreen } from "@/screens/Onboarding/MealsPerWeekScreen";
import { GoalScreen } from "@/screens/Onboarding/GoalScreen";
import { DietTypeScreen } from "@/screens/Onboarding/DietTypeScreen";
import { AllergiesScreen } from "@/screens/Onboarding/AllergiesScreen";
import { PreferencesScreen } from "@/screens/Onboarding/PreferencesScreen";
import { CookTimeScreen } from "@/screens/Onboarding/CookTimeScreen";
import { EquipmentScreen } from "@/screens/Onboarding/EquipmentScreen";
import { SupermarketsScreen } from "@/screens/Onboarding/SupermarketsScreen";
import { BudgetScreen } from "@/screens/Onboarding/BudgetScreen";
import { RecipeStyleScreen } from "@/screens/Onboarding/RecipeStyleScreen";
import { GeneratingPlanScreen } from "@/screens/Onboarding/GeneratingPlanScreen";

import { RecipeDetailScreen } from "@/screens/Recipe/RecipeDetailScreen";
import { SwapRecipeScreen } from "@/screens/Recipe/SwapRecipeScreen";
import { ProductDetailScreen } from "@/screens/Pricing/ProductDetailScreen";
import { SavingsScreen } from "@/screens/Savings/SavingsScreen";
import { FavoritesScreen } from "@/screens/Favorites/FavoritesScreen";
import { SubscriptionScreen } from "@/screens/Profile/SubscriptionScreen";
import { PaywallScreen } from "@/screens/Paywall/PaywallScreen";
import { SettingsScreen } from "@/screens/Profile/SettingsScreen";
import { PurchaseHistoryScreen } from "@/screens/Profile/PurchaseHistoryScreen";
import { PantryScreen } from "@/screens/Profile/PantryScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="OnboardingHousehold" component={HouseholdSizeScreen} />
      <Stack.Screen name="OnboardingMeals" component={MealsPerWeekScreen} />
      <Stack.Screen name="OnboardingGoal" component={GoalScreen} />
      <Stack.Screen name="OnboardingDiet" component={DietTypeScreen} />
      <Stack.Screen name="OnboardingAllergies" component={AllergiesScreen} />
      <Stack.Screen name="OnboardingPreferences" component={PreferencesScreen} />
      <Stack.Screen name="OnboardingCookTime" component={CookTimeScreen} />
      <Stack.Screen name="OnboardingEquipment" component={EquipmentScreen} />
      <Stack.Screen name="OnboardingSupermarkets" component={SupermarketsScreen} />
      <Stack.Screen name="OnboardingBudget" component={BudgetScreen} />
      <Stack.Screen name="OnboardingStyle" component={RecipeStyleScreen} />
      <Stack.Screen name="GeneratingPlan" component={GeneratingPlanScreen} />
      <Stack.Screen name="Main" component={MainTabNavigator} />
      <Stack.Screen name="RecipeDetail" component={RecipeDetailScreen} />
      <Stack.Screen name="SwapRecipe" component={SwapRecipeScreen} options={{ presentation: "modal" }} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
      <Stack.Screen name="Savings" component={SavingsScreen} />
      <Stack.Screen name="Favorites" component={FavoritesScreen} />
      <Stack.Screen name="Subscription" component={SubscriptionScreen} />
      <Stack.Screen name="Paywall" component={PaywallScreen} options={{ presentation: "modal" }} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="PurchaseHistory" component={PurchaseHistoryScreen} />
      <Stack.Screen name="Pantry" component={PantryScreen} />
    </Stack.Navigator>
  );
}
