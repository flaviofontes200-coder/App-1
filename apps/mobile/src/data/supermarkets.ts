import { Supermarket } from "@/types/models";

export const SUPERMARKETS: Supermarket[] = [
  { id: "continente", name: "Continente", color: "#E30613" },
  { id: "pingo_doce", name: "Pingo Doce", color: "#00843D" },
  { id: "lidl", name: "Lidl", color: "#0050AA" },
  { id: "auchan", name: "Auchan", color: "#E2001A" },
  { id: "mercadona", name: "Mercadona", color: "#00A650" },
  { id: "intermarche", name: "Intermarché", color: "#E2231A" },
  { id: "aldi", name: "Aldi", color: "#00549F" },
  { id: "minipreco", name: "Minipreço", color: "#F5A623" },
];

export function getSupermarket(id: string) {
  return SUPERMARKETS.find((s) => s.id === id);
}
