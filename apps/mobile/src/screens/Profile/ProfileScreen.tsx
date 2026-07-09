import React from "react";
import { Pressable, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ScreenContainer } from "@/components/ScreenContainer";
import { Card } from "@/components/Card";
import { Tag } from "@/components/Tag";
import { useAppStore } from "@/store/useAppStore";
import { useTheme } from "@/theme";
import { RootStackParamList } from "@/navigation/types";

const GOAL_LABELS: Record<string, string> = {
  poupar_dinheiro: "Poupar dinheiro",
  comer_saudavel: "Comer mais saudável",
  ganhar_massa_muscular: "Ganhar massa muscular",
  perder_peso: "Perder peso",
  poupar_tempo: "Poupar tempo",
  comer_familia: "Comer melhor em família",
  reduzir_desperdicio: "Reduzir desperdício",
};

function ProfileRow({ label, icon, onPress }: { label: string; icon: string; onPress: () => void }) {
  const { colors, spacing, typography } = useTheme();
  return (
    <Pressable onPress={onPress}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.md, paddingVertical: spacing.sm }}>
        <Text style={{ fontSize: 20 }}>{icon}</Text>
        <Text style={[typography.body, { color: colors.text, flex: 1 }]}>{label}</Text>
        <Text style={{ color: colors.textMuted }}>›</Text>
      </View>
    </Pressable>
  );
}

export function ProfileScreen() {
  const { colors, spacing, typography } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const preferences = useAppStore((s) => s.preferences);
  const isPremium = useAppStore((s) => s.isPremium);

  return (
    <ScreenContainer>
      <Text style={[typography.display, { color: colors.text }]}>Perfil</Text>

      <Card>
        <Text style={[typography.subtitle, { color: colors.text }]}>O teu perfil alimentar</Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, marginTop: spacing.sm }}>
          <Tag label={GOAL_LABELS[preferences.goal]} tone="accent" />
          <Tag label={`${preferences.householdSize} pessoa(s)`} />
          <Tag label={`~${preferences.weeklyBudget}€/semana`} />
          <Tag label={`${preferences.supermarkets.length} supermercados`} />
        </View>
      </Card>

      {!isPremium && (
        <Pressable onPress={() => navigation.navigate("Paywall", { source: "profile" })}>
          <Card style={{ backgroundColor: colors.primary, borderColor: colors.primary }}>
            <Text style={[typography.subtitle, { color: "#FFFFFF" }]}>✨ Torna-te Premium</Text>
            <Text style={[typography.caption, { color: "#FFFFFF" }]}>Planos ilimitados, comparação completa e mais</Text>
          </Card>
        </Pressable>
      )}

      <Card>
        <ProfileRow label="Favoritos" icon="⭐" onPress={() => navigation.navigate("Favorites")} />
        <ProfileRow label="Ingredientes em casa" icon="🧺" onPress={() => navigation.navigate("Pantry")} />
        <ProfileRow label="Histórico de compras" icon="🧾" onPress={() => navigation.navigate("PurchaseHistory")} />
        <ProfileRow label="Subscrição" icon="💳" onPress={() => navigation.navigate("Subscription")} />
        <ProfileRow label="Definições" icon="⚙️" onPress={() => navigation.navigate("Settings")} />
      </Card>
    </ScreenContainer>
  );
}
