import React, { useState } from "react";
import { View } from "react-native";
import { OnboardingStepLayout } from "@/components/OnboardingStepLayout";
import { Chip } from "@/components/Chip";
import { useAppStore } from "@/store/useAppStore";
import { spacing } from "@/theme";

const OPTIONS = [1, 2, 3, 4, 5, 6];

export function HouseholdSizeScreen() {
  const preferences = useAppStore((s) => s.preferences);
  const updatePreferences = useAppStore((s) => s.updatePreferences);
  const [value, setValue] = useState(preferences.householdSize);

  return (
    <OnboardingStepLayout
      stepKey="OnboardingHousehold"
      title="Quantas pessoas vivem em tua casa?"
      subtitle="Vamos ajustar as doses das receitas."
      onNext={() => updatePreferences({ householdSize: value })}
    >
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.sm }}>
        {OPTIONS.map((n) => (
          <Chip key={n} label={n === 6 ? "6+" : String(n)} selected={value === n} onPress={() => setValue(n)} />
        ))}
      </View>
    </OnboardingStepLayout>
  );
}
