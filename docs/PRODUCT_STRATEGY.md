# Estratégia de Produto — App de Planeamento de Refeições + Comparação de Preços

> Documento vivo. Atualizar à medida que o produto evolui. Serve de base a todo o scaffold em `apps/mobile` e `apps/backend`.

---

## 0. Nome provisório e branding

**Nome recomendado: `Cabaz`**

Porquê: "cabaz" é o termo que os portugueses já usam para falar do custo de compras semanais ("o cabaz de compras subiu X%"). É curto (5 letras), fácil de dizer, funciona como ícone (um cesto), não tem conotação de nicho (nem "fit", nem "dieta"), e o domínio conceptual serve tanto para o lado "refeições" como para o lado "poupança".

Alternativas consideradas:

| Nome | Prós | Contras |
|---|---|---|
| **Cabaz** (recomendado) | Português nativo, curto, ícone óbvio (cesto), associação imediata a compras/poupança | Genérico se expandir para outros países (traduzir/adaptar) |
| Ementa+ | Foca-se na parte de refeições | Não comunica poupança nem comparação de preços |
| Poupix | Nome "app-friendly", soa a fintech | Não comunica comida; pode confundir com apps financeiras |
| Mealio | Internacional, fácil de registar globalmente | Não diz nada a um público PT que nem sempre lê inglês; pouco diferenciado (existem "Mealime", "Mealtime") |
| Prato Certo | Claro, fala de refeições certas para o objetivo | Nome longo para ícone/App Store, não comunica preços |

**Naming internacional:** guardar `Cabaz` como nome PT e já reservar `getcabaz.com` / handles `@cabazapp`. Para expansão futura (Espanha, e.g.), o nome pode manter-se (soa bem em espanhol também) ou evoluir para "Cabaz" com claim "by Cabaz".

**Direção de branding:**
- **Cores:** verde-fresco (comida/saúde) + laranja ou dourado-quente (poupança/promoção), fundo neutro quase-branco; modo escuro com verde-menta sobre grafite.
- **Tom de voz:** direto, próximo, sem jargão nutricional. Português informal ("tu"), frases curtas, humor leve. Nunca tom clínico/médico.
- **Ícone:** cesto/saco de compras estilizado com um "check" ou um "€" subtil — comunica em 1 forma os dois pilares (comida + poupança).
- **Mascote (opcional, fase 2):** um cesto ou carrinho antropomorfizado, útil para onboarding e notificações ("O Cabaz lembra-te: já pensaste no jantar de amanhã?").

---

## 1. Resumo estratégico

Uma app mobile (iOS + Android) que resolve três frustrações do dia a dia à volta da comida — "não sei o que cozinhar", "gasto demasiado no supermercado", "não tenho tempo para planear" — unindo **planeamento semanal de refeições**, **lista de compras automática** e **comparação de preços entre supermercados** numa experiência rápida, visual e gamificada.

Modelo de negócio: **freemium com subscrição mensal/anual**, adquirido via **TikTok Ads** com um funil curto (anúncio → app store → onboarding → primeiro plano → poupança estimada → paywall). O produto tem de provar valor em **menos de 60 segundos** depois de aberto pela primeira vez, porque o tráfego pago de TikTok tem paciência zero.

Mercado inicial: **Portugal** (Continente, Pingo Doce, Lidl, Auchan, Mercadona, Intermarché, Aldi, Minipreço). Arquitetura desenhada desde o dia 1 para suportar múltiplos países/moedas/cadeias sem reescrever o core.

O maior risco não é tecnológico — é a **obtenção de dados de preços fiáveis e atualizados** sem APIs oficiais. A secção 10 propõe uma estratégia faseada realista para isto, que é também o motivo pelo qual o MVP não pode prometer "preços em tempo real" no dia 1.

---

## 2. Proposta de valor

**Value prop principal (para App Store / anúncios):**
> "Planeia as tuas refeições da semana, gera a lista de compras automaticamente e descobre onde fica mais barato comprar tudo."

**Versões curtas para TikTok (hooks de 3 segundos):**
- "A app que te diz o que cozinhar E onde é mais barato comprar."
- "Nunca mais fiques parado(a) em frente ao frigorífico sem ideias."
- "Descobre quanto estás a pagar a mais no supermercado."
- "Come melhor. Gasta menos. Sem esforço."

**Pilares da proposta de valor (por ordem de força comercial):**
1. **Poupança tangível e visível** ("poupaste 32€ este mês") — é o gancho mais forte para ads pagos, porque é mensurável e emocional.
2. **Eliminar a decisão diária** ("o que é que eu cozinho hoje?") — dor recorrente, resolve-se com hábito diário de abrir a app.
3. **Comer melhor sem esforço mental** — atrai quem quer perder peso/ganhar massa muscular sem se tornar num "nutricionista amador".

---

## 3. Personas principais

