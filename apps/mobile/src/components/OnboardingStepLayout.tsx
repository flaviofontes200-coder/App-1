import React, { PropsWithChildren } from "react";
import { Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ScreenContainer } from "./ScreenContainer";
import { ProgressBar } from "./ProgressBar";
import { Button } from "./Button";
import { useTheme } from "@/theme";
import { ONBOARDING_STEPS, RootStackParamList } from "@/navigation/types";

interface Props extends PropsWithChildren {
  stepKey: keyof RootStackParamList;
  title: string;
  subtitle?: string;
  onNext: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
}

export function OnboardingStepLayout({ stepKey, title, subtitle, onNext, nextLabel = "Seguinte", nextDisabled, children }: Props) {
  const { colors, spacing, typography } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const stepIndex = ONBOARDING_STEPS.indexOf(stepKey);
  const isLast = stepIndex === ONBOARDING_STEPS.length - 1;

  const handleNext = () => {
    onNext();
    if (isLast) {
      navigation.replace("GeneratingPlan");
    } else {
      navigation.navigate(ONBOARDING_STEPS[stepIndex + 1] as never);
    }
  };

  return (
    <ScreenContainer>
      <ProgressBar progress={(stepIndex + 1) / ONBOARDING_STEPS.length} />
      <Text style={[typography.title, { color: colors.text, marginTop: spacing.md }]}>{title}</Text>
      {subtitle ? <Text style={[typography.body, { color: colors.textMuted }]}>{subtitle}</Text> : null}
      <View style={{ flexGrow: 1 }} />
      {children}
      <Button label={nextLabel} onPress={handleNext} disabled={nextDisabled} />
    </ScreenContainer>
  );
}
