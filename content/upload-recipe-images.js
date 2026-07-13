const fs = require("fs");
const path = require("path");

// Minimal .env loader (avoids depending on apps/backend/node_modules from here).
const envPath = path.join(__dirname, "..", "apps", "backend", ".env");
for (const line of fs.readFileSync(envPath, "utf-8").split("\n")) {
  const m = line.match(/^([A-Z_]+)="?(.*?)"?$/);
  if (m) process.env[m[1]] = process.env[m[1]] ?? m[2];
}

const SUPABASE_URL = process.env.SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error("SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY em falta no .env");
  process.exit(1);
}

const BUCKET = "recipe-images";
const mapping = require("./recipe-images-mapping.json");

async function uploadOne(entry) {
  const objectPath = `${entry.recipeId}.png`;
  const fileBuffer = fs.readFileSync(entry.imagePath);

  const res = await fetch(`${SUPABASE_URL}/storage/v1/object/${BUCKET}/${objectPath}`, {
    method: "POST",
    headers: {
      apikey: SERVICE_KEY,
      Authorization: `Bearer ${SERVICE_KEY}`,
      "Content-Type": "image/png",
      "x-upsert": "true",
    },
    body: fileBuffer,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Falha no upload de ${entry.recipeId}: ${res.status} ${text}`);
  }

  return `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${objectPath}`;
}

async function main() {
  const results = [];
  for (let i = 0; i < mapping.length; i++) {
    const entry = mapping[i];
    const imageUrl = await uploadOne(entry);
    results.push({ recipeId: entry.recipeId, recipeName: entry.recipeName, imageUrl });
    if ((i + 1) % 10 === 0 || i === mapping.length - 1) {
      console.log(`  ...${i + 1}/${mapping.length} carregadas`);
    }
  }

  fs.writeFileSync(path.join(__dirname, "recipe-image-urls.json"), JSON.stringify(results, null, 2));
  console.log(`Concluído: ${results.length} imagens carregadas para o Supabase Storage.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
