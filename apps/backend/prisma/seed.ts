import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, Difficulty, MealType, PriceSource } from "@prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CONTENT_DIR = path.join(__dirname, "..", "..", "..", "content");

interface ContentIngredient {
  id: string;
  name: string;
  category: string;
  defaultUnit: string;
}

interface ContentRecipe {
  id: string;
  name: string;
  mealType: "pequeno_almoco" | "almoco" | "jantar" | "snack";
  prepMinutes: number;
  difficulty: "facil" | "medio" | "dificil";
  servings: number;
  costEstimate: number;
  calories: number;
  proteinG: number;
  carbsG?: number;
  fatG?: number;
  imageUrl?: string;
  dietTags: string[];
  allergens: string[];
  equipment: string[];
  ingredients: Array<{ ingredientId: string; quantity: number; unit: string }>;
  steps: string[];
  labels: string[];
  substitutions?: Array<{ originalIngredientId: string; substituteName: string; reason: string }>;
}

const MEAL_TYPE_MAP: Record<ContentRecipe["mealType"], MealType> = {
  pequeno_almoco: MealType.PEQUENO_ALMOCO,
  almoco: MealType.ALMOCO,
  jantar: MealType.JANTAR,
  snack: MealType.SNACK,
};

const DIFFICULTY_MAP: Record<ContentRecipe["difficulty"], Difficulty> = {
  facil: Difficulty.FACIL,
  medio: Difficulty.MEDIO,
  dificil: Difficulty.DIFICIL,
};

const DIET_TYPE_NAME_BY_SLUG: Record<string, string> = {
  tradicional: "Tradicional",
  saudavel: "Saudável",
  proteica: "Proteica",
  vegetariana: "Vegetariana",
  vegan: "Vegan",
  low_carb: "Low carb",
  mediterranica: "Mediterrânica",
  economica: "Económica",
  sem_gluten: "Sem glúten",
  sem_lactose: "Sem lactose",
  rapida_simples: "Rápida e simples",
};

const ALLERGY_NAME_BY_SLUG: Record<string, string> = {
  lactose: "Lactose",
  gluten: "Glúten",
  frutos_secos: "Frutos secos",
  marisco: "Marisco",
  ovo: "Ovo",
  soja: "Soja",
  peixe: "Peixe",
  outras: "Outras",
};

const EQUIPMENT_NAME_BY_SLUG: Record<string, string> = {
  fogao: "Fogão",
  forno: "Forno",
  microondas: "Micro-ondas",
  airfryer: "Airfryer",
  bimby: "Bimby/robot de cozinha",
  liquidificadora: "Liquidificadora",
  grelhador: "Grelhador",
  torradeira: "Torradeira",
  panela_pressao: "Panela de pressão",
};

