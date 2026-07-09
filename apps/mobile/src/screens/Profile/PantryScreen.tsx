import React, { useMemo } from "react";
import { Text } from "react-native";
import { ScreenContainer } from "@/components/ScreenContainer";
import { Card } from "@/components/Card";
import { useAppStore } from "@/store/useAppStore";
import { useTheme } from "@/theme";
import { getIngredient } from "@/data/ingredients";

export function PantryScreen() {
  const { colors, typography } = useTheme();
  const shoppingList = useAppStore((s) => s.shoppingList);
  const ownedItems = useMemo(() => shoppingList.filter((i) => i.ownedAtHome), [shoppingList]);

  return (
    <ScreenContainer>
      <Text style={[typography.display, { color: colors.text }]}>Ingredientes em Casa</Text>
      <Text style={[typography.caption, { color: colors.textMuted }]}>
        Itens que marcaste como "já tenho em casa" na tua lista de compras atual.
      </Text>

      {ownedItems.length === 0 ? (
        <Text style={[typography.body, { color: colors.textMuted }]}>Sem ingredientes marcados de momento.</Text>
      ) : (
        ownedItems.map((item) => (
          <Card key={item.ingredientId}>
            <Text style={[typography.bodyBold, { color: colors.text }]}>{getIngredient(item.ingredientId).name}</Text>
            <Text style={[typography.caption, { color: colors.textMuted }]}>{item.quantity}{item.unit}</Text>
          </Card>
        ))
      )}
    </ScreenContainer>
  );
}
