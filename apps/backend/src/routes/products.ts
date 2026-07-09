import { FastifyInstance } from "fastify";
import { prisma } from "../lib/prisma.js";

export async function productRoutes(app: FastifyInstance) {
  // Preços de todos os produtos associados a um ingrediente, ordenados do mais barato ao mais caro.
  app.get("/ingredients/:ingredientId/prices", async (request) => {
    const { ingredientId } = request.params as { ingredientId: string };
    return prisma.product.findMany({
      where: { ingredientId },
      include: {
        prices: {
          orderBy: { price: "asc" },
          include: { supermarket: true },
        },
      },
    });
  });
}
