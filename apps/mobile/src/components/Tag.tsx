import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "@/theme";

export function Tag({ label, tone = "neutral" }: { label: string; tone?: "neutral" | "accent" | "success" | "danger" }) {
  const { colors, spacing, radius, typography } = useTheme();

  const backgroundColor =
    tone === "accent" ? colors.accentSoft : tone === "success" ? colors.primarySoft : tone === "danger" ? colors.danger + "22" : colors.surfaceAlt;
  const textColor = tone === "accent" ? colors.accent : tone === "success" ? colors.success : tone === "danger" ? colors.danger : colors.textMuted;

  return (
    <View style={[styles.base, { backgroundColor, borderRadius: radius.sm, paddingVertical: spacing.xs / 2, paddingHorizontal: spacing.sm }]}>
      <Text style={[typography.tiny, { color: textColor }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({ base: { alignSelf: "flex-start" } });