| Persona | Perfil | Objetivo principal | Gatilho de compra premium |
|---|---|---|---|
| **Marta, 29, vive com o namorado** | Trabalha em full-time, cozinha 4x/semana, sensível a preço, viu o anúncio no TikTok à noite | Poupar dinheiro + parar de pedir tanto delivery | Vê a comparação de preços da lista completa e o quanto pouparia num mês |
| **Ricardo, 34, vive sozinho, ginásio** | Quer ganhar massa muscular, alimentação proteica, pouco tempo, sabe cozinhar o básico | Refeições ricas em proteína, rápidas, sem pensar em macros manualmente | Filtro "alta proteína" + geração automática do plano é premium |
| **Sofia, 38, casal com 2 filhos** | Faz a compra grande ao fim de semana, orçamento apertado, quer variar as refeições da família | Poupar tempo a planear + evitar desperdício + agradar a todos | Plano "família" + partilha da lista com o marido |
| **João, 22, estudante** | Orçamento muito limitado, cozinha o mínimo possível, pouco equipamento (sem forno, por ex.) | Gastar o mínimo possível, receitas muito simples | Vê quanto gastaria a mais sem otimizar por supermercado mais barato |

Todas as personas partilham o mesmo insight de growth: **a poupança é o argumento universal**, a saúde/objetivo físico é o argumento de segmentação (usado no targeting dos ads e no copy dos onboarding).

---

## 4. Funcionalidades

### 4.1 Principais (core do produto, guiam o MVP)
- Onboarding de perfil alimentar (objetivo, dieta, alergias, equipamento, supermercados, orçamento, tempo)
- Geração de plano semanal personalizado (regras + posteriormente IA)
- Biblioteca de receitas com filtros
- Troca/gestão de refeições do plano
- Geração automática de lista de compras agregada por categoria
- Estimativa de preço da lista e por produto
- Comparação de preços entre supermercados (produto a produto e lista completa)
- Subscrição premium (paywall, gestão de plano)

### 4.2 Secundárias (aumentam retenção/diferenciação, faseadas para V1.1+)
- Substituições inteligentes (alergias, preço, gosto, equipamento)
- Redução de desperdício ("tenho isto em casa", aproveitamento de sobras)
- Ingredientes em casa / despensa (pantry)
- Histórico de compras e poupança acumulada
- Alertas de promoções em produtos habituais
- Partilha de lista com casal/família
- Gamificação leve (metas de poupança, streaks de "cozinhei esta semana")
- Crowdsourcing de preços
- IA generativa para explicações/substituições/criação de receitas com o que há em casa

---

## 5. Fluxo completo do utilizador

```
Instalação
  └─ Ecrã de Boas-vindas (value prop + prova social/rating)
       └─ Onboarding (10-14 perguntas, ~60-90s, 1 pergunta por ecrã)
            ├─ Nº pessoas em casa
            ├─ Refeições a planear (pequeno-almoço/almoço/jantar/snack) e nº dias
            ├─ Objetivo principal (poupar, saúde, massa muscular, perder peso, tempo, família, desperdício)
            ├─ Tipo de alimentação preferida
            ├─ Alergias/restrições
            ├─ Alimentos que não gosta / gosta muito (opcional, "saltar")
            ├─ Tempo disponível para cozinhar
            ├─ Equipamento disponível em casa
            ├─ Supermercados habituais (multi-select)
            ├─ Orçamento semanal aproximado
            └─ Preferência de receitas (baratas/rápidas/saudáveis/variadas/proteicas)
       └─ Ecrã "A criar o teu plano..." (loading de 3-5s com micro-copy de valor: "a comparar 3 supermercados", "a escolher as tuas receitas")
       └─ Reveal do primeiro Plano Semanal (já preenchido, com fotos e tags)
       └─ Ecrã de Poupança Estimada ("Esta lista custaria 58€ no Continente, mas só 49€ combinando Lidl + Continente — poupas 9€")
       └─ PAYWALL #1 (depois do primeiro valor mostrado, antes de desbloquear lista de compras completa/comparação total)
            ├─ Aceita → Subscrição ativa → Dashboard "Hoje"
            └─ Recusa → Dashboard "Hoje" em modo limitado (free)
Uso recorrente (semana a semana)
  Dashboard "Hoje" → Plano Semanal → [trocar refeições] → Lista de Compras → Comparador de Preços → (ida ao supermercado) → Histórico/Poupança
  Notificação semanal ("Planear a próxima semana?") → repete o ciclo
```

**Regra de ouro do funil de aquisição:** entre abrir a app pela primeira vez e ver a poupança estimada devem passar **menos de 60 segundos**. Isto implica onboarding curto (máx. 14 perguntas, todas de single-tap, sem teclado exceto orçamento), plano gerado por regras determinísticas rápidas (não esperar por chamada de IA lenta no onboarding), e um valor visível *antes* do paywall.

---

## 6. Ecrãs (screens) e wireframe textual

