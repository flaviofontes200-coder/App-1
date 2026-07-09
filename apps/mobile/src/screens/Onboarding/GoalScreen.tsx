import React, { useState } from "react";
import { View } from "react-native";
import { OnboardingStepLayout } from "@/components/OnboardingStepLayout";
import { Chip } from "@/components/Chip";
import { useAppStore } from "@/store/useAppStore";
import { spacing } from "@/theme";
import { Goal } from "@/types/models";

const GOALS: Array<{ id: Goal; label: string; icon: string }> = [
  { id: "poupar_dinheiro", label: "Poupar dinheiro", icon: "💰" },
  { id: "comer_saudavel", label: "Comer mais saudável", icon: "🥦" },
  { id: "ganhar_massa_muscular", label: "Ganhar massa muscular", icon: "💪" },
  { id: "perder_peso", label: "Perder peso", icon: "⚖️" },
  { id: "poupar_tempo", label: "Poupar tempo", icon: "⏱️" },
  { id: "comer_familia", label: "Comer melhor em família", icon: "👨‍👩‍👧" },
  { id: "reduzir_desperdicio", label: "Reduzir desperdício", icon: "♻️" },
];

export function GoalScreen() {
  const preferences = useAppStore((s) => s.preferences);
  const updatePreferences = useAppStore((s) => s.updatePreferences);
  const [goal, setGoal] = useState<Goal>(preferences.goal);

  return (
    <OnboardingStepLayout
      stepKey="OnboardingGoal"
      title="Qual é o teu objetivo principal?"
      onNext={() => updatePreferences({ goal })}
    >
      <View style={{ gap: spacing.sm }}>
        {GOALS.map((g) => (
          <Chip key={g.id} label={g.label} icon={g.icon} selected={goal === g.id} onPress={() => setGoal(g.id)} />
        ))}
      </View>
    </OnboardingStepLayout>
  );
}
