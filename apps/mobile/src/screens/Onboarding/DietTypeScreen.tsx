import React, { useState } from "react";
import { View } from "react-native";
import { OnboardingStepLayout } from "@/components/OnboardingStepLayout";
import { Chip } from "@/components/Chip";
import { useAppStore } from "@/store/useAppStore";
import { spacing } from "@/theme";
import { DietType } from "@/types/models";

const DIETS: Array<{ id: DietType; label: string }> = [
  { id: "tradicional", label: "Tradicional" },
  { id: "saudavel", label: "Saudável" },
  { id: "proteica", label: "Proteica" },
  { id: "vegetariana", label: "Vegetariana" },
  { id: "vegan", label: "Vegan" },
  { id: "low_carb", label: "Low carb" },
  { id: "mediterranica", label: "Mediterrânica" },
  { id: "economica", label: "Económica" },
  { id: "sem_gluten", label: "Sem glúten" },
  { id: "sem_lactose", label: "Sem lactose" },
  { id: "rapida_simples", label: "Rápida e simples" },
];

export function DietTypeScreen() {
  const preferences = useAppStore((s) => s.preferences);
  const updatePreferences = useAppStore((s) => s.updatePreferences);
  const [selected, setSelected] = useState<DietType[]>(preferences.dietTypes);

  const toggle = (id: DietType) => setSelected((prev) => (prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]));

  return (
    <OnboardingStepLayout
      stepKey="OnboardingDiet"
      title="Que tipo de alimentação preferes?"
      subtitle="Podes escolher mais do que uma opção."
      onNext={() => updatePreferences({ dietTypes: selected })}
    >
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.sm }}>
        {DIETS.map((d) => (
          <Chip key={d.id} label={d.label} selected={selected.includes(d.id)} onPress={() => toggle(d.id)} />
        ))}
      </View>
    </OnboardingStepLayout>
  );
}
