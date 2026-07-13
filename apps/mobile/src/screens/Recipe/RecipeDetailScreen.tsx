import React from "react";
import { Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ScreenContainer } from "@/components/ScreenContainer";
import { Card } from "@/components/Card";
import { Tag } from "@/components/Tag";
import { Button } from "@/components/Button";
import { RecipeHeroImage } from "@/components/RecipeHeroImage";
import { useAppStore } from "@/store/useAppStore";
import { useTheme } from "@/theme";
import { getRecipe } from "@/data/recipes";
import { getIngredient } from "@/data/ingredients";
import { RootStackParamList } from "@/navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "RecipeDetail">;

const ALLERGEN_LABELS: Record<string, string> = {
  lactose: "Lactose",
  gluten: "Glúten",
  frutos_secos: "Frutos secos",
  marisco: "Marisco",
  ovo: "Ovo",
  soja: "Soja",
  peixe: "Peixe",
  outras: "Outras",
};

export function RecipeDetailScreen({ route }: Props) {
  const { recipeId } = route.params;
  const recipe = getRecipe(recipeId);
  const { colors, spacing, typography } = useTheme();
  const favoriteRecipeIds = useAppStore((s) => s.favoriteRecipeIds);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const setFeedback = useAppStore((s) => s.setFeedback);
  const isFavorite = favoriteRecipeIds.includes(recipe.id);

  return (
    <ScreenContainer>
      <RecipeHeroImage imageUrl={recipe.imageUrl} imageEmoji={recipe.imageEmoji} />
      <Text style={[typography.display, { color: colors.text }]}>{recipe.name}</Text>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.sm }}>
        <Tag label={`⏱ ${recipe.prepMinutes} min`} />
        <Tag label={`Dificuldade: ${recipe.difficulty}`} />
        <Tag label={`${recipe.costEstimate.toFixed(2)}€/dose`} tone="accent" />
        <Tag label={`${recipe.calories} kcal`} />
        <Tag label={`${recipe.proteinG}g proteína`} tone="success" />
      </View>

      <View style={{ flexDirection: "row", gap: spacing.sm }}>
        <Button label={isFavorite ? "★ Guardado" : "☆ Guardar"} variant="secondary" onPress={() => toggleFavorite(recipe.id)} />
        <Button label="Não gostei" variant="ghost" onPress={() => setFeedback(recipe.id, "disliked")} />
      </View>

      <Card>
        <Text style={[typography.subtitle, { color: colors.text }]}>Ingredientes ({recipe.servings} doses)</Text>
        {recipe.ingredients.map((ing) => (
          <Text key={ing.ingredientId} style={[typography.body, { color: colors.textMuted }]}>
            • {ing.quantity}{ing.unit} {getIngredient(ing.ingredientId).name}
          </Text>
        ))}
      </Card>

      <Card>
        <Text style={[typography.subtitle, { color: colors.text }]}>Modo de preparação</Text>
        {recipe.steps.map((step, index) => (
          <Text key={index} style={[typography.body, { color: colors.textMuted, marginTop: spacing.xs }]}>
            {index + 1}. {step}
          </Text>
        ))}
      </Card>

      {recipe.equipment.length > 0 && (
        <Card>
          <Text style={[typography.subtitle, { color: colors.text }]}>Equipamento necessário</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, marginTop: spacing.xs }}>
            {recipe.equipment.map((eq) => (
              <Tag key={eq} label={eq} />
            ))}
          </View>
        </Card>
      )}

      {recipe.allergens.length > 0 && (
        <Card>
          <Text style={[typography.subtitle, { color: colors.danger }]}>Contém alergénios</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, marginTop: spacing.xs }}>
            {recipe.allergens.map((a) => (
              <Tag key={a} label={ALLERGEN_LABELS[a]} tone="danger" />
            ))}
          </View>
        </Card>
      )}

      {recipe.substitutions && recipe.substitutions.length > 0 && (
        <Card>
          <Text style={[typography.subtitle, { color: colors.text }]}>Substituições possíveis</Text>
          {recipe.substitutions.map((sub, index) => (
            <Text key={index} style={[typography.body, { color: colors.textMuted }]}>
              • {getIngredient(sub.originalIngredientId).name} → {sub.substituteName} ({sub.reason})
            </Text>
          ))}
        </Card>
      )}
    </ScreenContainer>
  );
}