| # | Ecrã | Elementos principais |
|---|---|---|
| 1 | **Boas-vindas** | Logo, 1 frase de value prop, ilustração, botão "Começar", link "Já tenho conta" |
| 2 | **Onboarding (multi-step)** | Barra de progresso topo, 1 pergunta grande por ecrã, opções em cards/chips grandes (tap único), botão "Seguinte" fixo em baixo, "Saltar" quando aplicável |
| 3 | **A gerar o teu plano** | Animação/loader, 3-4 frases rotativas de "a fazer X", sem interação |
| 4 | **Dashboard "Hoje"** | Cabeçalho com nome + streak, card "Refeição de hoje" com foto grande e CTA "Ver receita", atalho para Lista de Compras, mini-resumo de poupança do mês, nav bar inferior |
| 5 | **Plano Semanal** | Tabs/scroll horizontal por dia, cards de refeição por dia (pequeno-almoço/almoço/jantar/snack), cada card com foto, tempo, tags; botão flutuante "Gerar novo plano"; botão "Trocar" em cada card |
| 6 | **Detalhe da Receita** | Foto full-width, título, tags (tempo/dificuldade/custo/calorias/proteína), lista de ingredientes com quantidades, passos numerados, equipamento necessário, alergénios, botão "Adicionar à lista" / "Guardar" / "Não gostei" |
| 7 | **Trocar Receita** | Grid de alternativas filtradas pelo mesmo tipo de refeição/objetivo, com filtro rápido (mais barata/mais rápida/mais proteica) |
| 8 | **Lista de Compras** | Lista agrupada por categoria (colapsável), checkbox por item, toggle "já tenho em casa", total estimado no topo, botão "Comparar preços", botão "Adicionar produto" |
| 9 | **Comparador de Preços** | Topo: total por supermercado lado a lado (cards com logo + preço + badge "mais barato"), toggle "ver por produto", opção "melhor combinação (dividir por 2 lojas)" |
| 10 | **Produto Detalhado** | Nome, imagem, tabela de preços por supermercado ordenada do mais barato ao mais caro, preço/kg, badge de promoção, botão "substituir por alternativa mais barata" |
| 11 | **Poupança Estimada** | Número grande em destaque ("Poupas 9,20€ esta semana"), gráfico simples mensal, comparação "sem app vs. com app" |
| 12 | **Favoritos** | Grid de receitas guardadas, filtro rápido |
| 13 | **Perfil** | Avatar/nome, resumo do perfil alimentar (editável), atalhos para Definições, Histórico, Ingredientes em Casa, Subscrição |
| 14 | **Gestão de Subscrição** | Plano atual, próxima renovação, botão mudar plano, cancelar, link para termos |
| 15 | **Paywall** | Título forte de benefício, 3-4 bullets de valor (não features técnicas), comparação Free vs Premium, preços mensal/anual (anual com badge "poupa X%"), CTA grande, "Continuar grátis" pequeno e discreto |
| 16 | **Definições** | Notificações, idioma, modo escuro, privacidade, apagar conta, ajuda/suporte |
| 17 | **Histórico de Compras** | Lista de semanas passadas com total gasto e poupança, tap para reabrir lista |
| 18 | **Ingredientes em Casa (Pantry)** | Lista de itens que o utilizador marcou "já tenho", botão "criar receita com isto" |

**Navegação principal (bottom tab bar):** `Hoje` · `Plano` · `Lista` · `Comparar` · `Perfil` — 5 tabs, nomes de 1 palavra, ícones simples (consistente com o pedido do briefing).

---

## 7. Stack tecnológica recomendada

| Camada | Escolha | Justificação |
|---|---|---|
| **Mobile** | **React Native + Expo (TypeScript)**, não Flutter | Equipa provavelmente mais familiarizada com JS/TS que Dart; Expo dá OTA updates (corrigir bugs de UI sem esperar review da App Store — crítico quando se testa growth/paywall), EAS Build gere certificados iOS/Android automaticamente, e o ecossistema (RevenueCat, Firebase, Sentry) tem SDKs Expo maduros. Flutter teria performance de UI ligeiramente superior, mas isso não é o gargalo desta app (não há gráficos pesados nem jogos). |
| **Navegação** | React Navigation (ou Expo Router) | Standard de facto, suporta deep links (importante para links de paywall vindos de notificações/ads) |
| **Estado local** | Zustand | Mais leve que Redux, suficiente para o volume de estado desta app |
| **Estilo** | Sistema de design próprio com tokens (StyleSheet/Restyle) | Evita overhead de configuração do Tailwind/NativeWind no arranque; migrar depois se a equipa preferir |
| **Backend** | **Node.js + TypeScript + Fastify** | Fastify é mais rápido e mais leve que Express/Nest para uma equipa pequena; tipagem partilhada com o mobile (mesma linguagem) acelera iteração |
| **Base de dados** | **PostgreSQL** gerido via **Supabase** (ou RDS/Neon) + **Prisma ORM** | Postgres lida bem com o modelo relacional (produtos × preços × supermercados × receitas). Supabase acelera o MVP (Auth, Storage para imagens, Row Level Security) sem vender a alma — dá para exportar/migrar mais tarde. Prisma dá migrations versionadas e type-safety ponta a ponta. |
| **Autenticação** | Supabase Auth (email, Google, **Sign in with Apple obrigatório** se houver outro login social, por regra da Apple) | Evita construir auth do zero |
| **Subscrições** | **RevenueCat** sobre App Store/Google Play Billing | Gere recibos, renovações, upgrades/downgrades, trials e sincroniza estado de subscrição entre backend e app sem reimplementar toda a lógica de billing (extremamente propenso a erros se feito à mão) |
| **Analytics de produto** | Amplitude ou Mixpanel + Firebase Analytics para eventos base | Firebase Analytics é grátis e liga bem com Google Ads/TikTok Ads (atribuição); Amplitude/Mixpanel dão funis e coortes melhores para otimizar o paywall |
| **Attribution/Ads** | AppsFlyer ou Adjust (MMP) ligado ao TikTok Ads Manager | Necessário para medir CAC/ROAS por campanha — TikTok Ads exige um MMP para deep attribution pós-iOS14.5 |
| **Crash reporting** | Sentry | Cobre mobile e backend com o mesmo produto |
| **Push notifications** | Expo Notifications + backend a disparar via FCM/APNs | Notificações semanais de replaneamento e alertas de promoção |
| **Painel admin** | **Next.js + Tailwind + tRPC/REST sobre a mesma API** (ou Retool no dia 1, ver abaixo) | Ver secção 14 |
| **Imagens de receitas** | Supabase Storage / Cloudflare R2 + CDN | Custo baixo, simples |
| **CI/CD mobile** | EAS Build + EAS Submit | Builds e submissão automatizadas para ambas as lojas |

