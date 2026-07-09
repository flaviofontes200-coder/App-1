import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ScreenContainer } from "@/components/ScreenContainer";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { Tag } from "@/components/Tag";
import { useAppStore } from "@/store/useAppStore";
import { useTheme } from "@/theme";
import { RootStackParamList } from "@/navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "Paywall">;

const BENEFITS = [
  "Planos semanais ilimitados",
  "Comparação completa entre todos os supermercados",
  "Substituições inteligentes e receitas com o que tens em casa",
  "Histórico completo de poupança",
  "Alertas de promoções nos teus produtos habituais",
];

export function PaywallScreen({ route, navigation }: Props) {
  const { source } = route.params;
  const { colors, spacing, radius, typography } = useTheme();
  const setPremium = useAppStore((s) => s.setPremium);
  const [plan, setPlan] = useState<"monthly" | "annual">("annual");

  const finish = () => {
    if (source === "onboarding" || !navigation.canGoBack()) {
      navigation.reset({ index: 0, routes: [{ name: "Main" }] });
    } else {
      navigation.goBack();
    }
  };

  return (
    <ScreenContainer>
      <Text style={[typography.display, { color: colors.text }]}>Poupa mais com o Premium</Text>
      <Text style={[typography.body, { color: colors.textMuted }]}>
        Em média, os utilizadores Premium poupam 35€/mês no supermercado.
      </Text>

      <Card>
        {BENEFITS.map((b) => (
          <Text key={b} style={[typography.body, { color: colors.text, marginBottom: spacing.xs }]}>
            ✓ {b}
          </Text>
        ))}
      </Card>

      <View style={{ flexDirection: "row", gap: spacing.sm }}>
        <Pressable style={{ flex: 1 }} onPress={() => setPlan("monthly")}>
          <Card style={plan === "monthly" ? { borderColor: colors.primary, borderWidth: 2 } : undefined}>
            <Text style={[typography.subtitle, { color: colors.text }]}>Mensal</Text>
            <Text style={[typography.title, { color: colors.text }]}>6,99€</Text>
            <Text style={[typography.caption, { color: colors.textMuted }]}>por mês</Text>
          </Card>
        </Pressable>
        <Pressable style={{ flex: 1 }} onPress={() => setPlan("annual")}>
          <Card style={plan === "annual" ? { borderColor: colors.primary, borderWidth: 2 } : undefined}>
            <Tag label="Poupa 52%" tone="accent" />
            <Text style={[typography.subtitle, { color: colors.text }]}>Anual</Text>
            <Text style={[typography.title, { color: colors.text }]}>3,33€</Text>
            <Text style={[typography.caption, { color: colors.textMuted }]}>por mês, 39,99€/ano</Text>
          </Card>
        </Pressable>
      </View>

      <View style={{ flexGrow: 1 }} />

      <Button
        label={plan === "annual" ? "Começar — 39,99€/ano" : "Começar — 6,99€/mês"}
        onPress={() => {
          setPremium(true);
          finish();
        }}
      />
      <Pressable onPress={finish} style={{ paddingVertical: spacing.sm, alignItems: "center" }}>
        <Text style={[typography.caption, { color: colors.textMuted }]}>Continuar grátis</Text>
      </Pressable>
    </ScreenContainer>
  );
}
