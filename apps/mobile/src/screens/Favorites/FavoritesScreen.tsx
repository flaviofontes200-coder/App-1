import React from "react";
import { Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ScreenContainer } from "@/components/ScreenContainer";
import { Card } from "@/components/Card";
import { RecipeThumbnail } from "@/components/RecipeThumbnail";
import { useAppStore } from "@/store/useAppStore";
import { useTheme } from "@/theme";
import { getRecipe } from "@/data/recipes";
import { RootStackParamList } from "@/navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "Favorites">;

export function FavoritesScreen({ navigation }: Props) {
  const { colors, spacing, typography } = useTheme();
  const favoriteRecipeIds = useAppStore((s) => s.favoriteRecipeIds);

  return (
    <ScreenContainer>
      <Text style={[typography.display, { color: colors.text }]}>Favoritos</Text>

      {favoriteRecipeIds.length === 0 ? (
        <Text style={[typography.body, { color: colors.textMuted }]}>
          Ainda não guardaste nenhuma receita. Toca na estrela numa receita para a guardar aqui.
        </Text>
      ) : (
        favoriteRecipeIds.map((id) => {
          const recipe = getRecipe(id);
          return (
            <Card key={id} onPress={() => navigation.navigate("RecipeDetail", { recipeId: id })}>
              <View style={{ flexDirection: "row", gap: spacing.md, alignItems: "center" }}>
                <RecipeThumbnail imageUrl={recipe.imageUrl} imageEmoji={recipe.imageEmoji} size={56} />
                <Text style={[typography.bodyBold, { color: colors.text }]}>{recipe.name}</Text>
              </View>
            </Card>
          );
        })
      )}
    </ScreenContainer>
  );
}
