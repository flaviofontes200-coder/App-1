import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { useTheme } from "@/theme";

interface Props {
  imageUrl?: string;
  imageEmoji: string;
  size?: number;
}

export function RecipeThumbnail({ imageUrl, imageEmoji, size = 56 }: Props) {
  const { colors, radius } = useTheme();

  if (imageUrl) {
    return (
      <Image
        source={{ uri: imageUrl }}
        style={[styles.image, { width: size, height: size, borderRadius: radius.md, backgroundColor: colors.surfaceAlt }]}
        resizeMode="cover"
      />
    );
  }

  return (
    <View style={[styles.fallback, { width: size, height: size, borderRadius: radius.md, backgroundColor: colors.surfaceAlt }]}>
      <Text style={{ fontSize: size * 0.55 }}>{imageEmoji}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {},
  fallback: { alignItems: "center", justifyContent: "center" },
});
