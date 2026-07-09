import React from "react";
import { StyleSheet, View } from "react-native";
import { useTheme } from "@/theme";

export function ProgressBar({ progress }: { progress: number }) {
  const { colors, radius } = useTheme();
  const clamped = Math.max(0, Math.min(1, progress));

  return (
    <View style={[styles.track, { backgroundColor: colors.surfaceAlt, borderRadius: radius.pill }]}>
      <View style={[styles.fill, { width: `${clamped * 100}%`, backgroundColor: colors.primary, borderRadius: radius.pill }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: 6, width: "100%", overflow: "hidden" },
  fill: { height: "100%" },
});
