import { FastifyInstance } from "fastify";
import { prisma } from "../lib/prisma.js";

export async function favoriteRoutes(app: FastifyInstance) {
  app.get("/users/:userId/favorites", async (request) => {
    const { userId } = request.params as { userId: string };
    return prisma.favoriteRecipe.findMany({
      where: { userId },
      include: { recipe: true },
      orderBy: { createdAt: "desc" },
    });
  });

  app.post("/users/:userId/favorites", async (request, reply) => {
    const { userId } = request.params as { userId: string };
    const { recipeId } = request.body as { recipeId?: string };
    if (!recipeId) return reply.code(400).send({ error: "recipeId is required" });

    const recipe = await prisma.recipe.findUnique({ where: { id: recipeId } });
    if (!recipe) return reply.code(404).send({ error: "Recipe not found" });

    const favorite = await prisma.favoriteRecipe.upsert({
      where: { userId_recipeId: { userId, recipeId } },
      update: {},
      create: { userId, recipeId },
      include: { recipe: true },
    });
    return reply.code(201).send(favorite);
  });

  app.delete("/users/:userId/favorites/:recipeId", async (request, reply) => {
    const { userId, recipeId } = request.params as { userId: string; recipeId: string };
    try {
      await prisma.favoriteRecipe.delete({ where: { userId_recipeId: { userId, recipeId } } });
      return reply.code(204).send();
    } catch {
      return reply.code(404).send({ error: "Favorite not found" });
    }
  });
}
