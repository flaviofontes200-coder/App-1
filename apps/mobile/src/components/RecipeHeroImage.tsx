import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { useTheme } from "@/theme";

interface Props {
  imageUrl?: string;
  imageEmoji: string;
}

export function RecipeHeroImage({ imageUrl, imageEmoji }: Props) {
  const { colors, radius } = useTheme();

  if (imageUrl) {
    return (
      <Image
        source={{ uri: imageUrl }}
        style={[styles.hero, { borderRadius: radius.lg, backgroundColor: colors.surfaceAlt }]}
        resizeMode="cover"
      />
    );
  }

  return (
    <View style={[styles.hero, styles.fallback, { borderRadius: radius.lg, backgroundColor: colors.surfaceAlt }]}>
      <Text style={{ fontSize: 96 }}>{imageEmoji}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { width: "100%", height: 220 },
  fallback: { alignItems: "center", justifyContent: "center" },
});