**Nota de custo/risco:** Supabase reduz drasticamente o tempo de MVP, mas cria dependência de um fornecedor. Como o schema vive em Postgres "normal" via Prisma, a migração para uma instância própria (RDS, Fly.io, Railway) é viável mais tarde sem reescrever o modelo de dados.

---

## 8. Arquitetura da aplicação

```
┌────────────────────┐        ┌──────────────────────────┐
│   App Mobile (RN)   │  HTTPS │   API Backend (Fastify)   │
│  iOS / Android      │◄──────►│  REST (ou tRPC)           │
└─────────┬───────────┘        └──────────┬────────────────┘
          │                               │
          │ SDK                           │ Prisma ORM
          ▼                               ▼
   ┌─────────────┐               ┌─────────────────┐
   │ RevenueCat  │               │   PostgreSQL     │
   │ (billing)   │               │ (Supabase/RDS)   │
   └─────────────┘               └─────────┬────────┘
                                            │
          ┌─────────────────────────────────┼─────────────────────┐
          ▼                                 ▼                     ▼
   ┌─────────────┐                  ┌───────────────┐     ┌───────────────┐
   │ Painel Admin│                  │ Motor de Plano │     │ Motor de Preços│
   │ (Next.js)   │                  │ (regras → IA)  │     │ (ingest+compare)│
   └─────────────┘                  └───────────────┘     └───────────────┘
```

**Serviços lógicos dentro do backend (módulos, não microserviços — não há escala que justifique microserviços no MVP):**
- **Auth/Users** — perfis, preferências, onboarding
- **Content** — receitas, ingredientes, tags, substituições
- **Planner** — gera o plano semanal (regras determinísticas no MVP; camada de IA opcional por cima, com validação de alergias/restrições *depois* da geração, nunca confiando cegamente no output do modelo)
- **Shopping List** — agregação de ingredientes → produtos, categorização
- **Pricing** — catálogo de produtos por supermercado, histórico de preços, motor de comparação (single-store vs. split-store)
- **Billing** — sincroniza estado do RevenueCat, gere entitlements (free/premium/família)
- **Ingestion** — pipeline de importação de preços (manual/CSV/scraping/crowdsourcing — ver secção 10), corre fora do request path (jobs agendados)

**Princípio de arquitetura para internacionalização futura:** todas as entidades de "loja" (Supermarket, Product, Price) têm `country_code` e `currency`; receitas têm `locale`; nunca hardcodar "€" ou nomes de supermercados no código — vêm sempre da BD.

---

## 9. Modelo de dados inicial

Notação simplificada (Prisma-like). O schema completo e executável está em `apps/backend/prisma/schema.prisma`.

| Tabela | Campos principais |
|---|---|
| **User** | id, email, name, auth_provider, created_at, country_code, locale |
| **UserPreference** | user_id, household_size, main_goal, weekly_budget, cook_time_minutes, meals_per_day, days_per_week, diet_type_id |
| **UserAllergy** (N:N) | user_id, allergy_id |
| **Allergy** | id, name, severity_level |
| **DietType** | id, name (vegetariana, vegan, low-carb, etc.) |
| **UserEquipment** (N:N) | user_id, equipment_id |
| **Equipment** | id, name (forno, airfryer, bimby, etc.) |
| **UserSupermarket** (N:N, ordenado) | user_id, supermarket_id, priority |
| **Supermarket** | id, name, logo_url, country_code |
| **UserFoodPreference** | user_id, ingredient_id, sentiment (like/dislike), source (explicit/inferred) |
| **Recipe** | id, name, description, image_url, prep_minutes, difficulty, servings, cost_estimate, calories, protein_g, carbs_g, fat_g, diet_tags[], meal_type (pequeno-almoço/almoço/jantar/snack), locale |
| **RecipeIngredient** | id, recipe_id, ingredient_id, quantity, unit |
| **Ingredient** | id, name, category, default_unit |
| **RecipeEquipment** (N:N) | recipe_id, equipment_id |
| **RecipeAllergen** (N:N) | recipe_id, allergy_id |
| **RecipeSubstitution** | id, recipe_id, original_ingredient_id, substitute_ingredient_id, reason (preço/alergia/gosto/equipamento) |
| **Product** | id, name, brand, ingredient_id (mapeamento), package_size, unit, image_url, country_code |
| **ProductPrice** | id, product_id, supermarket_id, price, price_per_unit, promo_price, promo_ends_at, source (manual/scrape/crowdsource/official_api), captured_at |
| **PriceHistory** | id, product_price_id (ou product_id+supermarket_id), price, recorded_at |
| **MealPlan** | id, user_id, week_start_date, status (draft/active/archived) |
| **MealPlanItem** | id, meal_plan_id, recipe_id, day_of_week, meal_type, servings_override |
| **ShoppingList** | id, meal_plan_id, user_id, created_at, status |
| **ShoppingListItem** | id, shopping_list_id, ingredient_id, quantity, unit, category, is_owned_at_home (bool), chosen_product_id (nullable), manually_added (bool) |
| **PantryItem** | id, user_id, ingredient_id, quantity, added_at |
| **FavoriteRecipe** | id, user_id, recipe_id, created_at |
| **UserFeedback** | id, user_id, recipe_id, action (liked/disliked/cooked/skipped), created_at |
| **Subscription** | id, user_id, plan_type (free/monthly/annual/family), status, revenuecat_id, renews_at, started_at |

