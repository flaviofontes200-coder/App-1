import React from "react";
import { Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ScreenContainer } from "@/components/ScreenContainer";
import { Button } from "@/components/Button";
import { useTheme } from "@/theme";
import { RootStackParamList } from "@/navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "Welcome">;

export function WelcomeScreen({ navigation }: Props) {
  const { colors, spacing, typography } = useTheme();

  return (
    <ScreenContainer scroll={false} style={{ justifyContent: "space-between" }}>
      <View style={{ alignItems: "center", marginTop: spacing.xxl }}>
        <Text style={{ fontSize: 64 }}>🧺</Text>
        <Text style={[typography.display, { color: colors.primary, marginTop: spacing.md }]}>Cabaz</Text>
      </View>

      <View style={{ gap: spacing.sm }}>
        <Text style={[typography.title, { color: colors.text, textAlign: "center" }]}>
          Planeia as tuas refeições. Poupa no supermercado.
        </Text>
        <Text style={[typography.body, { color: colors.textMuted, textAlign: "center" }]}>
          Descobre onde a tua lista de compras fica mais barata — em menos de 1 minuto.
        </Text>
      </View>

      <View style={{ gap: spacing.sm }}>
        <Button label="Começar" onPress={() => navigation.navigate("OnboardingHousehold")} />
        <Text style={[typography.caption, { color: colors.textMuted, textAlign: "center" }]}>
          Gratuito para começar · sem cartão necessário
        </Text>
      </View>
    </ScreenContainer>
  );
}
