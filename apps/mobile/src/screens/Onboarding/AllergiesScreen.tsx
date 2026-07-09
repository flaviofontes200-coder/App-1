import React, { useState } from "react";
import { View } from "react-native";
import { OnboardingStepLayout } from "@/components/OnboardingStepLayout";
import { Chip } from "@/components/Chip";
import { useAppStore } from "@/store/useAppStore";
import { spacing } from "@/theme";
import { Allergy } from "@/types/models";

const ALLERGIES: Array<{ id: Allergy; label: string; icon: string }> = [
  { id: "lactose", label: "Lactose", icon: "🥛" },
  { id: "gluten", label: "Glúten", icon: "🌾" },
  { id: "frutos_secos", label: "Frutos secos", icon: "🥜" },
  { id: "marisco", label: "Marisco", icon: "🦐" },
  { id: "ovo", label: "Ovo", icon: "🥚" },
  { id: "soja", label: "Soja", icon: "🌱" },
  { id: "peixe", label: "Peixe", icon: "🐟" },
  { id: "outras", label: "Outras", icon: "➕" },
];

export function AllergiesScreen() {
  const preferences = useAppStore((s) => s.preferences);
  const updatePreferences = useAppStore((s) => s.updatePreferences);
  const [selected, setSelected] = useState<Allergy[]>(preferences.allergies);

  const toggle = (id: Allergy) => setSelected((prev) => (prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]));

  return (
    <OnboardingStepLayout
      stepKey="OnboardingAllergies"
      title="Tens alergias ou restrições?"
      subtitle="Nunca te vamos sugerir receitas com estes ingredientes. Podes saltar se não tiveres nenhuma."
      onNext={() => updatePreferences({ allergies: selected })}
    >
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.sm }}>
        {ALLERGIES.map((a) => (
          <Chip key={a.id} label={a.label} icon={a.icon} selected={selected.includes(a.id)} onPress={() => toggle(a.id)} />
        ))}
      </View>
    </OnboardingStepLayout>
  );
}
