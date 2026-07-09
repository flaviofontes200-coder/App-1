import React, { PropsWithChildren } from "react";
import { Pressable, StyleSheet, View, ViewStyle } from "react-native";
import { useTheme } from "@/theme";

interface Props extends PropsWithChildren {
  onPress?: () => void;
  style?: ViewStyle;
}

export function Card({ children, onPress, style }: Props) {
  const { colors, spacing, radius } = useTheme();
  const content = (
    <View
      style={[
        styles.base,
        { backgroundColor: colors.surface, borderRadius: radius.lg, borderColor: colors.border, padding: spacing.md },
        style,
      ]}
    >
      {children}
    </View>
  );

  if (!onPress) return content;
  return (
    <Pressable onPress={onPress} style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}>
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({ base: { borderWidth: StyleSheet.hairlineWidth } });
