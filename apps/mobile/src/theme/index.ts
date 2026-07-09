import { useColorScheme } from "react-native";
import { lightColors, darkColors, ThemeColors } from "./colors";
import { spacing, radius } from "./spacing";
import { typography } from "./typography";

export function useTheme() {
  const scheme = useColorScheme();
  const colors: ThemeColors = scheme === "dark" ? darkColors : lightColors;
  return { colors, spacing, radius, typography, scheme: scheme ?? "light" };
}

export { spacing, radius, typography };
export type { ThemeColors };
