import { Product, ProductPrice } from "@/types/models";

export const PRODUCTS: Product[] = [
  { id: "prod_arroz_continente", ingredientId: "arroz", name: "Arroz Agulha", brand: "Continente", packageSize: "1kg" },
  { id: "prod_arroz_pingodoce", ingredientId: "arroz", name: "Arroz Agulha", brand: "Pingo Doce", packageSize: "1kg" },
  { id: "prod_arroz_lidl", ingredientId: "arroz", name: "Arroz Agulha", brand: "Combino (Lidl)", packageSize: "1kg" },
  { id: "prod_frango_continente", ingredientId: "frango_peito", name: "Peito de Frango", brand: "Continente", packageSize: "1kg" },
  { id: "prod_frango_pingodoce", ingredientId: "frango_peito", name: "Peito de Frango", brand: "Pingo Doce", packageSize: "1kg" },
  { id: "prod_frango_lidl", ingredientId: "frango_peito", name: "Peito de Frango", brand: "Lidl", packageSize: "1kg" },
  { id: "prod_ovos_continente", ingredientId: "ovos", name: "Ovos Classe M", brand: "Continente", packageSize: "dz." },
  { id: "prod_ovos_pingodoce", ingredientId: "ovos", name: "Ovos Classe M", brand: "Pingo Doce", packageSize: "dz." },
  { id: "prod_ovos_lidl", ingredientId: "ovos", name: "Ovos Classe M", brand: "Lidl", packageSize: "dz." },
  { id: "prod_leite_continente", ingredientId: "leite", name: "Leite Meio-Gordo", brand: "Continente", packageSize: "1L" },
  { id: "prod_leite_pingodoce", ingredientId: "leite", name: "Leite Meio-Gordo", brand: "Pingo Doce", packageSize: "1L" },
  { id: "prod_leite_lidl", ingredientId: "leite", name: "Leite Meio-Gordo", brand: "Milbona (Lidl)", packageSize: "1L" },
  { id: "prod_azeite_continente", ingredientId: "azeite", name: "Azeite Virgem Extra", brand: "Continente", packageSize: "750ml" },
  { id: "prod_azeite_pingodoce", ingredientId: "azeite", name: "Azeite Virgem Extra", brand: "Pingo Doce", packageSize: "750ml" },
  { id: "prod_azeite_lidl", ingredientId: "azeite", name: "Azeite Virgem Extra", brand: "Azeite Alentejo (Lidl)", packageSize: "750ml" },
];

export const PRODUCT_PRICES: ProductPrice[] = [
  { productId: "prod_arroz_continente", supermarketId: "continente", price: 1.29, pricePerUnit: "1,29€/kg", updatedAt: "2026-07-01" },
  { productId: "prod_arroz_pingodoce", supermarketId: "pingo_doce", price: 1.19, pricePerUnit: "1,19€/kg", updatedAt: "2026-07-01" },
  { productId: "prod_arroz_lidl", supermarketId: "lidl", price: 0.99, pricePerUnit: "0,99€/kg", updatedAt: "2026-07-01", promo: true },

  { productId: "prod_frango_continente", supermarketId: "continente", price: 6.99, pricePerUnit: "6,99€/kg", updatedAt: "2026-07-01" },
  { productId: "prod_frango_pingodoce", supermarketId: "pingo_doce", price: 6.49, pricePerUnit: "6,49€/kg", updatedAt: "2026-07-01" },
  { productId: "prod_frango_lidl", supermarketId: "lidl", price: 5.99, pricePerUnit: "5,99€/kg", updatedAt: "2026-07-01" },

  { productId: "prod_ovos_continente", supermarketId: "continente", price: 2.39, pricePerUnit: "0,20€/un", updatedAt: "2026-07-01" },
  { productId: "prod_ovos_pingodoce", supermarketId: "pingo_doce", price: 2.29, pricePerUnit: "0,19€/un", updatedAt: "2026-07-01" },
  { productId: "prod_ovos_lidl", supermarketId: "lidl", price: 1.99, pricePerUnit: "0,17€/un", updatedAt: "2026-07-01", promo: true },

  { productId: "prod_leite_continente", supermarketId: "continente", price: 0.85, pricePerUnit: "0,85€/L", updatedAt: "2026-07-01" },
  { productId: "prod_leite_pingodoce", supermarketId: "pingo_doce", price: 0.79, pricePerUnit: "0,79€/L", updatedAt: "2026-07-01" },
  { productId: "prod_leite_lidl", supermarketId: "lidl", price: 0.75, pricePerUnit: "0,75€/L", updatedAt: "2026-07-01" },

  { productId: "prod_azeite_continente", supermarketId: "continente", price: 5.49, pricePerUnit: "7,32€/L", updatedAt: "2026-07-01" },
  { productId: "prod_azeite_pingodoce", supermarketId: "pingo_doce", price: 5.29, pricePerUnit: "7,05€/L", updatedAt: "2026-07-01" },
  { productId: "prod_azeite_lidl", supermarketId: "lidl", price: 4.49, pricePerUnit: "5,99€/L", updatedAt: "2026-07-01", promo: true },
];

export function getProductsForIngredient(ingredientId: string) {
  return PRODUCTS.filter((p) => p.ingredientId === ingredientId);
}

export function getPricesForProduct(productId: string) {
  return PRODUCT_PRICES.filter((p) => p.productId === productId);
}
