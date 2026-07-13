import React, { useMemo, useState } from "react";
import { Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ScreenContainer } from "@/components/ScreenContainer";
import { Card } from "@/components/Card";
import { Chip } from "@/components/Chip";
import { RecipeThumbnail } from "@/components/RecipeThumbnail";
import { useAppStore } from "@/store/useAppStore";
import { useTheme } from "@/theme";
import { RECIPES } from "@/data/recipes";
import { RootStackParamList } from "@/navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "SwapRecipe">;

type SortMode = "relevante" | "barata" | "rapida" | "proteica";

export function SwapRecipeScreen({ route, navigation }: Props) {
  const { dayIndex, mealType } = route.params;
  const { colors, spacing, typography } = useTheme();
  const swapRecipeInPlan = useAppStore((s) => s.swapRecipeInPlan);
  const [sortMode, setSortMode] = useState<SortMode>("relevante");

  const candidates = useMemo(() => {
    const list = RECIPES.filter((r) => r.mealType === mealType);
    if (sortMode === "barata") return [...list].sort((a, b) => a.costEstimate - b.costEstimate);
    if (sortMode === "rapida") return [...list].sort((a, b) => a.prepMinutes - b.prepMinutes);
    if (sortMode === "proteica") return [...list].sort((a, b) => b.proteinG - a.proteinG);
    return list;
  }, [mealType, sortMode]);

  return (
    <ScreenContainer>
      <Text style={[typography.title, { color: colors.text }]}>Trocar receita</Text>

      <View style={{ flexDirection: "row", gap: spacing.sm }}>
        <Chip label="Relevante" selected={sortMode === "relevante"} onPress={() => setSortMode("relevante")} />
        <Chip label="Mais barata" selected={sortMode === "barata"} onPress={() => setSortMode("barata")} />
        <Chip label="Mais rápida" selected={sortMode === "rapida"} onPress={() => setSortMode("rapida")} />
        <Chip label="Mais proteica" selected={sortMode === "proteica"} onPress={() => setSortMode("proteica")} />
      </View>

      {candidates.map((recipe) => (
        <Card
          key={recipe.id}
          onPress={() => {
            swapRecipeInPlan(dayIndex, mealType, recipe.id);
            navigation.goBack();
          }}
        >
          <View style={{ flexDirection: "row", gap: spacing.md, alignItems: "center" }}>
            <RecipeThumbnail imageUrl={recipe.imageUrl} imageEmoji={recipe.imageEmoji} size={56} />
            <View style={{ flex: 1 }}>
              <Text style={[typography.bodyBold, { color: colors.text }]}>{recipe.name}</Text>
              <Text style={[typography.caption, { color: colors.textMuted }]}>
                {recipe.prepMinutes} min · {recipe.costEstimate.toFixed(2)}€ · {recipe.proteinG}g proteína
              </Text>
            </View>
          </View>
        </Card>
      ))}
    </ScreenContainer>
  );
}
