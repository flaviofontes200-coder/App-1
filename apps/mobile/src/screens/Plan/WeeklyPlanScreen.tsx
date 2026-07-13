import React from "react";
import { Pressable, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ScreenContainer } from "@/components/ScreenContainer";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { Tag } from "@/components/Tag";
import { RecipeThumbnail } from "@/components/RecipeThumbnail";
import { useAppStore } from "@/store/useAppStore";
import { useTheme } from "@/theme";
import { getRecipe } from "@/data/recipes";
import { RootStackParamList } from "@/navigation/types";
import { MealType } from "@/types/models";

const DAY_LABELS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];
const MEAL_LABELS: Record<MealType, string> = {
  pequeno_almoco: "Pequeno-almoço",
  almoco: "Almoço",
  jantar: "Jantar",
  snack: "Snack",
};

export function WeeklyPlanScreen() {
  const { colors, spacing, typography } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const mealPlan = useAppStore((s) => s.mealPlan);
  const regeneratePlan = useAppStore((s) => s.regeneratePlan);

  if (!mealPlan) {
    return (
      <ScreenContainer>
        <Text style={[typography.body, { color: colors.textMuted }]}>Ainda não tens um plano gerado.</Text>
      </ScreenContainer>
    );
  }

  const days = Array.from(new Set(mealPlan.items.map((i) => i.dayIndex))).sort((a, b) => a - b);

  return (
    <ScreenContainer>
      <Text style={[typography.display, { color: colors.text }]}>Plano Semanal</Text>

      {days.map((dayIndex) => (
        <View key={dayIndex} style={{ gap: spacing.sm }}>
          <Text style={[typography.subtitle, { color: colors.text, marginTop: spacing.sm }]}>{DAY_LABELS[dayIndex] ?? `Dia ${dayIndex + 1}`}</Text>
          {mealPlan.items
            .filter((i) => i.dayIndex === dayIndex)
            .map((item) => {
              const recipe = getRecipe(item.recipeId);
              return (
                <Card key={`${dayIndex}-${item.mealType}`}>
                  <Pressable onPress={() => navigation.navigate("RecipeDetail", { recipeId: recipe.id })}>
                    <View style={{ flexDirection: "row", gap: spacing.md, alignItems: "center" }}>
                      <RecipeThumbnail imageUrl={recipe.imageUrl} imageEmoji={recipe.imageEmoji} size={56} />
                      <View style={{ flex: 1 }}>
                        <Tag label={MEAL_LABELS[item.mealType]} />
                        <Text style={[typography.bodyBold, { color: colors.text }]}>{recipe.name}</Text>
                        <Text style={[typography.caption, { color: colors.textMuted }]}>
                          {recipe.prepMinutes} min · {recipe.costEstimate.toFixed(2)}€
                        </Text>
                      </View>
                      <Pressable
                        onPress={() => navigation.navigate("SwapRecipe", { dayIndex, mealType: item.mealType })}
                        hitSlop={8}
                      >
                        <Text style={[typography.caption, { color: colors.primary }]}>Trocar</Text>
                      </Pressable>
                    </View>
                  </Pressable>
                </Card>
              );
            })}
        </View>
      ))}

      <Button label="Gerar novo plano" variant="secondary" onPress={regeneratePlan} />
    </ScreenContainer>
  );
}
