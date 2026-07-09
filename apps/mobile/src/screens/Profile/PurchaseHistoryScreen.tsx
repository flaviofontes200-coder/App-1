import React from "react";
import { Text, View } from "react-native";
import { ScreenContainer } from "@/components/ScreenContainer";
import { Card } from "@/components/Card";
import { useTheme } from "@/theme";

const MOCK_HISTORY = [
  { week: "1 - 7 jul 2026", spent: 47.8, saved: 8.2 },
  { week: "24 - 30 jun 2026", spent: 52.1, saved: 6.4 },
  { week: "17 - 23 jun 2026", spent: 44.3, saved: 9.9 },
];

export function PurchaseHistoryScreen() {
  const { colors, spacing, typography } = useTheme();

  return (
    <ScreenContainer>
      <Text style={[typography.display, { color: colors.text }]}>Histórico de Compras</Text>

      {MOCK_HISTORY.map((entry) => (
        <Card key={entry.week}>
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <Text style={[typography.bodyBold, { color: colors.text }]}>{entry.week}</Text>
            <Text style={[typography.bodyBold, { color: colors.text }]}>{entry.spent.toFixed(2)}€</Text>
          </View>
          <Text style={[typography.caption, { color: colors.success, marginTop: spacing.xs }]}>Poupaste {entry.saved.toFixed(2)}€</Text>
        </Card>
      ))}
    </ScreenContainer>
  );
}
