import React, { useState } from "react";
import { View } from "react-native";
import { OnboardingStepLayout } from "@/components/OnboardingStepLayout";
import { Chip } from "@/components/Chip";
import { useAppStore } from "@/store/useAppStore";
import { spacing } from "@/theme";
import { Equipment } from "@/types/models";

const EQUIPMENT: Array<{ id: Equipment; label: string; icon: string }> = [
  { id: "fogao", label: "Fogão", icon: "🔥" },
  { id: "forno", label: "Forno", icon: "🍞" },
  { id: "microondas", label: "Micro-ondas", icon: "📡" },
  { id: "airfryer", label: "Airfryer", icon: "🍟" },
  { id: "bimby", label: "Bimby / robot", icon: "🤖" },
  { id: "liquidificadora", label: "Liquidificadora", icon: "🥤" },
  { id: "grelhador", label: "Grelhador", icon: "🍖" },
  { id: "torradeira", label: "Torradeira", icon: "🍞" },
  { id: "panela_pressao", label: "Panela de pressão", icon: "♨️" },
];

export function EquipmentScreen() {
  const preferences = useAppStore((s) => s.preferences);
  const updatePreferences = useAppStore((s) => s.updatePreferences);
  const [selected, setSelected] = useState<Equipment[]>(preferences.equipment);

  const toggle = (id: Equipment) => setSelected((prev) => (prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]));

  return (
    <OnboardingStepLayout
      stepKey="OnboardingEquipment"
      title="Que equipamentos tens em casa?"
      onNext={() => updatePreferences({ equipment: selected })}
    >
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.sm }}>
        {EQUIPMENT.map((eq) => (
          <Chip key={eq.id} label={eq.label} icon={eq.icon} selected={selected.includes(eq.id)} onPress={() => toggle(eq.id)} />
        ))}
      </View>
    </OnboardingStepLayout>
  );
}
