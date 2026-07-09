import React, { useState } from "react";
import { View } from "react-native";
import { OnboardingStepLayout } from "@/components/OnboardingStepLayout";
import { Chip } from "@/components/Chip";
import { useAppStore } from "@/store/useAppStore";
import { spacing } from "@/theme";
import { UserPreferences } from "@/types/models";

type Priority = UserPreferences["recipeStylePriorities"][number];

const OPTIONS: Array<{ id: Priority; label: string }> = [
  { id: "baratas", label: "Baratas" },
  { id: "rapidas", label: "Rápidas" },
  { id: "saudaveis", label: "Saudáveis" },
  { id: "variadas", label: "Variadas" },
  { id: "proteicas", label: "Proteicas" },
  { id: "familiares", label: "Familiares" },
  { id: "simples", label: "Simples" },
];

export function RecipeStyleScreen() {
  const preferences = useAppStore((s) => s.preferences);
  const updatePreferences = useAppStore((s) => s.updatePreferences);
  const [selected, setSelected] = useState<Priority[]>(preferences.recipeStylePriorities);

  const toggle = (id: Priority) => setSelected((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));

  return (
    <OnboardingStepLayout
      stepKey="OnboardingStyle"
      title="Que tipo de receitas queres ver mais?"
      nextLabel="Criar o meu plano"
      onNext={() => updatePreferences({ recipeStylePriorities: selected })}
    >
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.sm }}>
        {OPTIONS.map((opt) => (
          <Chip key={opt.id} label={opt.label} selected={selected.includes(opt.id)} onPress={() => toggle(opt.id)} />
        ))}
      </View>
    </OnboardingStepLayout>
  );
}
