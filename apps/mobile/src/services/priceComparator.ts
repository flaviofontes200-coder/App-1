import { getSupermarket } from "@/data/supermarkets";
import { getProductsForIngredient, getPricesForProduct } from "@/data/prices";
import { ShoppingListItem, SupermarketId } from "@/types/models";

export interface SupermarketTotal {
  supermarketId: SupermarketId;
  name: string;
  color: string;
  total: number;
  itemsPriced: number;
  itemsMissing: number;
}

export interface CheapestSplit {
  total: number;
  perIngredient: Array<{ ingredientId: string; supermarketId: SupermarketId; price: number }>;
}

function cheapestPriceForIngredientInStore(ingredientId: string, supermarketId: SupermarketId) {
  const products = getProductsForIngredient(ingredientId);
  let best: number | null = null;
  for (const product of products) {
    const prices = getPricesForProduct(product.id).filter((p) => p.supermarketId === supermarketId);
    for (const p of prices) {
      if (best === null || p.price < best) best = p.price;
    }
  }
  return best;
}

export function compareTotalsBySupermarket(list: ShoppingListItem[], supermarketIds: SupermarketId[]): SupermarketTotal[] {
  const toBuy = list.filter((i) => !i.ownedAtHome);

  return supermarketIds
    .map((supermarketId) => {
      const s = getSupermarket(supermarketId)!;
      let total = 0;
      let itemsPriced = 0;
      let itemsMissing = 0;

      for (const item of toBuy) {
        const price = cheapestPriceForIngredientInStore(item.ingredientId, supermarketId);
        if (price === null) {
          itemsMissing += 1;
        } else {
          total += price;
          itemsPriced += 1;
        }
      }

      return { supermarketId, name: s.name, color: s.color, total: Math.round(total * 100) / 100, itemsPriced, itemsMissing };
    })
    .sort((a, b) => a.total - b.total);
}

export function cheapestSplitAcrossStores(list: ShoppingListItem[], supermarketIds: SupermarketId[]): CheapestSplit {
  const toBuy = list.filter((i) => !i.ownedAtHome);
  const perIngredient: CheapestSplit["perIngredient"] = [];
  let total = 0;

  for (const item of toBuy) {
    let bestStore: SupermarketId | null = null;
    let bestPrice = Infinity;
    for (const supermarketId of supermarketIds) {
      const price = cheapestPriceForIngredientInStore(item.ingredientId, supermarketId);
      if (price !== null && price < bestPrice) {
        bestPrice = price;
        bestStore = supermarketId;
      }
    }
    if (bestStore) {
      perIngredient.push({ ingredientId: item.ingredientId, supermarketId: bestStore, price: bestPrice });
      total += bestPrice;
    }
  }

  return { total: Math.round(total * 100) / 100, perIngredient };
}
