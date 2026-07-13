export type Goal =
  | "poupar_dinheiro"
  | "comer_saudavel"
  | "ganhar_massa_muscular"
  | "perder_peso"
  | "poupar_tempo"
  | "comer_familia"
  | "reduzir_desperdicio";

export type DietType =
  | "tradicional"
  | "saudavel"
  | "proteica"
  | "vegetariana"
  | "vegan"
  | "low_carb"
  | "mediterranica"
  | "economica"
  | "sem_gluten"
  | "sem_lactose"
  | "rapida_simples";

export type Allergy =
  | "lactose"
  | "gluten"
  | "frutos_secos"
  | "marisco"
  | "ovo"
  | "soja"
  | "peixe"
  | "outras";

export type Equipment =
  | "fogao"
  | "forno"
  | "microondas"
  | "airfryer"
  | "bimby"
  | "liquidificadora"
  | "grelhador"
  | "torradeira"
  | "panela_pressao";

export type MealType = "pequeno_almoco" | "almoco" | "jantar" | "snack";

export type CookTime = 10 | 20 | 30 | 45;

export type SupermarketId =
  | "continente"
  | "pingo_doce"
  | "lidl"
  | "auchan"
  | "mercadona"
  | "intermarche"
  | "aldi"
  | "minipreco";

export interface Supermarket {
  id: SupermarketId;
  name: string;
  color: string;
}

export interface UserPreferences {
  householdSize: number;
  mealsPerDay: MealType[];
  daysPerWeek: number;
  goal: Goal;
  dietTypes: DietType[];
  allergies: Allergy[];
  dislikedIngredients: string[];
  likedIngredients: string[];
  cookTime: CookTime;
  equipment: Equipment[];
  supermarkets: SupermarketId[];
  weeklyBudget: number;
  recipeStylePriorities: Array<"baratas" | "rapidas" | "saudaveis" | "variadas" | "proteicas" | "familiares" | "simples">;
}

export interface Ingredient {
  id: string;
  name: string;
  category:
    | "fruta_legumes"
    | "carne_peixe"
    | "laticinios"
    | "mercearia"
    | "congelados"
    | "bebidas"
    | "outros";
  defaultUnit: "g" | "kg" | "ml" | "l" | "un";
}

export interface RecipeIngredient {
  ingredientId: string;
  quantity: number;
  unit: Ingredient["defaultUnit"];
}

export interface Recipe {
  id: string;
  name: string;
  imageEmoji: string;
  imageUrl?: string;
  mealType: MealType;
  prepMinutes: number;
  difficulty: "facil" | "medio" | "dificil";
  servings: number;
  costEstimate: number;
  calories: number;
  proteinG: number;
  carbsG?: number;
  fatG?: number;
  dietTags: DietType[];
  allergens: Allergy[];
  equipment: Equipment[];
  ingredients: RecipeIngredient[];
  steps: string[];
  substitutions?: Array<{ originalIngredientId: string; substituteName: string; reason: string }>;
  labels: string[];
}

export interface Product {
  id: string;
  ingredientId: string;
  name: string;
  brand: string;
  packageSize: string;
}

export interface ProductPrice {
  productId: string;
  supermarketId: SupermarketId;
  price: number;
  pricePerUnit: string;
  promo?: boolean;
  updatedAt: string;
}

export interface MealPlanItem {
  dayIndex: number; // 0 = Monday
  mealType: MealType;
  recipeId: string;
}

export interface MealPlan {
  weekStartDate: string;
  items: MealPlanItem[];
}

export interface ShoppingListItem {
  ingredientId: string;
  quantity: number;
  unit: Ingredient["defaultUnit"];
  category: Ingredient["category"];
  ownedAtHome: boolean;
  manuallyAdded?: boolean;
}

export interface SavingsSummary {
  monthLabel: string;
  amountSaved: number;
}