async function main() {
  const allergies = await Promise.all(
    Object.values(ALLERGY_NAME_BY_SLUG).map((name) => prisma.allergy.upsert({ where: { name }, update: {}, create: { name } }))
  );
  const dietTypes = await Promise.all(
    Object.values(DIET_TYPE_NAME_BY_SLUG).map((name) => prisma.dietType.upsert({ where: { name }, update: {}, create: { name } }))
  );
  const equipmentList = await Promise.all(
    Object.values(EQUIPMENT_NAME_BY_SLUG).map((name) => prisma.equipment.upsert({ where: { name }, update: {}, create: { name } }))
  );

  const allergyBySlug = new Map(Object.entries(ALLERGY_NAME_BY_SLUG).map(([slug, name]) => [slug, allergies.find((a) => a.name === name)!]));
  const dietTypeBySlug = new Map(Object.entries(DIET_TYPE_NAME_BY_SLUG).map(([slug, name]) => [slug, dietTypes.find((d) => d.name === name)!]));
  const equipmentBySlug = new Map(
    Object.entries(EQUIPMENT_NAME_BY_SLUG).map(([slug, name]) => [slug, equipmentList.find((e) => e.name === name)!])
  );

  const supermarketNames = ["Continente", "Pingo Doce", "Lidl", "Auchan", "Mercadona", "Intermarché", "Aldi", "Minipreço"];
  const supermarkets = await Promise.all(
    supermarketNames.map((name) =>
      prisma.supermarket.upsert({
        where: { name_countryCode: { name, countryCode: "PT" } },
        update: {},
        create: { name, countryCode: "PT" },
      })
    )
  );
  const [continente, pingoDoce, lidl] = supermarkets;

  // ---------- Ingredientes (dataset partilhado em /content) ----------
  const contentIngredients: ContentIngredient[] = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "ingredients.json"), "utf-8"));

  const ingredientBySlug = new Map<string, Awaited<ReturnType<typeof prisma.ingredient.create>>>();
  for (const def of contentIngredients) {
    const existing = await prisma.ingredient.findFirst({ where: { name: def.name } });
    const ingredient = existing ?? (await prisma.ingredient.create({ data: { name: def.name, category: def.category, defaultUnit: def.defaultUnit } }));
    ingredientBySlug.set(def.id, ingredient);
  }
  console.log(`Ingredientes prontos: ${ingredientBySlug.size}`);

  // ---------- Receitas (dataset partilhado em /content) ----------
  const contentRecipes: ContentRecipe[] = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "recipes.json"), "utf-8"));

  let created = 0;
  let skipped = 0;
  let imageUrlsBackfilled = 0;
  for (const recipe of contentRecipes) {
    const existingRecipe = await prisma.recipe.findFirst({ where: { name: recipe.name } });
    if (existingRecipe) {
      skipped++;
      if (recipe.imageUrl && existingRecipe.imageUrl !== recipe.imageUrl) {
        await prisma.recipe.update({ where: { id: existingRecipe.id }, data: { imageUrl: recipe.imageUrl } });
        imageUrlsBackfilled++;
      }
      continue;
    }

    await prisma.recipe.create({
      data: {
        name: recipe.name,
        prepMinutes: recipe.prepMinutes,
        difficulty: DIFFICULTY_MAP[recipe.difficulty],
        servings: recipe.servings,
        costEstimate: recipe.costEstimate,
        calories: recipe.calories,
        proteinG: recipe.proteinG,
        carbsG: recipe.carbsG ?? null,
        fatG: recipe.fatG ?? null,
        imageUrl: recipe.imageUrl ?? null,
        mealType: MEAL_TYPE_MAP[recipe.mealType],
        labels: recipe.labels,
        ingredients: {
          create: recipe.ingredients.map((ing) => ({
            ingredientId: ingredientBySlug.get(ing.ingredientId)!.id,
            quantity: ing.quantity,
            unit: ing.unit,
          })),
        },
        equipment: {
          create: recipe.equipment.map((slug) => ({ equipmentId: equipmentBySlug.get(slug)!.id })),
        },
        allergens: {
          create: recipe.allergens.map((slug) => ({ allergyId: allergyBySlug.get(slug)!.id })),
        },
        dietTags: {
          create: recipe.dietTags.map((slug) => ({ dietTypeId: dietTypeBySlug.get(slug)!.id })),
        },
        substitutions: recipe.substitutions
          ? {
              create: recipe.substitutions.map((s) => ({
                originalIngredientId: ingredientBySlug.get(s.originalIngredientId)!.id,
                substituteIngredientName: s.substituteName,
                reason: s.reason,
              })),
            }
          : undefined,
      },
    });

    created++;
    if (created % 20 === 0) console.log(`  ...${created} receitas criadas`);
  }
  console.log(`Receitas criadas: ${created} (já existiam: ${skipped}, imageUrl atualizado em: ${imageUrlsBackfilled})`);

  // ---------- Produtos e preços de demonstração ----------
  const productDefs = [
    { ingredient: "Arroz agulha", name: "Arroz Agulha", prices: [{ s: continente, p: 1.29 }, { s: pingoDoce, p: 1.19 }, { s: lidl, p: 0.99 }] },
    { ingredient: "Peito de frango", name: "Peito de Frango", prices: [{ s: continente, p: 6.99 }, { s: pingoDoce, p: 6.49 }, { s: lidl, p: 5.99 }] },
    { ingredient: "Ovos", name: "Ovos Classe M", prices: [{ s: continente, p: 2.39 }, { s: pingoDoce, p: 2.29 }, { s: lidl, p: 1.99 }] },
    { ingredient: "Leite meio-gordo", name: "Leite Meio-Gordo", prices: [{ s: continente, p: 0.85 }, { s: pingoDoce, p: 0.79 }, { s: lidl, p: 0.75 }] },
  ];

  for (const def of productDefs) {
    const ingredient = await prisma.ingredient.findFirst({ where: { name: def.ingredient } });
    if (!ingredient) continue;

    for (const priceDef of def.prices) {
      const brand = priceDef.s.name;
      const existingProduct = await prisma.product.findFirst({ where: { ingredientId: ingredient.id, brand } });
      const product =
        existingProduct ??
        (await prisma.product.create({ data: { ingredientId: ingredient.id, name: def.name, brand, packageSize: "1un" } }));

      const existingPrice = await prisma.productPrice.findFirst({ where: { productId: product.id, supermarketId: priceDef.s.id } });
      if (!existingPrice) {
        await prisma.productPrice.create({
          data: { productId: product.id, supermarketId: priceDef.s.id, price: priceDef.p, source: PriceSource.MANUAL },
        });
      }
    }
  }

  console.log("Seed concluído.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
