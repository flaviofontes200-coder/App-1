import React, { useMemo } from "react";
import { Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ScreenContainer } from "@/components/ScreenContainer";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { useAppStore } from "@/store/useAppStore";
import { useTheme } from "@/theme";
import { compareTotalsBySupermarket } from "@/services/priceComparator";
import { RootStackParamList } from "@/navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "Savings">;

export function SavingsScreen({ navigation }: Props) {
  const { colors, spacing, radius, typography } = useTheme();
  const shoppingList = useAppStore((s) => s.shoppingList);
  const preferences = useAppStore((s) => s.preferences);
  const isPremium = useAppStore((s) => s.isPremium);
  const monthlySavings = useAppStore((s) => s.monthlySavings);

  const totals = useMemo(
    () => compareTotalsBySupermarket(shoppingList, preferences.supermarkets),
    [shoppingList, preferences.supermarkets]
  );

  const cheapest = totals[0];
  const priciest = totals[totals.length - 1];
  const weeklySavings = cheapest && priciest ? Math.max(0, priciest.total - cheapest.total) : 0;
  const maxTotal = priciest?.total || 1;

  const handleContinue = () => {
    if (isPremium) {
      navigation.canGoBack() ? navigation.goBack() : navigation.reset({ index: 0, routes: [{ name: "Main" }] });
    } else {
      navigation.navigate("Paywall", { source: "onboarding" });
    }
  };

  return (
    <ScreenContainer>
      <Text style={[typography.display, { color: colors.text }]}>A tua poupança</Text>

      <Card style={{ backgroundColor: colors.primarySoft, borderColor: colors.primarySoft, alignItems: "center" }}>
        <Text style={[typography.caption, { color: colors.primary }]}>Esta lista, no supermercado mais barato vs. mais caro</Text>
        <Text style={[typography.display, { color: colors.primary, fontSize: 40 }]}>Poupas {weeklySavings.toFixed(2)}€</Text>
      </Card>

      <Text style={[typography.subtitle, { color: colors.text, marginTop: spacing.md }]}>Total por supermercado</Text>
      {totals.map((t) => (
        <View key={t.supermarketId} style={{ gap: spacing.xs }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <Text style={[typography.body, { color: colors.text }]}>{t.name}</Text>
            <Text style={[typography.bodyBold, { color: colors.text }]}>{t.total.toFixed(2)}€</Text>
          </View>
          <View style={{ height: 10, backgroundColor: colors.surfaceAlt, borderRadius: radius.pill, overflow: "hidden" }}>
            <View style={{ width: `${(t.total / maxTotal) * 100}%`, height: "100%", backgroundColor: t.color, borderRadius: radius.pill }} />
          </View>
        </View>
      ))}

      <Card>
        <Text style={[typography.caption, { color: colors.textMuted }]}>Poupança acumulada este mês</Text>
        <Text style={[typography.title, { color: colors.text }]}>{monthlySavings.toFixed(2)}€</Text>
      </Card>

      <Button label={isPremium ? "Continuar" : "Ver como poupar mais"} onPress={handleContinue} />
    </ScreenContainer>
  );
}
