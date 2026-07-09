import React, { useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ScreenContainer } from "@/components/ScreenContainer";
import { Card } from "@/components/Card";
import { Tag } from "@/components/Tag";
import { Chip } from "@/components/Chip";
import { useAppStore } from "@/store/useAppStore";
import { useTheme } from "@/theme";
import { compareTotalsBySupermarket, cheapestSplitAcrossStores } from "@/services/priceComparator";
import { getIngredient } from "@/data/ingredients";
import { RootStackParamList } from "@/navigation/types";

export function PriceComparisonScreen() {
  const { colors, spacing, typography } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const shoppingList = useAppStore((s) => s.shoppingList);
  const preferences = useAppStore((s) => s.preferences);
  const isPremium = useAppStore((s) => s.isPremium);
  const [view, setView] = useState<"lojas" | "produtos">("lojas");

  const totals = useMemo(
    () => compareTotalsBySupermarket(shoppingList, preferences.supermarkets),
    [shoppingList, preferences.supermarkets]
  );
  const split = useMemo(
    () => cheapestSplitAcrossStores(shoppingList, preferences.supermarkets),
    [shoppingList, preferences.supermarkets]
  );

  const cheapestSingle = totals[0];
  const splitSavings = cheapestSingle ? Math.max(0, cheapestSingle.total - split.total) : 0;
  const itemsToBuy = shoppingList.filter((i) => !i.ownedAtHome);

  return (
    <ScreenContainer>
      <Text style={[typography.display, { color: colors.text }]}>Comparar Preços</Text>

      <View style={{ flexDirection: "row", gap: spacing.sm }}>
        <Chip label="Por loja" selected={view === "lojas"} onPress={() => setView("lojas")} />
        <Chip label="Por produto" selected={view === "produtos"} onPress={() => setView("produtos")} />
      </View>

      {view === "lojas" ? (
        <>
          {totals.map((t, index) => (
            <Card key={t.supermarketId} style={index === 0 ? { borderColor: colors.success, borderWidth: 2 } : undefined}>
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View>
                  <Text style={[typography.subtitle, { color: colors.text }]}>{t.name}</Text>
                  <Text style={[typography.caption, { color: colors.textMuted }]}>
                    {t.itemsPriced} produtos com preço{t.itemsMissing > 0 ? ` · ${t.itemsMissing} sem preço disponível` : ""}
                  </Text>
                </View>
                <View style={{ alignItems: "flex-end" }}>
                  <Text style={[typography.title, { color: index === 0 ? colors.success : colors.text }]}>{t.total.toFixed(2)}€</Text>
                  {index === 0 && <Tag label="Mais barato" tone="success" />}
                </View>
              </View>
            </Card>
          ))}

          {isPremium ? (
            <Card style={{ backgroundColor: colors.primarySoft, borderColor: colors.primarySoft }}>
              <Text style={[typography.subtitle, { color: colors.primary }]}>Melhor combinação (dividir por lojas)</Text>
              <Text style={[typography.title, { color: colors.primary }]}>{split.total.toFixed(2)}€</Text>
              <Text style={[typography.caption, { color: colors.primary }]}>
                {splitSavings > 0 ? `Poupas mais ${splitSavings.toFixed(2)}€ vs. comprar tudo num só supermercado` : "Já estás na melhor opção"}
              </Text>
            </Card>
          ) : (
            <Pressable onPress={() => navigation.navigate("Paywall", { source: "compare_split" })}>
              <Card style={{ borderStyle: "dashed" }}>
                <Text style={[typography.subtitle, { color: colors.text }]}>🔒 Ver a melhor combinação entre lojas</Text>
                <Text style={[typography.caption, { color: colors.textMuted }]}>Funcionalidade Premium — desbloqueia com a subscrição</Text>
              </Card>
            </Pressable>
          )}
        </>
      ) : (
        itemsToBuy.map((item) => (
          <Card key={item.ingredientId} onPress={() => navigation.navigate("ProductDetail", { ingredientId: item.ingredientId })}>
            <Text style={[typography.bodyBold, { color: colors.text }]}>{getIngredient(item.ingredientId).name}</Text>
            <Text style={[typography.caption, { color: colors.textMuted }]}>Ver preços por supermercado →</Text>
          </Card>
        ))
      )}
    </ScreenContainer>
  );
}