**Índices críticos:** `ProductPrice(product_id, supermarket_id, captured_at)` para "preço mais recente"; `Recipe` com índice GIN em `diet_tags` para filtros rápidos; `UserFeedback(user_id, recipe_id)` para o motor de recomendação.

---

## 10. Estratégia para obter preços de supermercados (o risco nº1 do projeto)

**Realidade de partida:** nenhum dos supermercados portugueses (Continente, Pingo Doce, Lidl, Auchan, Mercadona, Intermarché, Aldi, Minipreço) tem hoje uma API pública e estável para preços. Prometer "preços em tempo real e 100% exatos" no MVP é irrealista e um risco legal/reputacional. A estratégia é **faseada**:

**Fase 1 — MVP (dados estimados + curados manualmente)**
- Criar uma base de dados própria com os **200-400 produtos mais comuns** (os que aparecem em 90% das receitas: arroz, massa, frango, ovos, leite, azeite, etc.), com preços recolhidos manualmente uma vez por semana/quinzena a partir dos **sites públicos de cada supermercado** (consulta manual de preços publicamente visíveis, sem scraping automatizado agressivo, respeitando os Termos de Uso de cada site).
- Mostrar sempre um **aviso de transparência**: "Preços estimados, atualizados em [data]. Podem variar na loja." Isto protege legalmente e gere expectativa correta.
- Isto é trabalho manual mas barato e 100% legal — é o único caminho realista para ter dados no dia 1.

**Fase 2 — V1/V1.1 (semi-automatização)**
- **Importação de folhetos/catálogos promocionais** (PDFs/imagens que os supermercados já publicam publicamente todas as semanas) via OCR + parsing manual assistido — atualiza promoções sem depender de scraping do site principal.
- **Scraping seletivo e de baixo volume**, apenas onde os Termos de Serviço do site não o proíbam explicitamente e com rate-limiting responsável (não é uma prática isenta de risco — validar com um advogado antes de escalar; alguns sites de supermercados portugueses proíbem scraping nos T&C). Tratar isto como o passo mais frágil legalmente: ter sempre um plano B se um supermercado enviar cease-and-desist.
- **Crowdsourcing**: utilizadores premium podem submeter/confirmar preços (foto do talão ou input manual) em troca de créditos/badges. Precisa de moderação e de um sistema de confiança (peso maior a utilizadores com histórico de submissões corretas).

**Fase 3 — V2+ (parcerias e dados robustos)**
- **Parcerias comerciais diretas** com 1-2 supermercados (ex.: um em fase de crescimento como Mercadona ou Aldi pode ter interesse em ser "destacado" na app como mais barato) — isto pode inclusive gerar receita B2B (posicionamento pago, cupões).
- Avaliar agregadores de dados de retalho já existentes no mercado português/europeu (existem empresas especializadas em price intelligence de retalho que vendem feeds de dados) — mais caro, mas remove o risco de scraping.
- Se algum supermercado lançar API pública (mais comum em mercados como UK/Alemanha), integrar prioritariamente.

**Regra de produto em todas as fases:** a app **nunca afirma** "preço exato agora" — usa sempre linguagem de "preço estimado, última atualização X". Isto é simultaneamente proteção legal e gestão de expectativa do utilizador.

---

## 11. Roadmap (MVP → V1 → V2 → Futuro)

| Versão | Foco | Funcionalidades |
|---|---|---|
| **MVP (v1.0)** | Validar se pagam pela promessa central | Onboarding completo · plano semanal gerado por regras · biblioteca de ~150-250 receitas · lista de compras automática agregada · preços estimados (base própria, ~300 produtos, 8 supermercados) · comparação básica (por produto e lista completa, sem "split" inteligente) · paywall + RevenueCat · analytics de funil · painel admin simples (CRUD receitas/produtos/preços) |
| **V1.1** | Reduzir fricção e aumentar retenção | Substituições inteligentes básicas · pantry ("tenho em casa") · histórico de poupança · favoritos · troca de receita com filtros · notificações semanais |
| **V2.0** | Diferenciação e crowdsourcing | Comparação "split" entre lojas (otimização multi-loja) · crowdsourcing de preços · alertas de promoções · partilha de lista família/casal · importação de folhetos · plano família |
| **Futuro** | Escala e IA | Geração de plano via IA generativa (com guardrails de alergia) · receitas a partir de fotos da despensa · parcerias oficiais com supermercados · expansão internacional (Espanha primeiro, dado overlap de Mercadona/Lidl/Aldi) · gamificação avançada |

