import React, { useState } from "react";
import { View } from "react-native";
import { OnboardingStepLayout } from "@/components/OnboardingStepLayout";
import { Chip } from "@/components/Chip";
import { useAppStore } from "@/store/useAppStore";
import { spacing } from "@/theme";

const OPTIONS = [30, 50, 80, 120];

export function BudgetScreen() {
  const preferences = useAppStore((s) => s.preferences);
  const updatePreferences = useAppStore((s) => s.updatePreferences);
  const [value, setValue] = useState(preferences.weeklyBudget);

  return (
    <OnboardingStepLayout
      stepKey="OnboardingBudget"
      title="Qual é o teu orçamento semanal para compras?"
      subtitle="Aproximado, é só para ajustarmos as sugestões."
      onNext={() => updatePreferences({ weeklyBudget: value })}
    >
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.sm }}>
        {OPTIONS.map((amount) => (
          <Chip key={amount} label={`~${amount}€`} selected={value === amount} onPress={() => setValue(amount)} />
        ))}
      </View>
    </OnboardingStepLayout>
  );
}
