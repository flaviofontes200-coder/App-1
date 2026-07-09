# Cabaz

App de planeamento de refeições semanais, lista de compras automática e comparação de preços entre supermercados (Portugal). Ver a estratégia de produto completa em [`docs/PRODUCT_STRATEGY.md`](docs/PRODUCT_STRATEGY.md) — nome, personas, roadmap, monetização, modelo de dados, riscos, etc.

## Estrutura do monorepo

```
App/
├── docs/
│   └── PRODUCT_STRATEGY.md   ← documento estratégico completo (ler primeiro)
├── content/                   ← dataset partilhado de receitas/ingredientes (fonte única)
│   ├── ingredients.json       ← 151 ingredientes
│   ├── recipes.json           ← 130 receitas (gerado a partir de content/recipes/*.json)
│   ├── recipes/                ← lotes de origem por categoria (pequeno_almoco, almoco_*, jantar_*, snacks)
│   ├── merge-recipes.js        ← junta os lotes em recipes.json e valida (sem duplicados/ids em falta)
│   └── generate-mobile-data.js ← gera apps/mobile/src/data/{ingredients,recipes}.ts a partir do JSON
├── apps/
│   ├── mobile/                ← app Expo / React Native / TypeScript (iOS + Android)
│   └── backend/               ← API Fastify + Prisma + PostgreSQL
└── README.md
```

### Conteúdo (receitas e ingredientes)

`content/` é a **fonte única** dos dados de receitas — tanto o backend (via seed) como a app mobile (dados mock) são gerados a partir daqui, para nunca ficarem dessincronizados.

- **Editar/adicionar receitas:** edita os ficheiros em `content/recipes/*.json` (organizados por categoria), depois corre:
  ```bash
  cd content
  node merge-recipes.js          # junta tudo em recipes.json e valida (ids duplicados, ingredientes em falta)
  node generate-mobile-data.js   # regenera os .ts da app mobile
  ```
- **Aplicar ao backend:** `cd apps/backend && npx prisma db seed` (idempotente — salta receitas cujo nome já exista).
- Nutrição (calorias/proteína/carbos/gordura) e preços são **estimativas**, não valores validados por uma base de dados nutricional oficial — ver ressalva na secção de monetização/legal do documento de estratégia antes de expor isto como facto aos utilizadores.

## Estado atual (importante)

**Já testado e a funcionar, de ponta a ponta:**
- App mobile: `npm install`, `expo install --fix` e `tsc --noEmit` sem erros. Testado a correr no browser (`expo start --web`) com o fluxo completo (onboarding → plano → lista de compras → comparação de preços → paywall → dashboard) a funcionar corretamente, sem erros de consola — incluindo com o dataset completo de 130 receitas.
- Backend: `npm install`, `prisma generate`, `tsc --noEmit`, `prisma migrate dev`, `prisma db seed` e o servidor Fastify — tudo testado contra um projeto Supabase real (Postgres na cloud, ligação via *session pooler* porque a *direct connection* falhou por IPv6). Os endpoints `/health`, `/supermarkets`, `/recipes` e `/ingredients/:id/prices` responderam corretamente com os dados semeados (130 receitas, 151 ingredientes confirmados na base de dados).
- Conteúdo: **130 receitas** e **151 ingredientes** com dados estruturados (nutrição, alergénios, equipamento, tags de dieta, substituições) — ver `content/`. Ainda faltam fotos reais (ver secção "Cuidado: espaço em disco" e a secção 17/entregáveis do documento de estratégia sobre curadoria de conteúdo) e a base de preços continua limitada a 4 produtos de demonstração (arroz, frango, ovos, leite) × 3 supermercados.

### O que já funciona (mockado, sem backend ligado)

A app mobile tem **dados mock embutidos** (`apps/mobile/src/data`) e um motor de regras (`apps/mobile/src/services`) que gera um plano semanal, lista de compras e comparação de preços localmente — dá para navegar o fluxo completo (onboarding → plano → lista → comparação → paywall) sem precisar do backend. Isto é propositado: permite validar UX e o funil de conversão antes de ligar dados reais.

### O que ainda não está feito

- Ligação real mobile ↔ backend (a app usa apenas dados locais; o backend já está a responder num Supabase real, falta o mobile deixar de usar `src/data` e passar a chamar a API)
- Autenticação (Supabase Auth ou equivalente)
- RevenueCat / App Store / Google Play Billing reais (o botão "Assinar" no Paywall só troca uma flag local `isPremium`)
- Painel admin
- Ícones/splash reais (removidos do `app.json` de propósito para o `expo start` não falhar por falta de ficheiros — ver secção 7 do stack no documento de estratégia)
- Testes automatizados