**Porquê esta ordem:** o MVP prova a hipótese de monetização (pagam por isto?) com o mínimo de dependências externas (nada de scraping, nada de IA em produção, nada de parcerias). V1.1 ataca retenção (o problema nº1 de qualquer app de subscrição é churn no mês 2). Só em V2 se investe em crowdsourcing/scraping, porque só faz sentido escalar dados de preços depois de confirmar que há utilizadores suficientes a usar a comparação.

---

## 12. Modelo de monetização

**Planos:**
| Plano | Preço indicativo | Notas |
|---|---|---|
| Grátis | 0€ | 1 plano semanal/mês, lista de compras básica, comparação limitada (1 supermercado), biblioteca reduzida de receitas |
| Premium Mensal | ~6,99€/mês | Tudo ilimitado |
| Premium Anual | ~39,99€/ano (≈3,33€/mês, "poupa 52%") | Preço-âncora para converter para anual — reduz churn mensal |
| Família (V2) | ~9,99€/mês | Partilha de perfil/lista até 4 pessoas |

**Preços são indicativos** — validar com testes A/B reais assim que houver tráfego pago; o benchmark de apps de subscrição lifestyle em Portugal costuma ficar entre 4,99€-9,99€/mês.

**Trial:** 3 dias grátis com cartão pedido no ato (padrão da indústria para maximizar conversão trial→pago, comum em apps de health/fitness) **ou** 7 dias sem cartão (maximiza topo de funil mas reduz conversão) — recomendo começar com **trial curto + cartão pedido**, é o padrão que gera melhor LTV em apps deste género, e ajustar depois com dados reais.

---

## 13. Estratégia de subscrição e paywall

**Princípio:** mostrar valor real antes de pedir dinheiro, mas não deixar usar tudo de graça.

**Momentos de paywall (por ordem de prioridade de teste A/B):**
1. **Paywall pós-onboarding** — depois do primeiro plano + poupança estimada serem revelados (o momento de maior desejo, "hot state")
2. Ao tentar gerar um **segundo** plano semanal no mesmo mês (free = 1/mês)
3. Ao tentar ver a **comparação completa** entre todos os supermercados (free vê só 1 supermercado ou só o "mais barato" sem detalhe)
3. Ao tentar aceder a receitas marcadas como "Premium" (ex.: 20% da biblioteca)
4. Ao tentar ver o **histórico de poupança** além da semana atual

**Regras de paywall não-agressivo:**
- Nunca bloquear o *primeiro* valor (o utilizador tem de ver pelo menos 1 plano completo e 1 número de poupança antes de qualquer paywall)
- Botão de "continuar grátis" sempre visível, mesmo que pequeno — paywalls sem saída aumentam uninstalls e reviews negativas nas lojas
- Copy do paywall focado em **benefício**, não em feature técnica: "Poupa em média 35€/mês" bate "Comparação ilimitada de supermercados"
- Mostrar sempre o preço anual como "por mês" (ex. "3,33€/mês") ao lado do total anual, é standard da indústria e aumenta conversão para anual

---

## 14. Sugestões de UX/UI

- **Onboarding:** 1 pergunta por ecrã, opções em chips/cards grandes tocáveis (nunca dropdowns), progress bar sempre visível, sem obrigar teclado exceto no orçamento (e mesmo aí, oferecer atalhos tipo "~30€", "~50€", "~80€", "outro valor")
- **Cards de receita:** foto grande (60% do card), badges pequenos no canto (tempo, custo, tag principal) — inspirado em Glovo/Uber Eats
- **Lista de compras:** interação tipo "to-do list" com swipe/checkbox satisfatório (haptics ao marcar item), agrupar por corredor de supermercado ajuda na loja
- **Comparação de preços:** usar cor para comunicar instantaneamente ("verde = mais barato aqui", sem ter de ler números) — inspirado na clareza visual da Revolut
- **Poupança:** número grande, tipografia bold, sempre em destaque no dashboard — é o "vício" emocional da app, deve estar sempre 1 tap de distância
- **Modo escuro:** obrigatório desde o dia 1 (público jovem/TikTok usa muito dark mode à noite)
- **Micro-interações:** confetti/animação leve ao completar a lista de compras ou bater uma meta de poupança — reforço positivo leve, não exagerado

---

## 15. Riscos do projeto

| Risco | Impacto | Mitigação |
|---|---|---|
| Dados de preços desatualizados/errados | Alto — mina a confiança, base de todo o produto | Fase 1 manual + disclaimers claros + fase de crowdsourcing com moderação (secção 10) |
| Scraping gerar bloqueio/cease-and-desist de supermercados | Médio-alto | Validar termos de cada site com advogado antes de escalar; preferir folhetos públicos e input manual no MVP |
| Custo de aquisição (TikTok Ads) acima do LTV | Alto | Funil <60s até ao valor, testar copy/criativos rápido, medir payback period desde a v1.0 com MMP (AppsFlyer/Adjust) |
| Apple/Google rejeitarem por causa de paywall agressivo ou claims de saúde | Médio | Seguir guidelines de subscrição da Apple/Google à risca, nunca prometer resultados de saúde ("perde peso garantido"), disclaimer de que não substitui acompanhamento médico |
| IA sugerir receita perigosa para alérgico | Alto (segurança) | Nunca confiar cegamente na IA — validação determinística pós-geração que filtra por alergias/restrições antes de mostrar qualquer receita (ver secção sobre IA) |
| Churn alto (comum em apps de subscrição lifestyle) | Alto | Investir cedo em retenção (notificações, histórico de poupança, favoritos) já na V1.1 |
| Dependência de fornecedores (Supabase, RevenueCat) | Baixo-médio | Schema em Postgres standard via Prisma = portável; RevenueCat é troca de SDK, não de dados |

