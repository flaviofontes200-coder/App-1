import React, { useState } from "react";
import { View } from "react-native";
import { OnboardingStepLayout } from "@/components/OnboardingStepLayout";
import { Chip } from "@/components/Chip";
import { useAppStore } from "@/store/useAppStore";
import { spacing } from "@/theme";
import { CookTime } from "@/types/models";

const OPTIONS: Array<{ id: CookTime; label: string }> = [
  { id: 10, label: "Até 10 min" },
  { id: 20, label: "Até 20 min" },
  { id: 30, label: "Até 30 min" },
  { id: 45, label: "Mais de 30 min" },
];

export function CookTimeScreen() {
  const preferences = useAppStore((s) => s.preferences);
  const updatePreferences = useAppStore((s) => s.updatePreferences);
  const [value, setValue] = useState<CookTime>(preferences.cookTime);

  return (
    <OnboardingStepLayout
      stepKey="OnboardingCookTime"
      title="Quanto tempo tens para cozinhar?"
      onNext={() => updatePreferences({ cookTime: value })}
    >
      <View style={{ gap: spacing.sm }}>
        {OPTIONS.map((opt) => (
          <Chip key={opt.id} label={opt.label} selected={value === opt.id} onPress={() => setValue(opt.id)} />
        ))}
      </View>
    </OnboardingStepLayout>
  );
}
