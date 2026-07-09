import React, { useState } from "react";
import { Text, View } from "react-native";
import { OnboardingStepLayout } from "@/components/OnboardingStepLayout";
import { Chip } from "@/components/Chip";
import { useAppStore } from "@/store/useAppStore";
import { useTheme } from "@/theme";
import { MealType } from "@/types/models";

const MEAL_OPTIONS: Array<{ id: MealType; label: string; icon: string }> = [
  { id: "pequeno_almoco", label: "Pequeno-almoço", icon: "🥣" },
  { id: "almoco", label: "Almoço", icon: "🍽️" },
  { id: "jantar", label: "Jantar", icon: "🌙" },
  { id: "snack", label: "Snacks", icon: "🍎" },
];

const DAY_OPTIONS = [3, 5, 7];

export function MealsPerWeekScreen() {
  const preferences = useAppStore((s) => s.preferences);
  const updatePreferences = useAppStore((s) => s.updatePreferences);
  const [meals, setMeals] = useState<MealType[]>(preferences.mealsPerDay);
  const [days, setDays] = useState(preferences.daysPerWeek);
  const { colors, spacing, typography } = useTheme();

  const toggleMeal = (id: MealType) =>
    setMeals((prev) => (prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]));

  return (
    <OnboardingStepLayout
      stepKey="OnboardingMeals"
      title="Que refeições queres planear?"
      onNext={() => updatePreferences({ mealsPerDay: meals, daysPerWeek: days })}
      nextDisabled={meals.length === 0}
    >
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.sm }}>
        {MEAL_OPTIONS.map((opt) => (
          <Chip key={opt.id} label={opt.label} icon={opt.icon} selected={meals.includes(opt.id)} onPress={() => toggleMeal(opt.id)} />
        ))}
      </View>

      <Text style={[typography.subtitle, { color: colors.text, marginTop: spacing.lg }]}>Quantos dias por semana?</Text>
      <View style={{ flexDirection: "row", gap: spacing.sm, marginTop: spacing.sm }}>
        {DAY_OPTIONS.map((d) => (
          <Chip key={d} label={`${d} dias`} selected={days === d} onPress={() => setDays(d)} />
        ))}
      </View>
    </OnboardingStepLayout>
  );
}