---

## 16. Como reduzir complexidade no MVP

- **Nada de IA em produção no MVP** — o plano semanal é gerado por um algoritmo de regras (filtra por alergia/dieta/equipamento → pontua por objetivo/histórico → seleciona evitando repetição). Mais barato, mais previsível, sem risco de alergia.
- **Preços "quase estáticos"** — atualização manual semanal/quinzenal em vez de pipeline automático. Aceitar que o MVP não é "em tempo real".
- **Sem comparação "split multi-loja" no MVP** — só "qual supermercado único é mais barato para a lista toda" e "preço por produto". O algoritmo de otimização combinatória (dividir por lojas) fica para V2.
- **Sem crowdsourcing no MVP** — exige moderação e massa crítica de utilizadores que ainda não existe.
- **Painel admin mínimo** — formulários CRUD simples (mesmo que feios), sem workflows sofisticados.
- **Biblioteca de receitas pequena mas bem curada** (150-250) em vez de milhares — qualidade e fotos boas importam mais que quantidade para conversão.

---

## 17. Estimativa de esforço por fase

*(Assumindo 1 developer full-stack full-time + apoio pontual de design; ajustar conforme equipa real.)*

| Fase | Esforço estimado | Entregáveis |
|---|---|---|
| Setup + design system + arquitetura | 1-2 semanas | Repo, CI, tema, navegação, backend base |
| Onboarding + perfil alimentar | 1,5-2 semanas | Todos os ecrãs de onboarding + persistência |
| Motor de plano semanal (regras) + biblioteca de receitas | 2-3 semanas | Algoritmo + seed de 150-250 receitas (curadoria de conteúdo é o maior consumidor de tempo aqui) |
| Lista de compras + agregação | 1 semana | Geração automática + edição manual |
| Preços + comparação básica | 2 semanas | Carregamento manual de ~300 produtos × 8 supermercados + UI de comparação |
| Subscrição (RevenueCat) + paywall | 1-1,5 semanas | Paywalls, entitlements, testes sandbox iOS/Android |
| Analytics + attribution (MMP) | 3-5 dias | Eventos de funil, ligação TikTok Ads |
| Painel admin mínimo | 1 semana | CRUD receitas/produtos/preços |
| QA + submissão às lojas | 1-1,5 semanas | Guidelines Apple/Google, screenshots, textos de loja |
| **Total MVP** | **≈ 10-14 semanas** (2,5-3,5 meses) | v1.0 pronta a receber tráfego pago |

O maior "custo escondido" não é código — é **curadoria de conteúdo** (receitas com fotos boas + dados nutricionais + preços de ~300 produtos). Vale a pena orçamentar um freelancer de nutrição/copywriting em paralelo ao developer.

---

## 18. Perguntas críticas a responder antes de desenvolver

1. Vais desenvolver sozinho ou com equipa (design, conteúdo/nutrição, dev)? Isto muda o roadmap de 3 para potencialmente 6+ meses.
2. Tens orçamento para curadoria de conteúdo (fotos de receitas, dados nutricionais, recolha inicial de preços) ou isso também é feito por ti?
3. Qual é o orçamento inicial de TikTok Ads para teste (afeta quanto podes gastar antes de saber se o CAC compensa)?
4. Vais recolher os preços manualmente tu mesmo no lançamento, ou precisas de contratar alguém para isso semanalmente?
5. Preço de subscrição: já tens uma hipótese de quanto o mercado português está disposto a pagar, ou queres testar a partir de benchmarks (5-8€/mês)?
6. Queres lançar em Portugal apenas, ou simultaneamente PT+ES (Mercadona/Lidl/Aldi já cobrem ambos)?
7. Tens (ou vais criar) conta de developer Apple (99$/ano) e Google Play (25$ único)? Necessárias antes de qualquer submissão.
8. Algum dos supermercados-alvo já demonstrou abertura a parcerias (mesmo informal), ou partimos do zero nesse capítulo?
9. Vais tratar da política de privacidade/termos com apoio jurídico (recomendado, dado que há dados de saúde/alergias — categoria sensível em RGPD)?
10. Nome/marca: aceitas a proposta "Cabaz" ou preferes gerar mais opções antes de reservar domínio/redes sociais?

---

## 19. Sugestões para tornar a app mais viciante, útil e rentável

- **Poupança acumulada sempre visível** — como um "saldo" que só cresce, efeito psicológico parecido com apps de fitness que mostram streak
- **Notificação de domingo à noite** ("Já pensaste no jantar de 2ª?") — momento em que as pessoas realmente pensam nisto
- **Comparação "sem app vs. com app"** mensal — reforça o motivo de continuar a pagar, é a melhor defesa contra churn
- **Streaks leves** ("3 semanas seguidas a planear") sem exagerar em gamificação — o público-alvo quer praticidade, não um jogo
- **Partilha social do resultado** ("Poupei 42€ este mês com o Cabaz") — mecanismo de growth orgânico gratuito, muito alinhado com a estética TikTok
- **Referral simples** (convida um amigo, ambos ganham 1 mês grátis) — baixo custo de implementação, alto potencial em público jovem
- **Conteúdo evergreen para TikTok orgânico** — a própria app pode gerar clips automáticos ("a tua receita da semana") partilháveis, reforçando o canal pago com orgânico

