import React, { useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ScreenContainer } from "@/components/ScreenContainer";
import { useAppStore } from "@/store/useAppStore";
import { useTheme } from "@/theme";
import { RootStackParamList } from "@/navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "GeneratingPlan">;

const STEPS = [
  "A analisar as tuas preferências...",
  "A escolher as melhores receitas...",
  "A comparar preços em 3 supermercados...",
  "A montar o teu plano semanal...",
];

export function GeneratingPlanScreen({ navigation }: Props) {
  const { colors, spacing, typography } = useTheme();
  const completeOnboardingAndGeneratePlan = useAppStore((s) => s.completeOnboardingAndGeneratePlan);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setStepIndex((i) => Math.min(i + 1, STEPS.length - 1)), 700);
    const timeout = setTimeout(() => {
      completeOnboardingAndGeneratePlan();
      navigation.replace("Savings");
    }, 2800);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <ScreenContainer scroll={false} style={{ alignItems: "center", justifyContent: "center" }}>
      <ActivityIndicator size="large" color={colors.primary} />
      <View style={{ marginTop: spacing.lg }}>
        <Text style={[typography.subtitle, { color: colors.text, textAlign: "center" }]}>{STEPS[stepIndex]}</Text>
      </View>
    </ScreenContainer>
  );
}
