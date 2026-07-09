import { TextStyle } from "react-native";

export const typography: Record<string, TextStyle> = {
  display: { fontSize: 32, fontWeight: "800", lineHeight: 38 },
  title: { fontSize: 22, fontWeight: "700", lineHeight: 28 },
  subtitle: { fontSize: 17, fontWeight: "600", lineHeight: 22 },
  body: { fontSize: 15, fontWeight: "400", lineHeight: 21 },
  bodyBold: { fontSize: 15, fontWeight: "700", lineHeight: 21 },
  caption: { fontSize: 13, fontWeight: "500", lineHeight: 17 },
  tiny: { fontSize: 11, fontWeight: "600", lineHeight: 14 },
};