---

## 20. TikTok Ads — funil e otimização de conversão

**Funil:**
```
TikTok Ad (hook de 3s, poupança/receita visual)
   → Página da App Store/Play Store (screenshots focados em poupança + plano visual)
      → Instalação
         → Onboarding (<90s)
            → Geração do primeiro plano (<5s de loading percebido)
               → Reveal do plano + poupança estimada (momento "aha")
                  → Paywall #1
                     → Subscrição OU uso limitado grátis
```

**Recomendações de conversão:**
- Testar múltiplos criativos de TikTok com o **mesmo gancho de poupança** (números concretos convertem melhor que promessas vagas: "poupei 38€" > "poupa dinheiro")
- Screenshots da loja devem mostrar o **número de poupança** e o **plano semanal visual**, não ecrãs de configurações
- Onboarding deve funcionar **sem login obrigatório** (login só é pedido depois do primeiro valor, idealmente só no momento do paywall) — reduz fricção brutal no topo do funil
- Deep link do anúncio direto para o onboarding (não para a home) via MMP, para manter continuidade da promessa do anúncio
- Pós-instalação, o primeiro ecrã deve **repetir a promessa exata do anúncio** que o utilizador clicou (matching de mensagem = maior conversão)

**Retenção pós-conversão:**
- E-mail/push de boas-vindas com a poupança da primeira semana
- Se o utilizador não abrir a app em 3 dias, notificação de re-engajamento com um lembrete específico (não genérico): "O teu plano da semana ainda está à espera"

---

## 21. Requisitos legais e de segurança

- **RGPD:** dados alimentares/alergias são dados de saúde (categoria especial no RGPD) — exigem **consentimento explícito e granular**, não pode ser um checkbox genérico de termos. Política de privacidade tem de listar especificamente o uso destes dados.
- **Disclaimer obrigatório e visível:** "Esta app não substitui acompanhamento médico ou nutricional profissional" — mostrar no onboarding (objetivo/alergias) e no rodapé de receitas com claims de saúde.
- **Preços:** disclaimer permanente de que os preços são estimados/podem variar e devem ser confirmados na loja — reduz risco de reclamação por "a app disse que era mais barato".
- **Direito ao esquecimento:** apagar conta deve remover ou anonimizar todos os dados pessoais, incluindo histórico de alergias/preferências.
- **Consentimento de notificações** separado do consentimento de dados alimentares (não empacotar tudo num único "aceitar tudo").
- **Segurança:** encriptar dados sensíveis em repouso, nunca logar preferências/alergias em logs de aplicação em texto simples, RLS (row-level security) no Postgres/Supabase para garantir que um utilizador nunca acede a dados de outro.
- **Scraping (se e quando usado):** revisão jurídica dos Termos de Uso de cada site de supermercado antes de qualquer automatização — este é o ponto legal mais sensível de todo o produto (secção 10).
- **Apple/Google guidelines de subscrição:** cumprir obrigatoriamente as regras de "clear pricing", cancelamento fácil, e não usar dark patterns no paywall (a Apple rejeita ativamente por isto).

---

## 22. IA dentro da aplicação — uso controlado

A IA (LLM) é útil mas **nunca é a única linha de defesa** para segurança alimentar. Arquitetura recomendada:

1. **Geração do plano:** motor de regras determinístico filtra primeiro por alergias/restrições/equipamento (hard constraints, nunca negociáveis) → dentro do conjunto já seguro, a IA (ou um scoring por regras) personaliza por objetivo/histórico/gosto.
2. **Toda a sugestão gerada por IA passa por um validador determinístico pós-geração** que rejeita qualquer receita/substituição que contenha um alergénio do utilizador — mesmo que a IA "garanta" que não contém. Nunca confiar no output do modelo sozinho para segurança.
3. Casos de uso de IA mais seguros para começar: **explicar receitas em linguagem simples**, **sugerir substituições dentro de uma lista pré-aprovada**, **gerar variações de copy/notificações** — usos de baixo risco, alto valor percebido.
3. Casos de uso a evitar até haver validação robusta: **criar receitas 100% novas via IA sem revisão humana** — risco de combinações perigosas (ex.: interações alimentares, quantidades erradas) até haver um processo de validação de conteúdo maduro.

---

## 23. Resumo executivo de decisões tomadas neste documento

Para evitar re-discutir o óbvio em cada sessão de trabalho, ficam registadas as decisões já tomadas (mudáveis, mas são o ponto de partida):

- Nome de trabalho: **Cabaz**
- Stack: React Native + Expo + TypeScript / Node.js + Fastify / PostgreSQL + Prisma / Supabase / RevenueCat
- MVP sem IA em produção, sem scraping automatizado, sem crowdsourcing
- Preços: base própria com ~300 produtos × 8 supermercados, atualização manual periódica, sempre com disclaimer
- Paywall: mostrar 1º plano + poupança antes de qualquer bloqueio
- Mercado: Portugal primeiro, arquitetura pronta para multi-país desde o dia 1
