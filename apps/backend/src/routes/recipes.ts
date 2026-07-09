import { FastifyInstance } from "fastify";
import { prisma } from "../lib/prisma.js";

const RECIPE_INCLUDE = {
  ingredients: { include: { ingredient: true } },
  equipment: { include: { equipment: true } },
  allergens: { include: { allergy: true } },
  dietTags: { include: { dietType: true } },
  substitutions: true,
} as const;

export async function recipeRoutes(app: FastifyInstance) {
  app.get("/recipes", async (request) => {
    const { mealType, take, skip } = request.query as { mealType?: string; take?: string; skip?: string };
    return prisma.recipe.findMany({
      where: mealType ? { mealType: mealType as never } : undefined,
      include: RECIPE_INCLUDE,
      take: Math.min(Number(take) || 200, 200),
      skip: Number(skip) || 0,
    });
  });

  app.get("/recipes/:id", async (request, reply) => {
    const { id } = request.params as { id: string };
    const recipe = await prisma.recipe.findUnique({ where: { id }, include: RECIPE_INCLUDE });
    if (!recipe) return reply.code(404).send({ error: "Recipe not found" });
    return recipe;
  });
}
