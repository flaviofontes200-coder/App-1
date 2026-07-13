import "dotenv/config";
import Fastify from "fastify";
import cors from "@fastify/cors";
import { healthRoutes } from "./routes/health.js";
import { recipeRoutes } from "./routes/recipes.js";
import { supermarketRoutes } from "./routes/supermarkets.js";
import { productRoutes } from "./routes/products.js";
import { favoriteRoutes } from "./routes/favorites.js";
import { pantryRoutes } from "./routes/pantry.js";

const app = Fastify({ logger: true });

await app.register(cors, { origin: true });
await app.register(healthRoutes);
await app.register(recipeRoutes);
await app.register(supermarketRoutes);
await app.register(productRoutes);
await app.register(favoriteRoutes);
await app.register(pantryRoutes);

const port = Number(process.env.PORT ?? 3000);

app
  .listen({ port, host: "0.0.0.0" })
  .then(() => app.log.info(`Cabaz API a correr na porta ${port}`))
  .catch((err) => {
    app.log.error(err);
    process.exit(1);
  });
