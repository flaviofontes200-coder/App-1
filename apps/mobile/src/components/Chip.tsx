import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { useTheme } from "@/theme";

interface Props {
  label: string;
  selected: boolean;
  onPress: () => void;
  icon?: string;
}

export function Chip({ label, selected, onPress, icon }: Props) {
  const { colors, spacing, radius, typography } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: selected ? colors.primary : colors.surfaceAlt,
          borderRadius: radius.pill,
          paddingVertical: spacing.sm,
          paddingHorizontal: spacing.md,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <Text style={[typography.bodyBold, { color: selected ? "#FFFFFF" : colors.text }]}>
        {icon ? `${icon}  ` : ""}
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({ base: { alignItems: "center", justifyContent: "center" } });
