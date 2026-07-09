import React, { useMemo } from "react";
import { Pressable, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { ScreenContainer } from "@/components/ScreenContainer";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { useAppStore } from "@/store/useAppStore";
import { useTheme } from "@/theme";
import { getIngredient } from "@/data/ingredients";
import { CATEGORY_LABELS } from "@/services/shoppingListGenerator";
import { compareTotalsBySupermarket } from "@/services/priceComparator";
import { MainTabParamList } from "@/navigation/types";

export function ShoppingListScreen() {
  const { colors, spacing, radius, typography } = useTheme();
  const navigation = useNavigation<BottomTabNavigationProp<MainTabParamList>>();
  const shoppingList = useAppStore((s) => s.shoppingList);
  const preferences = useAppStore((s) => s.preferences);
  const toggleOwnedAtHome = useAppStore((s) => s.toggleOwnedAtHome);
  const removeShoppingListItem = useAppStore((s) => s.removeShoppingListItem);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof shoppingList>();
    for (const item of shoppingList) {
      const list = map.get(item.category) ?? [];
      list.push(item);
      map.set(item.category, list);
    }
    return Array.from(map.entries());
  }, [shoppingList]);

  const estimatedTotal = useMemo(() => {
    const totals = compareTotalsBySupermarket(shoppingList, preferences.supermarkets);
    return totals[0]?.total ?? 0;
  }, [shoppingList, preferences.supermarkets]);

  return (
    <ScreenContainer>
      <Text style={[typography.display, { color: colors.text }]}>Lista de Compras</Text>

      <Card style={{ backgroundColor: colors.accentSoft, borderColor: colors.accentSoft }}>
        <Text style={[typography.caption, { color: colors.text }]}>Total estimado (mais barato)</Text>
        <Text style={[typography.title, { color: colors.text }]}>{estimatedTotal.toFixed(2)}€</Text>
      </Card>

      {grouped.map(([category, items]) => (
        <View key={category} style={{ gap: spacing.xs }}>
          <Text style={[typography.subtitle, { color: colors.text, marginTop: spacing.sm }]}>
            {CATEGORY_LABELS[category] ?? category}
          </Text>
          {items.map((item) => {
            const ingredient = getIngredient(item.ingredientId);
            return (
              <Card key={item.ingredientId}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
                  <Pressable
                    onPress={() => toggleOwnedAtHome(item.ingredientId)}
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: radius.sm,
                      borderWidth: 2,
                      borderColor: colors.primary,
                      backgroundColor: item.ownedAtHome ? colors.primary : "transparent",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {item.ownedAtHome && <Text style={{ color: "#FFF", fontSize: 14 }}>✓</Text>}
                  </Pressable>
                  <View style={{ flex: 1 }}>
                    <Text
                      style={[
                        typography.bodyBold,
                        { color: item.ownedAtHome ? colors.textMuted : colors.text, textDecorationLine: item.ownedAtHome ? "line-through" : "none" },
                      ]}
                    >
                      {ingredient.name}
                    </Text>
                    <Text style={[typography.caption, { color: colors.textMuted }]}>
                      {item.quantity}{item.unit}
                    </Text>
                  </View>
                  <Pressable onPress={() => removeShoppingListItem(item.ingredientId)} hitSlop={8}>
                    <Text style={{ color: colors.textMuted, fontSize: 18 }}>✕</Text>
                  </Pressable>
                </View>
              </Card>
            );
          })}
        </View>
      ))}

      <Button label="Comparar preços" onPress={() => navigation.navigate("Compare")} />
    </ScreenContainer>
  );
}
