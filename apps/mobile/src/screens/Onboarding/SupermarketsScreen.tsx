import React, { useState } from "react";
import { View } from "react-native";
import { OnboardingStepLayout } from "@/components/OnboardingStepLayout";
import { Chip } from "@/components/Chip";
import { useAppStore } from "@/store/useAppStore";
import { SUPERMARKETS } from "@/data/supermarkets";
import { spacing } from "@/theme";
import { SupermarketId } from "@/types/models";

export function SupermarketsScreen() {
  const preferences = useAppStore((s) => s.preferences);
  const updatePreferences = useAppStore((s) => s.updatePreferences);
  const [selected, setSelected] = useState<SupermarketId[]>(preferences.supermarkets);

  const toggle = (id: SupermarketId) => setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]));

  return (
    <OnboardingStepLayout
      stepKey="OnboardingSupermarkets"
      title="Onde costumas fazer compras?"
      subtitle="Vamos comparar preços entre estes supermercados."
      onNext={() => updatePreferences({ supermarkets: selected })}
      nextDisabled={selected.length === 0}
    >
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.sm }}>
        {SUPERMARKETS.map((s) => (
          <Chip key={s.id} label={s.name} selected={selected.includes(s.id)} onPress={() => toggle(s.id)} />
        ))}
      </View>
    </OnboardingStepLayout>
  );
}
