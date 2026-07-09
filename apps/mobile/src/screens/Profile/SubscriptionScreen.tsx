import React from "react";
import { Alert, Text } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ScreenContainer } from "@/components/ScreenContainer";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { useAppStore } from "@/store/useAppStore";
import { useTheme } from "@/theme";
import { RootStackParamList } from "@/navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "Subscription">;

export function SubscriptionScreen({ navigation }: Props) {
  const { colors, typography } = useTheme();
  const isPremium = useAppStore((s) => s.isPremium);
  const setPremium = useAppStore((s) => s.setPremium);

  return (
    <ScreenContainer>
      <Text style={[typography.display, { color: colors.text }]}>Subscrição</Text>

      <Card>
        <Text style={[typography.subtitle, { color: colors.text }]}>Plano atual</Text>
        <Text style={[typography.title, { color: colors.primary }]}>{isPremium ? "Premium Mensal" : "Gratuito"}</Text>
        {isPremium && <Text style={[typography.caption, { color: colors.textMuted }]}>Renova a 9 de agosto de 2026</Text>}
      </Card>

      {isPremium ? (
        <Button
          label="Cancelar subscrição"
          variant="ghost"
          onPress={() =>
            Alert.alert("Cancelar subscrição", "Tens a certeza? Perdes o acesso premium no final do período atual.", [
              { text: "Voltar", style: "cancel" },
              { text: "Cancelar subscrição", style: "destructive", onPress: () => setPremium(false) },
            ])
          }
        />
      ) : (
        <Button label="Ver planos Premium" onPress={() => navigation.navigate("Paywall", { source: "subscription" })} />
      )}
    </ScreenContainer>
  );
}
