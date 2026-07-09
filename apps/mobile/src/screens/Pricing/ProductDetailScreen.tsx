import React from "react";
import { Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ScreenContainer } from "@/components/ScreenContainer";
import { Card } from "@/components/Card";
import { Tag } from "@/components/Tag";
import { useTheme } from "@/theme";
import { getIngredient } from "@/data/ingredients";
import { getProductsForIngredient, getPricesForProduct } from "@/data/prices";
import { getSupermarket } from "@/data/supermarkets";
import { RootStackParamList } from "@/navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "ProductDetail">;

export function ProductDetailScreen({ route }: Props) {
  const { ingredientId } = route.params;
  const { colors, spacing, typography } = useTheme();
  const ingredient = getIngredient(ingredientId);
  const products = getProductsForIngredient(ingredientId);

  const rows = products
    .flatMap((product) => getPricesForProduct(product.id).map((price) => ({ product, price })))
    .sort((a, b) => a.price.price - b.price.price);

  if (rows.length === 0) {
    return (
      <ScreenContainer>
        <Text style={[typography.title, { color: colors.text }]}>{ingredient.name}</Text>
        <Card>
          <Text style={[typography.body, { color: colors.textMuted }]}>
            Ainda não temos preços recolhidos para este produto. Estamos a atualizar a nossa base de preços regularmente.
          </Text>
        </Card>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <Text style={[typography.title, { color: colors.text }]}>{ingredient.name}</Text>
      <Text style={[typography.caption, { color: colors.textMuted }]}>Preços estimados, última atualização {rows[0].price.updatedAt}</Text>

      {rows.map(({ product, price }, index) => {
        const supermarket = getSupermarket(price.supermarketId)!;
        return (
          <Card key={`${product.id}-${price.supermarketId}`} style={index === 0 ? { borderColor: colors.success, borderWidth: 2 } : undefined}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <View>
                <Text style={[typography.bodyBold, { color: colors.text }]}>{supermarket.name}</Text>
                <Text style={[typography.caption, { color: colors.textMuted }]}>
                  {product.brand} · {product.packageSize} · {price.pricePerUnit}
                </Text>
              </View>
              <View style={{ alignItems: "flex-end", gap: spacing.xs }}>
                <Text style={[typography.title, { color: index === 0 ? colors.success : colors.text }]}>{price.price.toFixed(2)}€</Text>
                {price.promo && <Tag label="Promoção" tone="accent" />}
                {index === 0 && <Tag label="Mais barato" tone="success" />}
              </View>
            </View>
          </Card>
        );
      })}
    </ScreenContainer>
  );
}
