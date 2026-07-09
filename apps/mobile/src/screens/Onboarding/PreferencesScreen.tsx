import React, { useState } from "react";
import { Text, TextInput } from "react-native";
import { OnboardingStepLayout } from "@/components/OnboardingStepLayout";
import { useAppStore } from "@/store/useAppStore";
import { useTheme } from "@/theme";

function parseList(text: string): string[] {
  return text
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function PreferencesScreen() {
  const preferences = useAppStore((s) => s.preferences);
  const updatePreferences = useAppStore((s) => s.updatePreferences);
  const [liked, setLiked] = useState(preferences.likedIngredients.join(", "));
  const [disliked, setDisliked] = useState(preferences.dislikedIngredients.join(", "));
  const { colors, spacing, radius, typography } = useTheme();

  const inputStyle = {
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.md,
    padding: spacing.md,
    color: colors.text,
    ...typography.body,
  };

  return (
    <OnboardingStepLayout
      stepKey="OnboardingPreferences"
      title="Gostos e o que evitar"
      subtitle="Opcional — podes deixar em branco e saltar."
      onNext={() => updatePreferences({ likedIngredients: parseList(liked), dislikedIngredients: parseList(disliked) })}
    >
      <Text style={[typography.subtitle, { color: colors.text }]}>O que gostas muito?</Text>
      <TextInput
        style={inputStyle}
        placeholder="ex.: frango, massa, morango"
        placeholderTextColor={colors.textMuted}
        value={liked}
        onChangeText={setLiked}
      />

      <Text style={[typography.subtitle, { color: colors.text, marginTop: spacing.lg }]}>O que não gostas?</Text>
      <TextInput
        style={inputStyle}
        placeholder="ex.: espinafres, peixe"
        placeholderTextColor={colors.textMuted}
        value={disliked}
        onChangeText={setDisliked}
      />
    </OnboardingStepLayout>
  );
}
