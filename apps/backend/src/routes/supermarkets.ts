import { FastifyInstance } from "fastify";
import { prisma } from "../lib/prisma.js";

export async function supermarketRoutes(app: FastifyInstance) {
  app.get("/supermarkets", async () => prisma.supermarket.findMany());
}
