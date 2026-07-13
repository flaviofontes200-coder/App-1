import { FastifyInstance } from "fastify";
import { prisma } from "../lib/prisma.js";

export async function pantryRoutes(app: FastifyInstance) {
  app.get("/users/:userId/pantry", async (request) => {
    const { userId } = request.params as { userId: string };
    return prisma.pantryItem.findMany({
      where: { userId },
      include: { ingredient: true },
      orderBy: { addedAt: "desc" },
    });
  });

  app.post("/users/:userId/pantry", async (request, reply) => {
    const { userId } = request.params as { userId: string };
    const { ingredientId, quantity, unit } = request.body as {
      ingredientId?: string;
      quantity?: number;
      unit?: string;
    };
    if (!ingredientId || quantity == null || !unit) {
      return reply.code(400).send({ error: "ingredientId, quantity and unit are required" });
    }

    const ingredient = await prisma.ingredient.findUnique({ where: { id: ingredientId } });
    if (!ingredient) return reply.code(404).send({ error: "Ingredient not found" });

    const pantryItem = await prisma.pantryItem.create({
      data: { userId, ingredientId, quantity, unit },
      include: { ingredient: true },
    });
    return reply.code(201).send(pantryItem);
  });

  app.patch("/users/:userId/pantry/:id", async (request, reply) => {
    const { userId, id } = request.params as { userId: string; id: string };
    const { quantity, unit } = request.body as { quantity?: number; unit?: string };

    const existing = await prisma.pantryItem.findUnique({ where: { id } });
    if (!existing || existing.userId !== userId) return reply.code(404).send({ error: "Pantry item not found" });

    const pantryItem = await prisma.pantryItem.update({
      where: { id },
      data: { quantity: quantity ?? undefined, unit: unit ?? undefined },
      include: { ingredient: true },
    });
    return pantryItem;
  });

  app.delete("/users/:userId/pantry/:id", async (request, reply) => {
    const { userId, id } = request.params as { userId: string; id: string };

    const existing = await prisma.pantryItem.findUnique({ where: { id } });
    if (!existing || existing.userId !== userId) return reply.code(404).send({ error: "Pantry item not found" });

    await prisma.pantryItem.delete({ where: { id } });
    return reply.code(204).send();
  });
}
