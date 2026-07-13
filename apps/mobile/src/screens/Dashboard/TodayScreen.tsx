import React from "react";
import { Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ScreenContainer } from "@/components/ScreenContainer";
import { Card } from "@/components/Card";
import { Tag } from "@/components/Tag";
import { RecipeThumbnail } from "@/components/RecipeThumbnail";
import { useAppStore } from "@/store/useAppStore";
import { useTheme } from "@/theme";
import { getRecipe } from "@/data/recipes";
import { RootStackParamList } from "@/navigation/types";

export function TodayScreen() {
  const { colors, spacing, typography } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const mealPlan = useAppStore((s) => s.mealPlan);
  const shoppingList = useAppStore((s) => s.shoppingList);
  const monthlySavings = useAppStore((s) => s.monthlySavings);

  const todayIndex = (new Date().getDay() + 6) % 7; // 0 = Monday
  const matchesToday = mealPlan?.items.filter((i) => i.dayIndex === todayIndex) ?? [];
  const todaysItems = matchesToday.length > 0 ? matchesToday : mealPlan?.items.filter((i) => i.dayIndex === 0) ?? [];
  const pendingItems = shoppingList.filter((i) => !i.ownedAtHome).length;

  return (
    <ScreenContainer>
      <View>
        <Text style={[typography.body, { color: colors.textMuted }]}>Olá 👋</Text>
        <Text style={[typography.display, { color: colors.text }]}>Hoje</Text>
      </View>

      <Text style={[typography.subtitle, { color: colors.text }]}>As tuas refeições de hoje</Text>
      {todaysItems.length === 0 ? (
        <Card>
          <Text style={[typography.body, { color: colors.textMuted }]}>Sem refeições planeadas para hoje.</Text>
        </Card>
      ) : (
        todaysItems.map((item) => {
          const recipe = getRecipe(item.recipeId);
          return (
            <Card key={`${item.mealType}-${recipe.id}`} onPress={() => navigation.navigate("RecipeDetail", { recipeId: recipe.id })}>
              <View style={{ flexDirection: "row", gap: spacing.md, alignItems: "center" }}>
                <RecipeThumbnail imageUrl={recipe.imageUrl} imageEmoji={recipe.imageEmoji} size={64} />
                <View style={{ flex: 1, gap: spacing.xs }}>
                  <Tag label={item.mealType === "almoco" ? "Almoço" : item.mealType === "jantar" ? "Jantar" : item.mealType === "pequeno_almoco" ? "Pequeno-almoço" : "Snack"} tone="accent" />
                  <Text style={[typography.subtitle, { color: colors.text }]}>{recipe.name}</Text>
                  <Text style={[typography.caption, { color: colors.textMuted }]}>{recipe.prepMinutes} min · {recipe.costEstimate.toFixed(2)}€/dose</Text>
                </View>
              </View>
            </Card>
          );
        })
      )}

      <Card onPress={() => navigation.navigate("Main")}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <View>
            <Text style={[typography.subtitle, { color: colors.text }]}>Lista de compras</Text>
            <Text style={[typography.caption, { color: colors.textMuted }]}>{pendingItems} itens por comprar</Text>
          </View>
          <Text style={{ fontSize: 24 }}>🛒</Text>
        </View>
      </Card>

      <Card onPress={() => navigation.navigate("Savings")} style={{ backgroundColor: colors.primarySoft, borderColor: colors.primarySoft }}>
        <Text style={[typography.caption, { color: colors.primary }]}>Poupança este mês</Text>
        <Text style={[typography.display, { color: colors.primary }]}>{monthlySavings.toFixed(2)}€</Text>
      </Card>
    </ScreenContainer>
  );
}