### Cuidado: espaço em disco

Durante os testes, o disco C: desta máquina esgotou completamente (0 bytes livres), o que chegou a bloquear a instalação. `node_modules` (mobile + backend), caches do npm/Expo/Metro e o `AppData` em geral ocupam espaço com facilidade — vale a pena manter pelo menos alguns GB livres antes de instalar dependências ou correr `expo start` / Docker.

## App Mobile (`apps/mobile`)

**Stack:** Expo + React Native + TypeScript, React Navigation (stack + bottom tabs), Zustand para estado global.

```bash
cd apps/mobile
npm install
npx expo install --fix
npm run start        # abre o Metro bundler; escolhe iOS/Android/Web
```

Para testar rapidamente sem simulador: instala a app **Expo Go** no telemóvel e lê o QR code que aparece no terminal.

Estrutura principal:
```
src/
├── theme/        design tokens (cores claro/escuro, espaçamento, tipografia)
├── types/        modelos TypeScript (espelham o schema Prisma)
├── data/         dados mock (receitas, ingredientes, supermercados, preços)
├── services/     motor de plano semanal, gerador de lista de compras, comparador de preços
├── store/        estado global (Zustand)
├── components/   componentes reutilizáveis (Button, Card, Chip, Tag, ProgressBar...)
├── navigation/   stack raiz + tabs principais
└── screens/      todos os ecrãs (Onboarding, Dashboard, Plano, Receita, Lista, Preços, Paywall, Perfil...)
```

## Backend (`apps/backend`)

**Stack:** Node.js + TypeScript + Fastify + Prisma 7 (com o driver adapter `@prisma/adapter-pg`, obrigatório desde o Prisma 7) + PostgreSQL.

```bash
cd apps/backend
cp .env.example .env     # edita DATABASE_URL — tem de existir antes de correres prisma generate
npm install
npm approve-scripts prisma @prisma/engines esbuild   # só na 1ª instalação, se o npm bloquear os postinstall scripts
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
npm run dev               # API em http://localhost:3000
```

Notas específicas do Prisma 7 (mudou em relação a versões anteriores):
- A ligação à base de dados já não vai no `schema.prisma` (`datasource.url`) — vive em `prisma.config.ts`, lido a partir de `DATABASE_URL`. Por isso o `.env` tem de existir mesmo só para correr `prisma generate`.
- `PrismaClient` agora exige um **driver adapter** explícito (`@prisma/adapter-pg` + `pg`) em vez de ligar diretamente via engine binário — já configurado em `src/lib/prisma.ts` e `prisma/seed.ts`.
- O comando de seed configura-se em `prisma.config.ts` (`migrations.seed`), não em `package.json`.

Nota Supabase: a **"Direct connection"** (`db.<ref>.supabase.co:5432`) só funciona em redes com IPv6 — se deres `P1001: Can't reach database server`, usa a **"Session pooler"** (`aws-0-<region>.pooler.supabase.com:5432`) no diálogo "Connect" do Supabase, que funciona em qualquer rede.

Precisas de um PostgreSQL a correr. Opções rápidas:
- **Supabase** (grátis, recomendado no MVP, e não ocupa disco local — dá também Auth e Storage): cria um projeto em supabase.com e copia a connection string para `DATABASE_URL`.
- **Docker local**: `docker run --name cabaz-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=cabaz -p 5432:5432 -d postgres:16`

O schema completo (`prisma/schema.prisma`) implementa todas as entidades descritas na secção 9 do documento de estratégia (User, Recipe, Product, ProductPrice, MealPlan, ShoppingList, Subscription, etc.). O seed (`prisma/seed.ts`) popula alergias, tipos de dieta, equipamentos, supermercados, uma receita completa e preços de 4 produtos em 3 supermercados — o suficiente para validar a API, não para produção.

Endpoints disponíveis no scaffold: `GET /health`, `GET /recipes`, `GET /recipes/:id`, `GET /supermarkets`, `GET /ingredients/:id/prices`.

## Próximos passos sugeridos

Ver roadmap completo na secção 11 do [documento de estratégia](docs/PRODUCT_STRATEGY.md). Resumo imediato:

1. Confirmar as perguntas críticas da secção 18 do [documento de estratégia](docs/PRODUCT_STRATEGY.md) antes de escalar o desenvolvimento.
2. Ligar a app mobile ao backend (substituir `apps/mobile/src/data` por chamadas HTTP).
3. Integrar Supabase Auth.
4. Integrar RevenueCat + sandbox de subscrições iOS/Android.
5. Expandir a biblioteca de receitas e a base de preços (curadoria de conteúdo — ver secção 17 do documento, é o maior consumidor de tempo do MVP).
