import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { MainTabParamList } from "./types";
import { useTheme } from "@/theme";
import { TodayScreen } from "@/screens/Dashboard/TodayScreen";
import { WeeklyPlanScreen } from "@/screens/Plan/WeeklyPlanScreen";
import { ShoppingListScreen } from "@/screens/ShoppingList/ShoppingListScreen";
import { PriceComparisonScreen } from "@/screens/Pricing/PriceComparisonScreen";
import { ProfileScreen } from "@/screens/Profile/ProfileScreen";

const Tab = createBottomTabNavigator<MainTabParamList>();

const ICONS: Record<keyof MainTabParamList, keyof typeof Ionicons.glyphMap> = {
  Today: "sunny-outline",
  Plan: "calendar-outline",
  ShoppingList: "cart-outline",
  Compare: "swap-horizontal-outline",
  Profile: "person-outline",
};

const LABELS: Record<keyof MainTabParamList, string> = {
  Today: "Hoje",
  Plan: "Plano",
  ShoppingList: "Lista",
  Compare: "Comparar",
  Profile: "Perfil",
};

export function MainTabNavigator() {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        tabBarLabel: LABELS[route.name as keyof MainTabParamList],
        tabBarIcon: ({ color, size }) => <Ionicons name={ICONS[route.name as keyof MainTabParamList]} color={color} size={size} />,
      })}
    >
      <Tab.Screen name="Today" component={TodayScreen} />
      <Tab.Screen name="Plan" component={WeeklyPlanScreen} />
      <Tab.Screen name="ShoppingList" component={ShoppingListScreen} />
      <Tab.Screen name="Compare" component={PriceComparisonScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
