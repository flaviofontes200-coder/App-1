import { Recipe } from "@/types/models";

export const RECIPES: Recipe[] = [
  {
    "id": "al_frango_arroz_brocolos",
    "name": "Frango com arroz e brócolos",
    "imageEmoji": "🍗",
    "mealType": "almoco",
    "prepMinutes": 25,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 3.2,
    "calories": 520,
    "proteinG": 42,
    "carbsG": 55,
    "fatG": 10,
    "dietTags": [
      "saudavel",
      "proteica",
      "mediterranica"
    ],
    "allergens": [],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "frango_peito",
        "quantity": 300,
        "unit": "g"
      },
      {
        "ingredientId": "arroz",
        "quantity": 200,
        "unit": "g"
      },
      {
        "ingredientId": "brocolos",
        "quantity": 0.3,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 20,
        "unit": "ml"
      }
    ],
    "steps": [
      "Coze o arroz em água com sal.",
      "Tempera e grelha o peito de frango em cubos.",
      "Coze os brócolos no vapor 6-8 min.",
      "Junta tudo com um fio de azeite."
    ],
    "labels": [
      "proteica",
      "económica",
      "rápida"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_frango_arroz_brocolos.png"
  },
  {
    "id": "al_salada_frango_grelhado",
    "name": "Salada de frango grelhado",
    "imageEmoji": "🥗",
    "mealType": "almoco",
    "prepMinutes": 15,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 2.4,
    "calories": 380,
    "proteinG": 34,
    "carbsG": 12,
    "fatG": 20,
    "dietTags": [
      "saudavel",
      "proteica",
      "low_carb",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [
      "grelhador",
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "frango_peito",
        "quantity": 150,
        "unit": "g"
      },
      {
        "ingredientId": "alface",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "tomate",
        "quantity": 0.15,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Grelha o frango temperado.",
      "Corta a salada e o tomate.",
      "Junta tudo com azeite."
    ],
    "labels": [
      "proteica",
      "sem glúten",
      "rápida"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_salada_frango_grelhado.png"
  },
  {
    "id": "al_bowl_quinoa_frango",
    "name": "Bowl de quinoa com frango e legumes",
    "imageEmoji": "🍲",
    "mealType": "almoco",
    "prepMinutes": 25,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 3.4,
    "calories": 460,
    "proteinG": 38,
    "carbsG": 42,
    "fatG": 13,
    "dietTags": [
      "saudavel",
      "proteica",
      "sem_gluten",
      "mediterranica"
    ],
    "allergens": [],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "quinoa",
        "quantity": 150,
        "unit": "g"
      },
      {
        "ingredientId": "frango_peito",
        "quantity": 250,
        "unit": "g"
      },
      {
        "ingredientId": "pimento_vermelho",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "abacate",
        "quantity": 0.5,
        "unit": "un"
      }
    ],
    "steps": [
      "Coze a quinoa conforme instruções.",
      "Grelha o frango temperado e corta em tiras.",
      "Corta o pimento e o abacate em fatias.",
      "Monta o bowl com todos os elementos."
    ],
    "labels": [
      "bowl",
      "alta proteína"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_bowl_quinoa_frango.png"
  },
  {
    "id": "al_salmao_grelhado_brocolos",
    "name": "Salmão grelhado com brócolos",
    "imageEmoji": "🐟",
    "mealType": "almoco",
    "prepMinutes": 20,
    "difficulty": "medio",
    "servings": 2,
    "costEstimate": 5.8,
    "calories": 480,
    "proteinG": 36,
    "carbsG": 10,
    "fatG": 30,
    "dietTags": [
      "saudavel",
      "proteica",
      "low_carb",
      "mediterranica",
      "sem_gluten"
    ],
    "allergens": [
      "peixe"
    ],
    "equipment": [
      "fogao",
      "grelhador"
    ],
    "ingredients": [
      {
        "ingredientId": "salmao",
        "quantity": 300,
        "unit": "g"
      },
      {
        "ingredientId": "brocolos",
        "quantity": 0.3,
        "unit": "kg"
      },
      {
        "ingredientId": "limao",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "azeite",
        "quantity": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Tempera o salmão com sal, limão e azeite.",
      "Grelha 4 minutos de cada lado.",
      "Coze os brócolos no vapor.",
      "Serve com um fio de azeite."
    ],
    "labels": [
      "ómega-3",
      "proteica"
    ],
    "substitutions": [
      {
        "originalIngredientId": "salmao",
        "substituteName": "Pescada",
        "reason": "opção mais económica"
      }
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_salmao_grelhado_brocolos.png"
  },
  {
    "id": "al_salada_salmao_abacate",
    "name": "Salada de salmão e abacate",
    "imageEmoji": "🥑",
    "mealType": "almoco",
    "prepMinutes": 15,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 4.2,
    "calories": 420,
    "proteinG": 28,
    "carbsG": 10,
    "fatG": 30,
    "dietTags": [
      "saudavel",
      "proteica",
      "low_carb",
      "sem_gluten"
    ],
    "allergens": [
      "peixe"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "salmao",
        "quantity": 150,
        "unit": "g"
      },
      {
        "ingredientId": "abacate",
        "quantity": 0.5,
        "unit": "un"
      },
      {
        "ingredientId": "rucula",
        "quantity": 30,
        "unit": "g"
      },
      {
        "ingredientId": "limao",
        "quantity": 0.5,
        "unit": "un"
      }
    ],
    "steps": [
      "Grelha o salmão temperado.",
      "Corta o abacate em fatias.",
      "Monta a salada com a rúcula.",
      "Termina com sumo de limão."
    ],
    "labels": [
      "gourmet",
      "ómega-3"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_salada_salmao_abacate.png"
  },
  {
    "id": "al_frango_batata_doce",
    "name": "Peito de frango grelhado com batata-doce",
    "imageEmoji": "🍠",
    "mealType": "almoco",
    "prepMinutes": 30,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 3,
    "calories": 440,
    "proteinG": 40,
    "carbsG": 38,
    "fatG": 9,
    "dietTags": [
      "proteica",
      "saudavel",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [
      "forno",
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "frango_peito",
        "quantity": 300,
        "unit": "g"
      },
      {
        "ingredientId": "batata_doce",
        "quantity": 0.4,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Corta a batata-doce em cunhas e assa no forno 25 min a 200ºC.",
      "Grelha o frango temperado.",
      "Serve o frango com a batata-doce.",
      "Regue com azeite."
    ],
    "labels": [
      "proteica",
      "pós-treino"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_frango_batata_doce.png"
  },
  {
    "id": "al_bowl_atum_quinoa",
    "name": "Bowl proteico de atum e quinoa",
    "imageEmoji": "🥣",
    "mealType": "almoco",
    "prepMinutes": 20,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 2.6,
    "calories": 420,
    "proteinG": 30,
    "carbsG": 40,
    "fatG": 12,
    "dietTags": [
      "proteica",
      "saudavel",
      "sem_gluten"
    ],
    "allergens": [
      "peixe"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "quinoa",
        "quantity": 100,
        "unit": "g"
      },
      {
        "ingredientId": "atum_lata",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "milho",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "tomate_cherry",
        "quantity": 80,
        "unit": "g"
      }
    ],
    "steps": [
      "Coze a quinoa.",
      "Escorre o atum.",
      "Junta o milho e os tomates cherry cortados.",
      "Mistura tudo num bowl."
    ],
    "labels": [
      "bowl",
      "proteica"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_bowl_atum_quinoa.png"
  },
  {
    "id": "al_wrap_frango_queijo",
    "name": "Wrap proteico de frango e queijo",
    "imageEmoji": "🌯",
    "mealType": "almoco",
    "prepMinutes": 15,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 2.8,
    "calories": 420,
    "proteinG": 36,
    "carbsG": 30,
    "fatG": 16,
    "dietTags": [
      "proteica",
      "rapida_simples"
    ],
    "allergens": [
      "gluten",
      "lactose"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "frango_peito",
        "quantity": 150,
        "unit": "g"
      },
      {
        "ingredientId": "queijo_fatiado",
        "quantity": 25,
        "unit": "g"
      },
      {
        "ingredientId": "pao_forma",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "alface",
        "quantity": 0.3,
        "unit": "un"
      }
    ],
    "steps": [
      "Grelha o frango e corta em tiras.",
      "Aquece uma tortilha ou usa pão amassado.",
      "Recheia com frango, queijo e alface.",
      "Enrola bem apertado."
    ],
    "labels": [
      "proteica",
      "fácil de levar"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_wrap_frango_queijo.png"
  },
  {
    "id": "al_lombo_batata_doce_pure",
    "name": "Lombo de porco grelhado com puré de batata-doce",
    "imageEmoji": "🍖",
    "mealType": "almoco",
    "prepMinutes": 30,
    "difficulty": "medio",
    "servings": 2,
    "costEstimate": 3.6,
    "calories": 460,
    "proteinG": 38,
    "carbsG": 36,
    "fatG": 14,
    "dietTags": [
      "proteica",
      "saudavel",
      "sem_gluten"
    ],
    "allergens": [
      "lactose"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "lombo_de_porco",
        "quantity": 300,
        "unit": "g"
      },
      {
        "ingredientId": "batata_doce",
        "quantity": 0.4,
        "unit": "kg"
      },
      {
        "ingredientId": "manteiga",
        "quantity": 10,
        "unit": "g"
      }
    ],
    "steps": [
      "Grelha o lombo temperado até dourar.",
      "Coze a batata-doce e esmaga com manteiga.",
      "Deixa repousar a carne 3 minutos antes de cortar.",
      "Serve com o puré."
    ],
    "labels": [
      "proteica",
      "reconfortante"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_lombo_batata_doce_pure.png"
  },
  {
    "id": "al_bacalhau_grao_bico",
    "name": "Bacalhau com grão-de-bico",
    "imageEmoji": "🐟",
    "mealType": "almoco",
    "prepMinutes": 35,
    "difficulty": "medio",
    "servings": 2,
    "costEstimate": 4.4,
    "calories": 420,
    "proteinG": 38,
    "carbsG": 32,
    "fatG": 12,
    "dietTags": [
      "tradicional",
      "proteica",
      "saudavel",
      "sem_gluten"
    ],
    "allergens": [
      "peixe"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "bacalhau",
        "quantity": 300,
        "unit": "g"
      },
      {
        "ingredientId": "grao_de_bico_lata",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "cebola",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 20,
        "unit": "ml"
      }
    ],
    "steps": [
      "Coze o bacalhau demolhado 10 minutos.",
      "Refoga a cebola no azeite.",
      "Junta o grão-de-bico escorrido e o bacalhau desfiado.",
      "Deixa apurar 10 minutos."
    ],
    "labels": [
      "tradicional",
      "proteica"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_bacalhau_grao_bico.png"
  },
  {
    "id": "al_dourada_assada_legumes",
    "name": "Dourada assada com legumes",
    "imageEmoji": "🐟",
    "mealType": "almoco",
    "prepMinutes": 35,
    "difficulty": "medio",
    "servings": 2,
    "costEstimate": 5.2,
    "calories": 380,
    "proteinG": 34,
    "carbsG": 18,
    "fatG": 16,
    "dietTags": [
      "saudavel",
      "proteica",
      "mediterranica",
      "sem_gluten"
    ],
    "allergens": [
      "peixe"
    ],
    "equipment": [
      "forno"
    ],
    "ingredients": [
      {
        "ingredientId": "dourada",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "batata",
        "quantity": 0.3,
        "unit": "kg"
      },
      {
        "ingredientId": "pimento_vermelho",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "azeite",
        "quantity": 20,
        "unit": "ml"
      }
    ],
    "steps": [
      "Corta a batata e o pimento em rodelas.",
      "Coloca no tabuleiro com a dourada por cima.",
      "Rega com azeite e tempera.",
      "Assa 25 min a 200ºC."
    ],
    "labels": [
      "mediterrânica",
      "forno"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_dourada_assada_legumes.png"
  },
  {
    "id": "al_robalo_grelhado_batata",
    "name": "Robalo grelhado com batata cozida",
    "imageEmoji": "🐟",
    "mealType": "almoco",
    "prepMinutes": 25,
    "difficulty": "medio",
    "servings": 2,
    "costEstimate": 5.6,
    "calories": 360,
    "proteinG": 32,
    "carbsG": 28,
    "fatG": 10,
    "dietTags": [
      "saudavel",
      "proteica",
      "sem_gluten"
    ],
    "allergens": [
      "peixe"
    ],
    "equipment": [
      "fogao",
      "grelhador"
    ],
    "ingredients": [
      {
        "ingredientId": "robalo",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "batata",
        "quantity": 0.4,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Coze a batata com casca.",
      "Grelha o robalo temperado 4 min de cada lado.",
      "Serve com a batata e um fio de azeite."
    ],
    "labels": [
      "proteica",
      "leve"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_robalo_grelhado_batata.png"
  },
  {
    "id": "al_camarao_courgette",
    "name": "Camarão salteado com courgette",
    "imageEmoji": "🍤",
    "mealType": "almoco",
    "prepMinutes": 15,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 4.8,
    "calories": 280,
    "proteinG": 26,
    "carbsG": 8,
    "fatG": 14,
    "dietTags": [
      "proteica",
      "low_carb",
      "saudavel",
      "sem_gluten"
    ],
    "allergens": [
      "marisco"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "camarao",
        "quantity": 250,
        "unit": "g"
      },
      {
        "ingredientId": "courgette",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "alho",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "azeite",
        "quantity": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Salteia o alho picado no azeite.",
      "Junta a courgette em meias-luas.",
      "Adiciona o camarão e cozinha 3-4 minutos.",
      "Tempera e serve de imediato."
    ],
    "labels": [
      "rápida",
      "low carb"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_camarao_courgette.png"
  },
  {
    "id": "al_bowl_tofu_quinoa",
    "name": "Bowl de tofu grelhado com quinoa",
    "imageEmoji": "🍱",
    "mealType": "almoco",
    "prepMinutes": 20,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 2.6,
    "calories": 380,
    "proteinG": 22,
    "carbsG": 42,
    "fatG": 12,
    "dietTags": [
      "vegan",
      "vegetariana",
      "proteica",
      "saudavel",
      "sem_gluten",
      "sem_lactose"
    ],
    "allergens": [
      "soja"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "tofu",
        "quantity": 200,
        "unit": "g"
      },
      {
        "ingredientId": "quinoa",
        "quantity": 150,
        "unit": "g"
      },
      {
        "ingredientId": "cenoura",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Corta o tofu em cubos e grelha até dourar.",
      "Coze a quinoa.",
      "Raspa a cenoura em tiras finas.",
      "Monta o bowl com todos os elementos."
    ],
    "labels": [
      "vegan",
      "proteica"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_bowl_tofu_quinoa.png"
  },
  {
    "id": "al_frango_estufado_cogumelos",
    "name": "Frango estufado com cogumelos",
    "imageEmoji": "🍄",
    "mealType": "almoco",
    "prepMinutes": 35,
    "difficulty": "medio",
    "servings": 2,
    "costEstimate": 3.3,
    "calories": 420,
    "proteinG": 38,
    "carbsG": 14,
    "fatG": 22,
    "dietTags": [
      "proteica",
      "saudavel",
      "low_carb",
      "sem_gluten"
    ],
    "allergens": [
      "lactose"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "frango_coxa",
        "quantity": 300,
        "unit": "g"
      },
      {
        "ingredientId": "cogumelos",
        "quantity": 150,
        "unit": "g"
      },
      {
        "ingredientId": "natas",
        "quantity": 100,
        "unit": "ml"
      },
      {
        "ingredientId": "cebola",
        "quantity": 0.1,
        "unit": "kg"
      }
    ],
    "steps": [
      "Cora o frango numa frigideira.",
      "Junta a cebola e os cogumelos e deixa cozinhar.",
      "Adiciona as natas e deixa apurar 10 minutos.",
      "Serve com arroz ou batata."
    ],
    "labels": [
      "cremoso",
      "proteica"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_frango_estufado_cogumelos.png"
  },
  {
    "id": "al_salada_grao_atum_proteica",
    "name": "Salada de grão e atum proteica",
    "imageEmoji": "🥗",
    "mealType": "almoco",
    "prepMinutes": 10,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 2,
    "calories": 360,
    "proteinG": 28,
    "carbsG": 34,
    "fatG": 10,
    "dietTags": [
      "proteica",
      "saudavel",
      "economica",
      "sem_gluten"
    ],
    "allergens": [
      "peixe"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "grao_de_bico_lata",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "atum_lata",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "tomate",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Escorre o grão e o atum.",
      "Corta o tomate em cubos.",
      "Mistura tudo com azeite e sal.",
      "Serve fresco."
    ],
    "labels": [
      "sem cozinhar",
      "proteica"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_salada_grao_atum_proteica.png"
  },
  {
    "id": "al_espetadas_frango_pimentos",
    "name": "Espetadas de frango com pimentos",
    "imageEmoji": "🍢",
    "mealType": "almoco",
    "prepMinutes": 25,
    "difficulty": "medio",
    "servings": 2,
    "costEstimate": 3.1,
    "calories": 340,
    "proteinG": 36,
    "carbsG": 14,
    "fatG": 12,
    "dietTags": [
      "proteica",
      "saudavel",
      "low_carb",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [
      "grelhador",
      "forno"
    ],
    "ingredients": [
      {
        "ingredientId": "frango_peito",
        "quantity": 300,
        "unit": "g"
      },
      {
        "ingredientId": "pimento_vermelho",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "pimento_verde",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "azeite",
        "quantity": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Corta o frango e os pimentos em cubos.",
      "Monta as espetadas alternando frango e pimento.",
      "Grelha 12-15 minutos, virando a meio.",
      "Regue com azeite antes de servir."
    ],
    "labels": [
      "grelhados",
      "verão"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_espetadas_frango_pimentos.png"
  },
  {
    "id": "al_carne_peru_legumes",
    "name": "Carne picada de peru com legumes salteados",
    "imageEmoji": "🥘",
    "mealType": "almoco",
    "prepMinutes": 20,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 2.9,
    "calories": 360,
    "proteinG": 32,
    "carbsG": 16,
    "fatG": 16,
    "dietTags": [
      "proteica",
      "low_carb",
      "saudavel",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "carne_picada_peru",
        "quantity": 300,
        "unit": "g"
      },
      {
        "ingredientId": "courgette",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "pimento_vermelho",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "azeite",
        "quantity": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Cozinha a carne picada numa frigideira até dourar.",
      "Junta os legumes cortados em cubos.",
      "Salteia 8-10 minutos.",
      "Tempera e serve."
    ],
    "labels": [
      "low carb",
      "rápida"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_carne_peru_legumes.png"
  },
  {
    "id": "al_peru_grelhado_salada_mediterranica",
    "name": "Peito de peru grelhado com salada mediterrânica",
    "imageEmoji": "🥙",
    "mealType": "almoco",
    "prepMinutes": 18,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 2.7,
    "calories": 340,
    "proteinG": 34,
    "carbsG": 14,
    "fatG": 14,
    "dietTags": [
      "proteica",
      "saudavel",
      "mediterranica",
      "low_carb",
      "sem_gluten"
    ],
    "allergens": [
      "lactose"
    ],
    "equipment": [
      "fogao",
      "grelhador"
    ],
    "ingredients": [
      {
        "ingredientId": "peru_fatiado",
        "quantity": 150,
        "unit": "g"
      },
      {
        "ingredientId": "pepino",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "tomate",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "queijo_feta",
        "quantity": 30,
        "unit": "g"
      }
    ],
    "steps": [
      "Grelha o peru até dourar.",
      "Corta o pepino e o tomate em cubos.",
      "Junta o queijo feta esfarelado.",
      "Regue com azeite e serve."
    ],
    "labels": [
      "mediterrânica",
      "leve"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_peru_grelhado_salada_mediterranica.png"
  },
  {
    "id": "al_frittata_legumes",
    "name": "Frittata de forno com legumes",
    "imageEmoji": "🍳",
    "mealType": "almoco",
    "prepMinutes": 30,
    "difficulty": "medio",
    "servings": 3,
    "costEstimate": 2.4,
    "calories": 320,
    "proteinG": 20,
    "carbsG": 10,
    "fatG": 22,
    "dietTags": [
      "proteica",
      "saudavel",
      "low_carb",
      "sem_gluten",
      "vegetariana"
    ],
    "allergens": [
      "ovo",
      "lactose"
    ],
    "equipment": [
      "forno",
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "ovos",
        "quantity": 5,
        "unit": "un"
      },
      {
        "ingredientId": "espinafres",
        "quantity": 80,
        "unit": "g"
      },
      {
        "ingredientId": "queijo_fatiado",
        "quantity": 40,
        "unit": "g"
      },
      {
        "ingredientId": "cebola",
        "quantity": 0.1,
        "unit": "kg"
      }
    ],
    "steps": [
      "Refoga a cebola e os espinafres.",
      "Bate os ovos e tempera.",
      "Junta os legumes e o queijo aos ovos numa forma.",
      "Leva ao forno 20 min a 180ºC até solidificar."
    ],
    "labels": [
      "forno",
      "vegetariana"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_frittata_legumes.png"
  },
  {
    "id": "al_massa_atum_tomate",
    "name": "Massa com atum e tomate",
    "imageEmoji": "🍝",
    "mealType": "almoco",
    "prepMinutes": 18,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 2.1,
    "calories": 480,
    "proteinG": 26,
    "carbsG": 65,
    "fatG": 10,
    "dietTags": [
      "economica",
      "rapida_simples"
    ],
    "allergens": [
      "peixe",
      "gluten"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "massa_esparguete",
        "quantity": 250,
        "unit": "g"
      },
      {
        "ingredientId": "atum_lata",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "tomate",
        "quantity": 0.3,
        "unit": "kg"
      },
      {
        "ingredientId": "cebola",
        "quantity": 0.1,
        "unit": "kg"
      }
    ],
    "steps": [
      "Coze a massa em água com sal.",
      "Refoga a cebola picada e o tomate em cubos.",
      "Junta o atum escorrido e deixa apurar 5 min.",
      "Envolve com a massa escorrida."
    ],
    "labels": [
      "barata",
      "rápida"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_massa_atum_tomate.png"
  },
  {
    "id": "al_arroz_atum",
    "name": "Arroz de atum",
    "imageEmoji": "🍚",
    "mealType": "almoco",
    "prepMinutes": 25,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 1.9,
    "calories": 420,
    "proteinG": 22,
    "carbsG": 60,
    "fatG": 8,
    "dietTags": [
      "economica",
      "rapida_simples"
    ],
    "allergens": [
      "peixe"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "arroz",
        "quantity": 180,
        "unit": "g"
      },
      {
        "ingredientId": "atum_lata",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "tomate",
        "quantity": 0.2,
        "unit": "kg"
      },
      {
        "ingredientId": "cebola",
        "quantity": 0.08,
        "unit": "kg"
      }
    ],
    "steps": [
      "Refoga a cebola e o tomate num fio de azeite.",
      "Junta o arroz e envolve.",
      "Adiciona água a ferver e deixa cozinhar 15 min.",
      "Junta o atum nos últimos 3 minutos."
    ],
    "labels": [
      "barata",
      "tradicional"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_arroz_atum.png"
  },
  {
    "id": "al_empadao_atum",
    "name": "Empadão de atum",
    "imageEmoji": "🥘",
    "mealType": "almoco",
    "prepMinutes": 40,
    "difficulty": "medio",
    "servings": 4,
    "costEstimate": 2.3,
    "calories": 410,
    "proteinG": 20,
    "carbsG": 45,
    "fatG": 16,
    "dietTags": [
      "economica",
      "tradicional"
    ],
    "allergens": [
      "peixe",
      "lactose"
    ],
    "equipment": [
      "fogao",
      "forno"
    ],
    "ingredients": [
      {
        "ingredientId": "batata",
        "quantity": 0.8,
        "unit": "kg"
      },
      {
        "ingredientId": "atum_lata",
        "quantity": 3,
        "unit": "un"
      },
      {
        "ingredientId": "cebola",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "manteiga",
        "quantity": 20,
        "unit": "g"
      }
    ],
    "steps": [
      "Coze e esmaga a batata em puré com manteiga.",
      "Refoga a cebola e junta o atum escorrido.",
      "Coloca o recheio de atum numa travessa e cobre com o puré.",
      "Leva ao forno 15 min a gratinar."
    ],
    "labels": [
      "família",
      "tradicional"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_empadao_atum.png"
  },
  {
    "id": "al_sopa_legumes_feijao",
    "name": "Sopa de legumes com feijão",
    "imageEmoji": "🍲",
    "mealType": "almoco",
    "prepMinutes": 30,
    "difficulty": "facil",
    "servings": 4,
    "costEstimate": 1.2,
    "calories": 210,
    "proteinG": 9,
    "carbsG": 32,
    "fatG": 5,
    "dietTags": [
      "economica",
      "saudavel",
      "vegetariana",
      "vegan",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "cenoura",
        "quantity": 0.2,
        "unit": "kg"
      },
      {
        "ingredientId": "batata",
        "quantity": 0.3,
        "unit": "kg"
      },
      {
        "ingredientId": "couve_lombarda",
        "quantity": 0.2,
        "unit": "kg"
      },
      {
        "ingredientId": "feijao_lata",
        "quantity": 1,
        "unit": "un"
      }
    ],
    "steps": [
      "Coze a cenoura e a batata em água até amolecerem.",
      "Tritura parcialmente para engrossar.",
      "Junta a couve às tirinhas e o feijão.",
      "Deixa apurar mais 10 minutos."
    ],
    "labels": [
      "barata",
      "reconfortante"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_sopa_legumes_feijao.png"
  },
  {
    "id": "al_salada_grao_bico",
    "name": "Salada de grão-de-bico",
    "imageEmoji": "🥗",
    "mealType": "almoco",
    "prepMinutes": 12,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 1.6,
    "calories": 320,
    "proteinG": 13,
    "carbsG": 38,
    "fatG": 12,
    "dietTags": [
      "saudavel",
      "vegetariana",
      "vegan",
      "mediterranica",
      "rapida_simples",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "grao_de_bico_lata",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "tomate",
        "quantity": 0.2,
        "unit": "kg"
      },
      {
        "ingredientId": "pepino",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "azeite",
        "quantity": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Escorre e enxagua o grão-de-bico.",
      "Corta o tomate e o pepino em cubos.",
      "Mistura tudo com azeite, sal e sumo de limão.",
      "Serve fresco."
    ],
    "labels": [
      "sem cozinhar",
      "mediterrânica"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_salada_grao_bico.png"
  },
  {
    "id": "al_wrap_frango_alface",
    "name": "Wrap de frango e alface",
    "imageEmoji": "🌯",
    "mealType": "almoco",
    "prepMinutes": 15,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 2.4,
    "calories": 390,
    "proteinG": 32,
    "carbsG": 30,
    "fatG": 13,
    "dietTags": [
      "proteica",
      "rapida_simples"
    ],
    "allergens": [
      "gluten"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "frango_peito",
        "quantity": 120,
        "unit": "g"
      },
      {
        "ingredientId": "alface",
        "quantity": 0.5,
        "unit": "un"
      },
      {
        "ingredientId": "pao_forma",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "maionese",
        "quantity": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Grelha o frango temperado e corta em tiras.",
      "Aquece uma tortilha ou usa pão amassado.",
      "Recheia com o frango, alface e um fio de maionese.",
      "Enrola e serve."
    ],
    "labels": [
      "proteica",
      "fácil de levar"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_wrap_frango_alface.png"
  },
  {
    "id": "al_sandes_frango_grelhado",
    "name": "Sandes de frango grelhado",
    "imageEmoji": "🥪",
    "mealType": "almoco",
    "prepMinutes": 15,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 2.2,
    "calories": 400,
    "proteinG": 30,
    "carbsG": 35,
    "fatG": 12,
    "dietTags": [
      "proteica",
      "rapida_simples"
    ],
    "allergens": [
      "gluten"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "frango_peito",
        "quantity": 120,
        "unit": "g"
      },
      {
        "ingredientId": "pao_forma",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "alface",
        "quantity": 0.5,
        "unit": "un"
      },
      {
        "ingredientId": "tomate",
        "quantity": 0.1,
        "unit": "kg"
      }
    ],
    "steps": [
      "Grelha o frango temperado.",
      "Torra o pão levemente.",
      "Monta a sandes com alface e tomate.",
      "Corta ao meio e serve."
    ],
    "labels": [
      "proteica",
      "clássica"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_sandes_frango_grelhado.png"
  },
  {
    "id": "al_massa_brocolos_alho",
    "name": "Massa com brócolos e alho",
    "imageEmoji": "🥦",
    "mealType": "almoco",
    "prepMinutes": 20,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 1.5,
    "calories": 420,
    "proteinG": 15,
    "carbsG": 68,
    "fatG": 10,
    "dietTags": [
      "economica",
      "vegetariana",
      "mediterranica"
    ],
    "allergens": [
      "gluten"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "massa_penne",
        "quantity": 220,
        "unit": "g"
      },
      {
        "ingredientId": "brocolos",
        "quantity": 0.3,
        "unit": "kg"
      },
      {
        "ingredientId": "alho",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "azeite",
        "quantity": 20,
        "unit": "ml"
      },
      {
        "ingredientId": "parmesao",
        "quantity": 20,
        "unit": "g"
      }
    ],
    "steps": [
      "Coze a massa e os brócolos juntos.",
      "Alourar o alho laminado no azeite.",
      "Escorre a massa e os brócolos, junta ao alho.",
      "Termina com parmesão ralado."
    ],
    "labels": [
      "barata",
      "vegetariana"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_massa_brocolos_alho.png"
  },
  {
    "id": "al_arroz_frango_simples",
    "name": "Arroz de frango simples",
    "imageEmoji": "🍗",
    "mealType": "almoco",
    "prepMinutes": 30,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 2.6,
    "calories": 460,
    "proteinG": 32,
    "carbsG": 55,
    "fatG": 9,
    "dietTags": [
      "economica",
      "proteica",
      "tradicional"
    ],
    "allergens": [],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "frango_coxa",
        "quantity": 300,
        "unit": "g"
      },
      {
        "ingredientId": "arroz",
        "quantity": 180,
        "unit": "g"
      },
      {
        "ingredientId": "cebola",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "tomate",
        "quantity": 0.15,
        "unit": "kg"
      }
    ],
    "steps": [
      "Cozinha o frango com a cebola e o tomate num tacho.",
      "Junta água e deixa apurar 15 minutos.",
      "Adiciona o arroz e deixa cozinhar mais 15 minutos.",
      "Retifica os temperos e serve."
    ],
    "labels": [
      "tradicional",
      "reconfortante"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_arroz_frango_simples.png"
  },
  {
    "id": "al_feijoada_legumes",
    "name": "Feijoada de legumes",
    "imageEmoji": "🥘",
    "mealType": "almoco",
    "prepMinutes": 30,
    "difficulty": "medio",
    "servings": 3,
    "costEstimate": 2.6,
    "calories": 410,
    "proteinG": 16,
    "carbsG": 55,
    "fatG": 10,
    "dietTags": [
      "vegetariana",
      "economica",
      "vegan"
    ],
    "allergens": [],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "feijao_lata",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "cebola",
        "quantity": 0.15,
        "unit": "kg"
      },
      {
        "ingredientId": "tomate",
        "quantity": 0.2,
        "unit": "kg"
      },
      {
        "ingredientId": "espinafres",
        "quantity": 100,
        "unit": "g"
      }
    ],
    "steps": [
      "Refoga a cebola e o tomate.",
      "Junta o feijão e deixa apurar 15 min.",
      "Envolve os espinafres no fim.",
      "Serve com arroz branco à parte."
    ],
    "labels": [
      "barata",
      "vegetariana"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_feijoada_legumes.png"
  },
  {
    "id": "al_lentilhas_estufadas",
    "name": "Lentilhas estufadas",
    "imageEmoji": "🍛",
    "mealType": "almoco",
    "prepMinutes": 35,
    "difficulty": "facil",
    "servings": 3,
    "costEstimate": 1.7,
    "calories": 340,
    "proteinG": 18,
    "carbsG": 48,
    "fatG": 6,
    "dietTags": [
      "vegetariana",
      "vegan",
      "economica",
      "saudavel",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "lentilhas",
        "quantity": 200,
        "unit": "g"
      },
      {
        "ingredientId": "cenoura",
        "quantity": 0.15,
        "unit": "kg"
      },
      {
        "ingredientId": "cebola",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "tomate",
        "quantity": 0.15,
        "unit": "kg"
      }
    ],
    "steps": [
      "Refoga a cebola, cenoura e tomate.",
      "Junta as lentilhas lavadas e água suficiente.",
      "Deixa cozinhar 25 minutos em lume brando.",
      "Tempera a gosto e serve."
    ],
    "labels": [
      "barata",
      "alta fibra"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_lentilhas_estufadas.png"
  },
  {
    "id": "al_salada_atum_feijao",
    "name": "Salada de atum e feijão",
    "imageEmoji": "🥗",
    "mealType": "almoco",
    "prepMinutes": 10,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.9,
    "calories": 350,
    "proteinG": 26,
    "carbsG": 30,
    "fatG": 11,
    "dietTags": [
      "proteica",
      "economica",
      "rapida_simples",
      "sem_gluten"
    ],
    "allergens": [
      "peixe"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "atum_lata",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "feijao_lata",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "cebola_roxa",
        "quantity": 0.5,
        "unit": "un"
      },
      {
        "ingredientId": "azeite",
        "quantity": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Escorre o atum e o feijão.",
      "Corta a cebola roxa em tiras finas.",
      "Mistura tudo com azeite e sal.",
      "Serve à temperatura ambiente."
    ],
    "labels": [
      "sem cozinhar",
      "proteica"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_salada_atum_feijao.png"
  },
  {
    "id": "al_batata_murro_ovos",
    "name": "Batata a murro com ovos estrelados",
    "imageEmoji": "🥔",
    "mealType": "almoco",
    "prepMinutes": 35,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 1.8,
    "calories": 420,
    "proteinG": 16,
    "carbsG": 48,
    "fatG": 18,
    "dietTags": [
      "tradicional",
      "economica",
      "sem_gluten"
    ],
    "allergens": [
      "ovo"
    ],
    "equipment": [
      "forno",
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "batata",
        "quantity": 0.6,
        "unit": "kg"
      },
      {
        "ingredientId": "ovos",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "azeite",
        "quantity": 20,
        "unit": "ml"
      },
      {
        "ingredientId": "alho",
        "quantity": 1,
        "unit": "un"
      }
    ],
    "steps": [
      "Assa as batatas inteiras no forno 30 minutos.",
      "Esmaga-as ligeiramente e tempera com azeite e alho picado.",
      "Estrela os ovos numa frigideira.",
      "Serve os ovos sobre as batatas."
    ],
    "labels": [
      "tradicional",
      "reconfortante"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_batata_murro_ovos.png"
  },
  {
    "id": "al_massa_molho_tomate_oregao",
    "name": "Massa penne ao molho de tomate e orégãos",
    "imageEmoji": "🍝",
    "mealType": "almoco",
    "prepMinutes": 18,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 1.4,
    "calories": 430,
    "proteinG": 13,
    "carbsG": 75,
    "fatG": 8,
    "dietTags": [
      "economica",
      "vegetariana",
      "rapida_simples",
      "tradicional"
    ],
    "allergens": [
      "gluten"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "massa_penne",
        "quantity": 250,
        "unit": "g"
      },
      {
        "ingredientId": "molho_de_tomate",
        "quantity": 300,
        "unit": "ml"
      },
      {
        "ingredientId": "oregao",
        "quantity": 2,
        "unit": "g"
      },
      {
        "ingredientId": "parmesao",
        "quantity": 15,
        "unit": "g"
      }
    ],
    "steps": [
      "Coze a massa.",
      "Aquece o molho de tomate com os orégãos.",
      "Envolve a massa escorrida no molho.",
      "Serve com parmesão ralado."
    ],
    "labels": [
      "barata",
      "rápida"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_massa_molho_tomate_oregao.png"
  },
  {
    "id": "al_arroz_legumes",
    "name": "Arroz de legumes",
    "imageEmoji": "🍚",
    "mealType": "almoco",
    "prepMinutes": 25,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 1.5,
    "calories": 350,
    "proteinG": 8,
    "carbsG": 62,
    "fatG": 7,
    "dietTags": [
      "vegetariana",
      "vegan",
      "economica",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "arroz",
        "quantity": 180,
        "unit": "g"
      },
      {
        "ingredientId": "cenoura",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "ervilhas",
        "quantity": 80,
        "unit": "g"
      },
      {
        "ingredientId": "milho",
        "quantity": 1,
        "unit": "un"
      }
    ],
    "steps": [
      "Refoga os legumes picados.",
      "Junta o arroz e envolve.",
      "Adiciona água a ferver e cozinha 15 min.",
      "Tempera e serve."
    ],
    "labels": [
      "barata",
      "vegan"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_arroz_legumes.png"
  },
  {
    "id": "al_tortilha_batata",
    "name": "Tortilha de batata",
    "imageEmoji": "🥚",
    "mealType": "almoco",
    "prepMinutes": 35,
    "difficulty": "medio",
    "servings": 3,
    "costEstimate": 1.8,
    "calories": 320,
    "proteinG": 13,
    "carbsG": 34,
    "fatG": 16,
    "dietTags": [
      "tradicional",
      "economica",
      "sem_gluten",
      "vegetariana"
    ],
    "allergens": [
      "ovo"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "batata",
        "quantity": 0.5,
        "unit": "kg"
      },
      {
        "ingredientId": "ovos",
        "quantity": 5,
        "unit": "un"
      },
      {
        "ingredientId": "cebola",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 30,
        "unit": "ml"
      }
    ],
    "steps": [
      "Corta a batata e a cebola em fatias finas e frita em lume brando no azeite.",
      "Bate os ovos e tempera.",
      "Junta a batata escorrida aos ovos.",
      "Cozinha numa frigideira, virando a meio, até dourar dos dois lados."
    ],
    "labels": [
      "espanhola",
      "família"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_tortilha_batata.png"
  },
  {
    "id": "al_wrap_grao_bico",
    "name": "Wrap vegetariano de grão-de-bico",
    "imageEmoji": "🌯",
    "mealType": "almoco",
    "prepMinutes": 12,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.6,
    "calories": 360,
    "proteinG": 14,
    "carbsG": 50,
    "fatG": 11,
    "dietTags": [
      "vegetariana",
      "vegan",
      "economica",
      "rapida_simples"
    ],
    "allergens": [
      "gluten"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "grao_de_bico_lata",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "alface",
        "quantity": 0.3,
        "unit": "un"
      },
      {
        "ingredientId": "tomate",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "pao_forma",
        "quantity": 1,
        "unit": "un"
      }
    ],
    "steps": [
      "Esmaga ligeiramente o grão-de-bico com um garfo e tempera.",
      "Aquece uma tortilha ou usa pão amassado.",
      "Recheia com o grão, alface e tomate.",
      "Enrola e serve."
    ],
    "labels": [
      "vegan",
      "sem cozinhar"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_wrap_grao_bico.png"
  },
  {
    "id": "al_sopa_abobora",
    "name": "Sopa de abóbora",
    "imageEmoji": "🎃",
    "mealType": "almoco",
    "prepMinutes": 30,
    "difficulty": "facil",
    "servings": 4,
    "costEstimate": 1,
    "calories": 150,
    "proteinG": 4,
    "carbsG": 25,
    "fatG": 4,
    "dietTags": [
      "saudavel",
      "vegetariana",
      "vegan",
      "economica",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "abobora",
        "quantity": 0.6,
        "unit": "kg"
      },
      {
        "ingredientId": "cebola",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "batata",
        "quantity": 0.2,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Coze a abóbora, cebola e batata em água até amolecerem.",
      "Tritura tudo até obter um creme liso.",
      "Tempera com sal e um fio de azeite.",
      "Serve quente."
    ],
    "labels": [
      "barata",
      "reconfortante"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_sopa_abobora.png"
  },
  {
    "id": "al_salada_massa_fria",
    "name": "Salada de massa fria",
    "imageEmoji": "🥗",
    "mealType": "almoco",
    "prepMinutes": 20,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 1.8,
    "calories": 380,
    "proteinG": 12,
    "carbsG": 58,
    "fatG": 11,
    "dietTags": [
      "economica",
      "vegetariana",
      "rapida_simples"
    ],
    "allergens": [
      "gluten"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "massa_penne",
        "quantity": 200,
        "unit": "g"
      },
      {
        "ingredientId": "milho_lata",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "tomate_cherry",
        "quantity": 100,
        "unit": "g"
      },
      {
        "ingredientId": "azeitonas",
        "quantity": 40,
        "unit": "g"
      }
    ],
    "steps": [
      "Coze a massa e deixa arrefecer.",
      "Junta o milho, os tomates cherry cortados e as azeitonas.",
      "Tempera com azeite e sal.",
      "Serve fria — boa para levar de casa."
    ],
    "labels": [
      "para levar",
      "fresca"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_salada_massa_fria.png"
  },
  {
    "id": "al_arroz_frango_legumes",
    "name": "Arroz de frango e legumes",
    "imageEmoji": "🍛",
    "mealType": "almoco",
    "prepMinutes": 30,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 2.8,
    "calories": 440,
    "proteinG": 30,
    "carbsG": 52,
    "fatG": 9,
    "dietTags": [
      "proteica",
      "economica",
      "saudavel"
    ],
    "allergens": [],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "frango_peito",
        "quantity": 250,
        "unit": "g"
      },
      {
        "ingredientId": "arroz",
        "quantity": 150,
        "unit": "g"
      },
      {
        "ingredientId": "cenoura",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "ervilhas",
        "quantity": 80,
        "unit": "g"
      }
    ],
    "steps": [
      "Corta o frango em cubos e cozinha numa frigideira.",
      "Junta a cenoura em cubos pequenos.",
      "Adiciona o arroz e água, deixa cozinhar 15 min.",
      "Junta as ervilhas nos últimos 5 minutos."
    ],
    "labels": [
      "proteica",
      "completa"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_arroz_frango_legumes.png"
  },
  {
    "id": "al_feijao_preto_arroz",
    "name": "Feijão preto com arroz",
    "imageEmoji": "🍚",
    "mealType": "almoco",
    "prepMinutes": 20,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 1.3,
    "calories": 400,
    "proteinG": 15,
    "carbsG": 72,
    "fatG": 5,
    "dietTags": [
      "vegan",
      "vegetariana",
      "economica",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "feijao_preto_lata",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "arroz",
        "quantity": 150,
        "unit": "g"
      },
      {
        "ingredientId": "cebola",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "alho",
        "quantity": 1,
        "unit": "un"
      }
    ],
    "steps": [
      "Coze o arroz à parte.",
      "Refoga a cebola e o alho.",
      "Junta o feijão preto e deixa apurar 10 min.",
      "Serve o feijão sobre o arroz."
    ],
    "labels": [
      "barata",
      "vegan"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_feijao_preto_arroz.png"
  },
  {
    "id": "al_sandes_atum",
    "name": "Sandes de atum",
    "imageEmoji": "🥪",
    "mealType": "almoco",
    "prepMinutes": 8,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.4,
    "calories": 340,
    "proteinG": 22,
    "carbsG": 32,
    "fatG": 13,
    "dietTags": [
      "economica",
      "rapida_simples"
    ],
    "allergens": [
      "peixe",
      "gluten"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "atum_lata",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "pao_forma",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "maionese",
        "quantity": 10,
        "unit": "ml"
      },
      {
        "ingredientId": "alface",
        "quantity": 0.3,
        "unit": "un"
      }
    ],
    "steps": [
      "Escorre o atum e mistura com a maionese.",
      "Barra no pão.",
      "Junta a alface.",
      "Fecha a sandes e serve."
    ],
    "labels": [
      "rápida",
      "fácil de levar"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_sandes_atum.png"
  },
  {
    "id": "al_pure_batata_salsicha",
    "name": "Puré de batata com salsicha grelhada",
    "imageEmoji": "🌭",
    "mealType": "almoco",
    "prepMinutes": 25,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 2,
    "calories": 420,
    "proteinG": 18,
    "carbsG": 42,
    "fatG": 18,
    "dietTags": [
      "tradicional",
      "sem_gluten"
    ],
    "allergens": [
      "lactose"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "batata",
        "quantity": 0.5,
        "unit": "kg"
      },
      {
        "ingredientId": "salsicha_frango",
        "quantity": 4,
        "unit": "un"
      },
      {
        "ingredientId": "leite",
        "quantity": 80,
        "unit": "ml"
      },
      {
        "ingredientId": "manteiga",
        "quantity": 15,
        "unit": "g"
      }
    ],
    "steps": [
      "Coze a batata e esmaga com leite e manteiga até obter puré.",
      "Grelha as salsichas na frigideira.",
      "Serve o puré com as salsichas por cima."
    ],
    "labels": [
      "família",
      "reconfortante"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_pure_batata_salsicha.png"
  },
  {
    "id": "al_salada_cesar_simples",
    "name": "Salada César simples",
    "imageEmoji": "🥗",
    "mealType": "almoco",
    "prepMinutes": 15,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 2.6,
    "calories": 380,
    "proteinG": 28,
    "carbsG": 18,
    "fatG": 22,
    "dietTags": [
      "proteica",
      "low_carb"
    ],
    "allergens": [
      "lactose",
      "gluten",
      "ovo"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "frango_peito",
        "quantity": 200,
        "unit": "g"
      },
      {
        "ingredientId": "alface",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "parmesao",
        "quantity": 20,
        "unit": "g"
      },
      {
        "ingredientId": "pao_forma",
        "quantity": 1,
        "unit": "un"
      }
    ],
    "steps": [
      "Grelha o frango e corta em tiras.",
      "Corta o pão em cubos e torra para fazer croutons.",
      "Corta a alface e mistura com o frango e croutons.",
      "Termina com parmesão ralado e molho a gosto."
    ],
    "labels": [
      "proteica",
      "clássica"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_salada_cesar_simples.png"
  },
  {
    "id": "al_massa_feijao_preto_milho",
    "name": "Massa com feijão preto e milho",
    "imageEmoji": "🌽",
    "mealType": "almoco",
    "prepMinutes": 20,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 1.7,
    "calories": 440,
    "proteinG": 16,
    "carbsG": 78,
    "fatG": 7,
    "dietTags": [
      "vegetariana",
      "vegan",
      "economica"
    ],
    "allergens": [
      "gluten"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "massa_penne",
        "quantity": 200,
        "unit": "g"
      },
      {
        "ingredientId": "feijao_preto_lata",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "milho_lata",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "tomate",
        "quantity": 0.15,
        "unit": "kg"
      }
    ],
    "steps": [
      "Coze a massa.",
      "Refoga o tomate em cubos.",
      "Junta o feijão preto e o milho escorridos.",
      "Envolve com a massa e serve."
    ],
    "labels": [
      "barata",
      "tex-mex"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/al_massa_feijao_preto_milho.png"
  },
  {
    "id": "ja_salmao_airfryer_batata_doce",
    "name": "Salmão na airfryer com batata-doce",
    "imageEmoji": "🐟",
    "mealType": "jantar",
    "prepMinutes": 22,
    "difficulty": "medio",
    "servings": 2,
    "costEstimate": 5.4,
    "calories": 560,
    "proteinG": 38,
    "carbsG": 36,
    "fatG": 24,
    "dietTags": [
      "saudavel",
      "proteica",
      "low_carb"
    ],
    "allergens": [
      "peixe"
    ],
    "equipment": [
      "airfryer"
    ],
    "ingredients": [
      {
        "ingredientId": "salmao",
        "quantity": 300,
        "unit": "g"
      },
      {
        "ingredientId": "batata_doce",
        "quantity": 0.4,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Corta a batata-doce em cunhas.",
      "Airfryer 180ºC 15 min a batata.",
      "Junta o salmão temperado por mais 8 min."
    ],
    "labels": [
      "airfryer",
      "proteica"
    ],
    "substitutions": [
      {
        "originalIngredientId": "salmao",
        "substituteName": "Pescada",
        "reason": "opção mais económica"
      }
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_salmao_airfryer_batata_doce.png"
  },
  {
    "id": "ja_bacalhau_assado_batata_murro",
    "name": "Bacalhau assado com batata a murro",
    "imageEmoji": "🐟",
    "mealType": "jantar",
    "prepMinutes": 45,
    "difficulty": "medio",
    "servings": 2,
    "costEstimate": 5.8,
    "calories": 480,
    "proteinG": 40,
    "carbsG": 38,
    "fatG": 18,
    "dietTags": [
      "tradicional",
      "proteica",
      "saudavel",
      "sem_gluten"
    ],
    "allergens": [
      "peixe"
    ],
    "equipment": [
      "forno"
    ],
    "ingredients": [
      {
        "ingredientId": "bacalhau",
        "quantity": 350,
        "unit": "g"
      },
      {
        "ingredientId": "batata",
        "quantity": 0.4,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 25,
        "unit": "ml"
      },
      {
        "ingredientId": "alho",
        "quantity": 1,
        "unit": "un"
      }
    ],
    "steps": [
      "Assa as batatas inteiras no forno 30 minutos.",
      "Assa o bacalhau ao lado nos últimos 20 minutos.",
      "Esmaga levemente as batatas e rega com azeite e alho.",
      "Serve tudo junto."
    ],
    "labels": [
      "tradicional",
      "proteica"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_bacalhau_assado_batata_murro.png"
  },
  {
    "id": "ja_frango_bimby_legumes",
    "name": "Frango na bimby com legumes",
    "imageEmoji": "🍗",
    "mealType": "jantar",
    "prepMinutes": 25,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 3,
    "calories": 400,
    "proteinG": 36,
    "carbsG": 18,
    "fatG": 15,
    "dietTags": [
      "proteica",
      "saudavel",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [
      "bimby"
    ],
    "ingredients": [
      {
        "ingredientId": "frango_peito",
        "quantity": 300,
        "unit": "g"
      },
      {
        "ingredientId": "cenoura",
        "quantity": 0.15,
        "unit": "kg"
      },
      {
        "ingredientId": "courgette",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "azeite",
        "quantity": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Corta o frango e os legumes em pedaços pequenos.",
      "Programa a bimby para cozinhar em varoma ou salteado, conforme o modelo.",
      "Cozinha cerca de 20 minutos.",
      "Tempera e serve."
    ],
    "labels": [
      "robot de cozinha",
      "proteica"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_frango_bimby_legumes.png"
  },
  {
    "id": "ja_costeletas_porco_grelhadas",
    "name": "Costeletas de porco grelhadas com salada",
    "imageEmoji": "🍖",
    "mealType": "jantar",
    "prepMinutes": 20,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 3.4,
    "calories": 420,
    "proteinG": 36,
    "carbsG": 8,
    "fatG": 26,
    "dietTags": [
      "proteica",
      "low_carb",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [
      "grelhador",
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "costeletas_de_porco",
        "quantity": 300,
        "unit": "g"
      },
      {
        "ingredientId": "alface",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "tomate",
        "quantity": 0.15,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Tempera as costeletas e grelha 5 min de cada lado.",
      "Prepara uma salada simples de alface e tomate.",
      "Deixa a carne repousar 2 minutos antes de servir."
    ],
    "labels": [
      "proteica",
      "rápida"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_costeletas_porco_grelhadas.png"
  },
  {
    "id": "ja_camarao_alho_limao",
    "name": "Camarão com alho e limão",
    "imageEmoji": "🍤",
    "mealType": "jantar",
    "prepMinutes": 15,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 4.6,
    "calories": 260,
    "proteinG": 28,
    "carbsG": 6,
    "fatG": 13,
    "dietTags": [
      "proteica",
      "low_carb",
      "saudavel",
      "sem_gluten"
    ],
    "allergens": [
      "marisco"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "camarao",
        "quantity": 300,
        "unit": "g"
      },
      {
        "ingredientId": "alho",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "limao",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "azeite",
        "quantity": 20,
        "unit": "ml"
      }
    ],
    "steps": [
      "Aquece o azeite com o alho laminado.",
      "Junta o camarão e salteia 3-4 minutos.",
      "Termina com sumo de limão e salsa.",
      "Serve de imediato."
    ],
    "labels": [
      "rápida",
      "leve"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_camarao_alho_limao.png"
  },
  {
    "id": "ja_dourada_airfryer",
    "name": "Dourada na airfryer",
    "imageEmoji": "🐟",
    "mealType": "jantar",
    "prepMinutes": 20,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 5,
    "calories": 340,
    "proteinG": 32,
    "carbsG": 6,
    "fatG": 18,
    "dietTags": [
      "saudavel",
      "proteica",
      "low_carb",
      "sem_gluten"
    ],
    "allergens": [
      "peixe"
    ],
    "equipment": [
      "airfryer"
    ],
    "ingredients": [
      {
        "ingredientId": "dourada",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "limao",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "azeite",
        "quantity": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Tempera a dourada com sal, limão e azeite.",
      "Coloca na airfryer 180ºC durante 15 minutos.",
      "Serve com legumes salteados."
    ],
    "labels": [
      "airfryer",
      "leve"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_dourada_airfryer.png"
  },
  {
    "id": "ja_hamburguer_frango_caseiro",
    "name": "Hambúrguer de frango caseiro com salada",
    "imageEmoji": "🍔",
    "mealType": "jantar",
    "prepMinutes": 25,
    "difficulty": "medio",
    "servings": 2,
    "costEstimate": 3.2,
    "calories": 420,
    "proteinG": 34,
    "carbsG": 30,
    "fatG": 16,
    "dietTags": [
      "proteica",
      "rapida_simples"
    ],
    "allergens": [
      "gluten",
      "ovo"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "carne_picada_peru",
        "quantity": 300,
        "unit": "g"
      },
      {
        "ingredientId": "pao_hamburguer",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "ovos",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "alface",
        "quantity": 0.5,
        "unit": "un"
      }
    ],
    "steps": [
      "Mistura a carne picada com o ovo e tempera.",
      "Molda em hambúrgueres e grelha 4 min de cada lado.",
      "Monta no pão com alface.",
      "Serve com salada."
    ],
    "labels": [
      "caseiro",
      "família"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_hamburguer_frango_caseiro.png"
  },
  {
    "id": "ja_almondegas_molho_tomate",
    "name": "Almôndegas de carne com molho de tomate",
    "imageEmoji": "🍝",
    "mealType": "jantar",
    "prepMinutes": 35,
    "difficulty": "medio",
    "servings": 3,
    "costEstimate": 3,
    "calories": 420,
    "proteinG": 28,
    "carbsG": 32,
    "fatG": 18,
    "dietTags": [
      "proteica",
      "tradicional"
    ],
    "allergens": [
      "ovo",
      "gluten"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "carne_picada_bovino",
        "quantity": 350,
        "unit": "g"
      },
      {
        "ingredientId": "ovos",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "molho_de_tomate",
        "quantity": 300,
        "unit": "ml"
      },
      {
        "ingredientId": "farinha",
        "quantity": 20,
        "unit": "g"
      }
    ],
    "steps": [
      "Mistura a carne com o ovo e um pouco de farinha, tempera.",
      "Molda pequenas almôndegas.",
      "Cozinha-as no molho de tomate durante 20 minutos.",
      "Serve com massa ou arroz."
    ],
    "labels": [
      "família",
      "proteica"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_almondegas_molho_tomate.png"
  },
  {
    "id": "ja_frango_panela_pressao_legumes",
    "name": "Frango na panela de pressão com legumes",
    "imageEmoji": "🍗",
    "mealType": "jantar",
    "prepMinutes": 25,
    "difficulty": "facil",
    "servings": 3,
    "costEstimate": 3.2,
    "calories": 380,
    "proteinG": 34,
    "carbsG": 22,
    "fatG": 12,
    "dietTags": [
      "proteica",
      "saudavel",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [
      "panela_pressao"
    ],
    "ingredients": [
      {
        "ingredientId": "frango_coxa",
        "quantity": 400,
        "unit": "g"
      },
      {
        "ingredientId": "batata",
        "quantity": 0.3,
        "unit": "kg"
      },
      {
        "ingredientId": "cenoura",
        "quantity": 0.15,
        "unit": "kg"
      },
      {
        "ingredientId": "cebola",
        "quantity": 0.1,
        "unit": "kg"
      }
    ],
    "steps": [
      "Coloca o frango e os legumes na panela de pressão com água.",
      "Fecha e cozinha 15 minutos após ganhar pressão.",
      "Deixa sair o vapor com cuidado.",
      "Tempera e serve."
    ],
    "labels": [
      "rápida",
      "panela de pressão"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_frango_panela_pressao_legumes.png"
  },
  {
    "id": "ja_salada_morna_lentilhas_salmao",
    "name": "Salada morna de lentilhas com salmão",
    "imageEmoji": "🐟",
    "mealType": "jantar",
    "prepMinutes": 30,
    "difficulty": "medio",
    "servings": 2,
    "costEstimate": 4.6,
    "calories": 460,
    "proteinG": 34,
    "carbsG": 36,
    "fatG": 20,
    "dietTags": [
      "saudavel",
      "proteica",
      "sem_gluten",
      "mediterranica"
    ],
    "allergens": [
      "peixe"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "lentilhas",
        "quantity": 150,
        "unit": "g"
      },
      {
        "ingredientId": "salmao",
        "quantity": 200,
        "unit": "g"
      },
      {
        "ingredientId": "cenoura",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Coze as lentilhas com a cenoura em cubos.",
      "Grelha o salmão temperado.",
      "Junta tudo e tempera com azeite.",
      "Serve morno."
    ],
    "labels": [
      "ómega-3",
      "completa"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_salada_morna_lentilhas_salmao.png"
  },
  {
    "id": "ja_tofu_grelhado_legumes",
    "name": "Tofu grelhado com legumes salteados",
    "imageEmoji": "🍱",
    "mealType": "jantar",
    "prepMinutes": 20,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 2.6,
    "calories": 320,
    "proteinG": 20,
    "carbsG": 18,
    "fatG": 18,
    "dietTags": [
      "vegan",
      "vegetariana",
      "proteica",
      "saudavel",
      "sem_gluten",
      "sem_lactose"
    ],
    "allergens": [
      "soja"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "tofu",
        "quantity": 250,
        "unit": "g"
      },
      {
        "ingredientId": "pimento_vermelho",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "brocolos",
        "quantity": 0.2,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Corta o tofu em fatias e grelha até dourar.",
      "Salteia os legumes cortados em tiras.",
      "Junta tudo e tempera com um fio de azeite.",
      "Serve quente."
    ],
    "labels": [
      "vegan",
      "proteica"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_tofu_grelhado_legumes.png"
  },
  {
    "id": "ja_pescada_grelhada_legumes",
    "name": "Pescada grelhada com legumes",
    "imageEmoji": "🐟",
    "mealType": "jantar",
    "prepMinutes": 20,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 3.6,
    "calories": 320,
    "proteinG": 32,
    "carbsG": 14,
    "fatG": 12,
    "dietTags": [
      "saudavel",
      "proteica",
      "low_carb",
      "sem_gluten"
    ],
    "allergens": [
      "peixe"
    ],
    "equipment": [
      "fogao",
      "grelhador"
    ],
    "ingredients": [
      {
        "ingredientId": "pescada",
        "quantity": 300,
        "unit": "g"
      },
      {
        "ingredientId": "courgette",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "cenoura",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Grelha a pescada temperada.",
      "Salteia os legumes cortados em tiras.",
      "Serve tudo junto com azeite."
    ],
    "labels": [
      "leve",
      "económica"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_pescada_grelhada_legumes.png"
  },
  {
    "id": "ja_quiche_espinafres_queijo",
    "name": "Quiche de espinafres e queijo",
    "imageEmoji": "🥧",
    "mealType": "jantar",
    "prepMinutes": 45,
    "difficulty": "medio",
    "servings": 4,
    "costEstimate": 2.6,
    "calories": 360,
    "proteinG": 16,
    "carbsG": 24,
    "fatG": 24,
    "dietTags": [
      "vegetariana",
      "saudavel"
    ],
    "allergens": [
      "ovo",
      "gluten",
      "lactose"
    ],
    "equipment": [
      "forno"
    ],
    "ingredients": [
      {
        "ingredientId": "farinha",
        "quantity": 150,
        "unit": "g"
      },
      {
        "ingredientId": "ovos",
        "quantity": 3,
        "unit": "un"
      },
      {
        "ingredientId": "espinafres",
        "quantity": 150,
        "unit": "g"
      },
      {
        "ingredientId": "natas",
        "quantity": 150,
        "unit": "ml"
      }
    ],
    "steps": [
      "Prepara a massa da tarte com farinha, manteiga e água e forra uma forma.",
      "Refoga os espinafres.",
      "Bate os ovos com as natas e junta os espinafres.",
      "Verte na massa e leva ao forno 30 min a 180ºC."
    ],
    "labels": [
      "forno",
      "vegetariana"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_quiche_espinafres_queijo.png"
  },
  {
    "id": "ja_carne_vaca_grelhada_salada",
    "name": "Carne de vaca grelhada com salada",
    "imageEmoji": "🥩",
    "mealType": "jantar",
    "prepMinutes": 18,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 4.2,
    "calories": 380,
    "proteinG": 36,
    "carbsG": 8,
    "fatG": 22,
    "dietTags": [
      "proteica",
      "low_carb",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [
      "grelhador",
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "entrecosto",
        "quantity": 200,
        "unit": "g"
      },
      {
        "ingredientId": "alface",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "tomate",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Tempera a carne e grelha ao gosto.",
      "Prepara uma salada simples.",
      "Deixa a carne repousar antes de cortar.",
      "Serve com a salada."
    ],
    "labels": [
      "proteica",
      "rápida"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_carne_vaca_grelhada_salada.png"
  },
  {
    "id": "ja_perna_frango_assada_batata",
    "name": "Perna de frango assada com batata",
    "imageEmoji": "🍗",
    "mealType": "jantar",
    "prepMinutes": 50,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 2.8,
    "calories": 460,
    "proteinG": 34,
    "carbsG": 40,
    "fatG": 18,
    "dietTags": [
      "tradicional",
      "proteica",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [
      "forno"
    ],
    "ingredients": [
      {
        "ingredientId": "perna_de_frango",
        "quantity": 400,
        "unit": "g"
      },
      {
        "ingredientId": "batata",
        "quantity": 0.4,
        "unit": "kg"
      },
      {
        "ingredientId": "alho",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "azeite",
        "quantity": 20,
        "unit": "ml"
      }
    ],
    "steps": [
      "Tempera as pernas de frango com alho e azeite.",
      "Coloca no tabuleiro com as batatas em cunhas.",
      "Assa 40 minutos a 200ºC, virando a meio.",
      "Serve quente."
    ],
    "labels": [
      "família",
      "tradicional"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_perna_frango_assada_batata.png"
  },
  {
    "id": "ja_salteado_camarao_legumes_variados",
    "name": "Salteado de camarão com legumes variados",
    "imageEmoji": "🍤",
    "mealType": "jantar",
    "prepMinutes": 18,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 4.8,
    "calories": 300,
    "proteinG": 26,
    "carbsG": 16,
    "fatG": 14,
    "dietTags": [
      "proteica",
      "low_carb",
      "saudavel",
      "sem_gluten"
    ],
    "allergens": [
      "marisco"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "camarao",
        "quantity": 250,
        "unit": "g"
      },
      {
        "ingredientId": "pimento_vermelho",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "cenoura",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Corta os legumes em tiras finas e salteia.",
      "Junta o camarão e cozinha 3-4 minutos.",
      "Tempera com um fio de azeite e sal."
    ],
    "labels": [
      "rápida",
      "colorida"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_salteado_camarao_legumes_variados.png"
  },
  {
    "id": "ja_robalo_airfryer_legumes",
    "name": "Robalo na airfryer com legumes",
    "imageEmoji": "🐟",
    "mealType": "jantar",
    "prepMinutes": 22,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 5.4,
    "calories": 340,
    "proteinG": 32,
    "carbsG": 14,
    "fatG": 16,
    "dietTags": [
      "saudavel",
      "proteica",
      "sem_gluten"
    ],
    "allergens": [
      "peixe"
    ],
    "equipment": [
      "airfryer"
    ],
    "ingredients": [
      {
        "ingredientId": "robalo",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "courgette",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "pimento_vermelho",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "azeite",
        "quantity": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Tempera o robalo e os legumes cortados.",
      "Coloca tudo na airfryer 180ºC por 15 minutos.",
      "Serve de imediato."
    ],
    "labels": [
      "airfryer",
      "leve"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_robalo_airfryer_legumes.png"
  },
  {
    "id": "ja_hamburguer_vegetariano_grao",
    "name": "Hambúrguer vegetariano de grão-de-bico",
    "imageEmoji": "🍔",
    "mealType": "jantar",
    "prepMinutes": 30,
    "difficulty": "medio",
    "servings": 2,
    "costEstimate": 2,
    "calories": 360,
    "proteinG": 15,
    "carbsG": 48,
    "fatG": 11,
    "dietTags": [
      "vegetariana",
      "vegan",
      "economica",
      "saudavel"
    ],
    "allergens": [
      "gluten"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "grao_de_bico_lata",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "cebola",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "farinha",
        "quantity": 30,
        "unit": "g"
      },
      {
        "ingredientId": "pao_hamburguer",
        "quantity": 2,
        "unit": "un"
      }
    ],
    "steps": [
      "Esmaga o grão-de-bico e mistura com cebola picada e farinha.",
      "Molda em hambúrgueres e frita até dourar dos dois lados.",
      "Monta no pão com os acompanhamentos que preferires."
    ],
    "labels": [
      "vegan",
      "criativa"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_hamburguer_vegetariano_grao.png"
  },
  {
    "id": "ja_frango_grelhado_couve_flor",
    "name": "Frango grelhado com couve-flor assada",
    "imageEmoji": "🍗",
    "mealType": "jantar",
    "prepMinutes": 35,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 3.1,
    "calories": 380,
    "proteinG": 38,
    "carbsG": 16,
    "fatG": 16,
    "dietTags": [
      "proteica",
      "low_carb",
      "saudavel",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [
      "forno",
      "grelhador"
    ],
    "ingredients": [
      {
        "ingredientId": "frango_peito",
        "quantity": 300,
        "unit": "g"
      },
      {
        "ingredientId": "couve_flor",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "azeite",
        "quantity": 20,
        "unit": "ml"
      }
    ],
    "steps": [
      "Corta a couve-flor em floretes e assa com azeite 20 min a 200ºC.",
      "Grelha o frango temperado.",
      "Serve tudo junto."
    ],
    "labels": [
      "low carb",
      "proteica"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_frango_grelhado_couve_flor.png"
  },
  {
    "id": "ja_almondegas_peru_pure_batata_doce",
    "name": "Almôndegas de peru com puré de batata-doce",
    "imageEmoji": "🍠",
    "mealType": "jantar",
    "prepMinutes": 35,
    "difficulty": "medio",
    "servings": 2,
    "costEstimate": 3.2,
    "calories": 400,
    "proteinG": 32,
    "carbsG": 36,
    "fatG": 13,
    "dietTags": [
      "proteica",
      "saudavel",
      "sem_gluten"
    ],
    "allergens": [
      "ovo"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "carne_picada_peru",
        "quantity": 300,
        "unit": "g"
      },
      {
        "ingredientId": "ovos",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "batata_doce",
        "quantity": 0.4,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Mistura a carne de peru com o ovo e tempera.",
      "Molda em almôndegas pequenas e cozinha na frigideira.",
      "Coze a batata-doce e esmaga em puré.",
      "Serve as almôndegas sobre o puré."
    ],
    "labels": [
      "família",
      "proteica"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_almondegas_peru_pure_batata_doce.png"
  },
  {
    "id": "ja_omelete_proteica_salada",
    "name": "Omelete proteica com salada",
    "imageEmoji": "🍳",
    "mealType": "jantar",
    "prepMinutes": 12,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.6,
    "calories": 340,
    "proteinG": 28,
    "carbsG": 6,
    "fatG": 22,
    "dietTags": [
      "proteica",
      "low_carb",
      "rapida_simples",
      "sem_gluten"
    ],
    "allergens": [
      "ovo",
      "lactose"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "ovos",
        "quantity": 3,
        "unit": "un"
      },
      {
        "ingredientId": "queijo_fatiado",
        "quantity": 30,
        "unit": "g"
      },
      {
        "ingredientId": "alface",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "tomate",
        "quantity": 0.15,
        "unit": "kg"
      }
    ],
    "steps": [
      "Bate os ovos e tempera.",
      "Cozinha em lume médio com o queijo.",
      "Serve com salada de alface e tomate."
    ],
    "labels": [
      "rápida",
      "proteica",
      "sem glúten"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_omelete_proteica_salada.png"
  },
  {
    "id": "ja_sopa_courgette",
    "name": "Sopa de courgette",
    "imageEmoji": "🍲",
    "mealType": "jantar",
    "prepMinutes": 25,
    "difficulty": "facil",
    "servings": 4,
    "costEstimate": 1.1,
    "calories": 140,
    "proteinG": 4,
    "carbsG": 18,
    "fatG": 6,
    "dietTags": [
      "saudavel",
      "vegetariana",
      "vegan",
      "economica",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "courgette",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "batata",
        "quantity": 0.2,
        "unit": "kg"
      },
      {
        "ingredientId": "cebola",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Coze todos os legumes em água até amolecerem.",
      "Tritura até obter um creme liso.",
      "Tempera com sal e azeite.",
      "Serve quente."
    ],
    "labels": [
      "leve",
      "barata"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_sopa_courgette.png"
  },
  {
    "id": "ja_tosta_mista_salada",
    "name": "Tosta mista com salada",
    "imageEmoji": "🥪",
    "mealType": "jantar",
    "prepMinutes": 10,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.5,
    "calories": 320,
    "proteinG": 16,
    "carbsG": 34,
    "fatG": 13,
    "dietTags": [
      "economica",
      "rapida_simples"
    ],
    "allergens": [
      "gluten",
      "lactose"
    ],
    "equipment": [
      "fogao",
      "torradeira"
    ],
    "ingredients": [
      {
        "ingredientId": "pao_forma",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "fiambre",
        "quantity": 30,
        "unit": "g"
      },
      {
        "ingredientId": "queijo_fatiado",
        "quantity": 30,
        "unit": "g"
      },
      {
        "ingredientId": "alface",
        "quantity": 0.3,
        "unit": "un"
      }
    ],
    "steps": [
      "Monta a tosta com fiambre e queijo.",
      "Cozinha na frigideira ou torradeira até derreter o queijo.",
      "Serve com uma salada simples de alface."
    ],
    "labels": [
      "rápida",
      "clássica"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_tosta_mista_salada.png"
  },
  {
    "id": "ja_massa_molho_cogumelos",
    "name": "Massa com molho de cogumelos",
    "imageEmoji": "🍄",
    "mealType": "jantar",
    "prepMinutes": 20,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 2.2,
    "calories": 440,
    "proteinG": 13,
    "carbsG": 62,
    "fatG": 15,
    "dietTags": [
      "vegetariana",
      "economica"
    ],
    "allergens": [
      "gluten",
      "lactose"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "massa_esparguete",
        "quantity": 220,
        "unit": "g"
      },
      {
        "ingredientId": "cogumelos",
        "quantity": 200,
        "unit": "g"
      },
      {
        "ingredientId": "natas",
        "quantity": 100,
        "unit": "ml"
      },
      {
        "ingredientId": "alho",
        "quantity": 1,
        "unit": "un"
      }
    ],
    "steps": [
      "Coze a massa.",
      "Salteia os cogumelos e o alho picado.",
      "Junta as natas e deixa apurar.",
      "Envolve a massa escorrida no molho."
    ],
    "labels": [
      "cremoso",
      "vegetariana"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_massa_molho_cogumelos.png"
  },
  {
    "id": "ja_sandes_fiambre_queijo",
    "name": "Sandes de fiambre e queijo",
    "imageEmoji": "🥪",
    "mealType": "jantar",
    "prepMinutes": 5,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.3,
    "calories": 300,
    "proteinG": 16,
    "carbsG": 30,
    "fatG": 12,
    "dietTags": [
      "economica",
      "rapida_simples"
    ],
    "allergens": [
      "gluten",
      "lactose"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "pao_forma",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "fiambre",
        "quantity": 30,
        "unit": "g"
      },
      {
        "ingredientId": "queijo_fatiado",
        "quantity": 25,
        "unit": "g"
      }
    ],
    "steps": [
      "Monta a sandes com fiambre e queijo.",
      "Serve fria ou passa na sandwicheira."
    ],
    "labels": [
      "rápida",
      "sem cozinhar"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_sandes_fiambre_queijo.png"
  },
  {
    "id": "ja_salada_ovo_maionese",
    "name": "Salada de ovo com maionese",
    "imageEmoji": "🥚",
    "mealType": "jantar",
    "prepMinutes": 15,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.4,
    "calories": 320,
    "proteinG": 16,
    "carbsG": 10,
    "fatG": 24,
    "dietTags": [
      "economica",
      "low_carb",
      "sem_gluten"
    ],
    "allergens": [
      "ovo"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "ovos",
        "quantity": 3,
        "unit": "un"
      },
      {
        "ingredientId": "maionese",
        "quantity": 20,
        "unit": "ml"
      },
      {
        "ingredientId": "alface",
        "quantity": 0.5,
        "unit": "un"
      }
    ],
    "steps": [
      "Coze os ovos 9 minutos e deixa arrefecer.",
      "Corta em pedaços e mistura com a maionese.",
      "Serve sobre a alface."
    ],
    "labels": [
      "barata",
      "sem glúten"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_salada_ovo_maionese.png"
  },
  {
    "id": "ja_sopa_grao_bico",
    "name": "Sopa de grão-de-bico",
    "imageEmoji": "🍲",
    "mealType": "jantar",
    "prepMinutes": 25,
    "difficulty": "facil",
    "servings": 4,
    "costEstimate": 1.2,
    "calories": 180,
    "proteinG": 9,
    "carbsG": 26,
    "fatG": 5,
    "dietTags": [
      "vegetariana",
      "vegan",
      "economica",
      "saudavel",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "grao_de_bico_lata",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "cenoura",
        "quantity": 0.15,
        "unit": "kg"
      },
      {
        "ingredientId": "cebola",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Refoga a cebola e a cenoura.",
      "Junta o grão-de-bico e água.",
      "Deixa cozinhar 15 minutos.",
      "Tritura parcialmente e serve."
    ],
    "labels": [
      "barata",
      "reconfortante"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_sopa_grao_bico.png"
  },
  {
    "id": "ja_wrap_queijo_tomate",
    "name": "Wrap de queijo e tomate",
    "imageEmoji": "🌯",
    "mealType": "jantar",
    "prepMinutes": 8,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.3,
    "calories": 300,
    "proteinG": 13,
    "carbsG": 30,
    "fatG": 13,
    "dietTags": [
      "vegetariana",
      "economica",
      "rapida_simples"
    ],
    "allergens": [
      "gluten",
      "lactose"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "queijo_fatiado",
        "quantity": 40,
        "unit": "g"
      },
      {
        "ingredientId": "tomate",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "pao_forma",
        "quantity": 1,
        "unit": "un"
      }
    ],
    "steps": [
      "Amassa o pão para simular uma tortilha.",
      "Recheia com o queijo e o tomate em rodelas.",
      "Enrola e serve."
    ],
    "labels": [
      "vegetariana",
      "rápida"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_wrap_queijo_tomate.png"
  },
  {
    "id": "ja_arroz_tomate_ovos",
    "name": "Arroz de tomate com ovos estrelados",
    "imageEmoji": "🍚",
    "mealType": "jantar",
    "prepMinutes": 25,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 1.6,
    "calories": 400,
    "proteinG": 14,
    "carbsG": 58,
    "fatG": 11,
    "dietTags": [
      "tradicional",
      "economica",
      "sem_gluten"
    ],
    "allergens": [
      "ovo"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "arroz",
        "quantity": 180,
        "unit": "g"
      },
      {
        "ingredientId": "tomate",
        "quantity": 0.3,
        "unit": "kg"
      },
      {
        "ingredientId": "ovos",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "cebola",
        "quantity": 0.1,
        "unit": "kg"
      }
    ],
    "steps": [
      "Refoga a cebola e o tomate.",
      "Junta o arroz e água, deixa cozinhar 15 min.",
      "Estrela os ovos numa frigideira à parte.",
      "Serve o arroz com os ovos por cima."
    ],
    "labels": [
      "tradicional",
      "barata"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_arroz_tomate_ovos.png"
  },
  {
    "id": "ja_pure_batata_atum",
    "name": "Puré de batata com atum",
    "imageEmoji": "🐟",
    "mealType": "jantar",
    "prepMinutes": 25,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 1.9,
    "calories": 360,
    "proteinG": 22,
    "carbsG": 40,
    "fatG": 10,
    "dietTags": [
      "economica",
      "sem_gluten"
    ],
    "allergens": [
      "peixe",
      "lactose"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "batata",
        "quantity": 0.4,
        "unit": "kg"
      },
      {
        "ingredientId": "atum_lata",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "manteiga",
        "quantity": 15,
        "unit": "g"
      },
      {
        "ingredientId": "leite",
        "quantity": 50,
        "unit": "ml"
      }
    ],
    "steps": [
      "Coze a batata e esmaga com manteiga e leite.",
      "Escorre o atum e envolve no puré, ou serve ao lado.",
      "Tempera a gosto e serve quente."
    ],
    "labels": [
      "barata",
      "reconfortante"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_pure_batata_atum.png"
  },
  {
    "id": "ja_salada_milho_atum",
    "name": "Salada de milho e atum",
    "imageEmoji": "🌽",
    "mealType": "jantar",
    "prepMinutes": 8,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.6,
    "calories": 300,
    "proteinG": 22,
    "carbsG": 24,
    "fatG": 11,
    "dietTags": [
      "economica",
      "rapida_simples",
      "sem_gluten"
    ],
    "allergens": [
      "peixe"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "atum_lata",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "milho_lata",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "cebola_roxa",
        "quantity": 0.5,
        "unit": "un"
      },
      {
        "ingredientId": "azeite",
        "quantity": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Escorre o atum e o milho.",
      "Corta a cebola roxa em tiras finas.",
      "Mistura tudo com azeite e sal."
    ],
    "labels": [
      "sem cozinhar",
      "rápida"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_salada_milho_atum.png"
  },
  {
    "id": "ja_sopa_feijao_couve",
    "name": "Sopa de feijão e couve",
    "imageEmoji": "🍲",
    "mealType": "jantar",
    "prepMinutes": 25,
    "difficulty": "facil",
    "servings": 4,
    "costEstimate": 1,
    "calories": 190,
    "proteinG": 10,
    "carbsG": 28,
    "fatG": 4,
    "dietTags": [
      "vegetariana",
      "vegan",
      "economica",
      "saudavel",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "feijao_lata",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "couve_lombarda",
        "quantity": 0.2,
        "unit": "kg"
      },
      {
        "ingredientId": "batata",
        "quantity": 0.2,
        "unit": "kg"
      },
      {
        "ingredientId": "alho",
        "quantity": 1,
        "unit": "un"
      }
    ],
    "steps": [
      "Coze a batata e o alho em água.",
      "Tritura parcialmente.",
      "Junta o feijão e a couve às tirinhas.",
      "Deixa apurar 10 minutos."
    ],
    "labels": [
      "barata",
      "tradicional"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_sopa_feijao_couve.png"
  },
  {
    "id": "ja_massa_courgette_ralada",
    "name": "Massa com courgette ralada",
    "imageEmoji": "🍝",
    "mealType": "jantar",
    "prepMinutes": 18,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 1.7,
    "calories": 400,
    "proteinG": 13,
    "carbsG": 62,
    "fatG": 10,
    "dietTags": [
      "vegetariana",
      "economica",
      "rapida_simples"
    ],
    "allergens": [
      "gluten",
      "lactose"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "massa_esparguete",
        "quantity": 220,
        "unit": "g"
      },
      {
        "ingredientId": "courgette",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "alho",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "parmesao",
        "quantity": 20,
        "unit": "g"
      }
    ],
    "steps": [
      "Coze a massa.",
      "Raspa a courgette e salteia com alho.",
      "Envolve a massa escorrida.",
      "Termina com parmesão."
    ],
    "labels": [
      "vegetariana",
      "rápida"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_massa_courgette_ralada.png"
  },
  {
    "id": "ja_tosta_sardinha",
    "name": "Tosta de sardinha",
    "imageEmoji": "🐟",
    "mealType": "jantar",
    "prepMinutes": 8,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.5,
    "calories": 300,
    "proteinG": 20,
    "carbsG": 26,
    "fatG": 13,
    "dietTags": [
      "tradicional",
      "economica",
      "rapida_simples"
    ],
    "allergens": [
      "peixe",
      "gluten"
    ],
    "equipment": [
      "torradeira"
    ],
    "ingredients": [
      {
        "ingredientId": "pao_forma",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "sardinha",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "tomate",
        "quantity": 0.1,
        "unit": "kg"
      }
    ],
    "steps": [
      "Torra o pão.",
      "Desfaz a sardinha e coloca sobre a torrada.",
      "Junta rodelas de tomate por cima."
    ],
    "labels": [
      "tradicional",
      "rápida"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_tosta_sardinha.png"
  },
  {
    "id": "ja_omelete_queijo_fiambre",
    "name": "Omelete de queijo e fiambre",
    "imageEmoji": "🍳",
    "mealType": "jantar",
    "prepMinutes": 10,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.6,
    "calories": 360,
    "proteinG": 26,
    "carbsG": 4,
    "fatG": 26,
    "dietTags": [
      "proteica",
      "low_carb",
      "rapida_simples",
      "sem_gluten"
    ],
    "allergens": [
      "ovo",
      "lactose"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "ovos",
        "quantity": 3,
        "unit": "un"
      },
      {
        "ingredientId": "queijo_fatiado",
        "quantity": 30,
        "unit": "g"
      },
      {
        "ingredientId": "fiambre",
        "quantity": 30,
        "unit": "g"
      }
    ],
    "steps": [
      "Bate os ovos e tempera.",
      "Cozinha em lume médio.",
      "Junta o queijo e o fiambre e dobra ao meio."
    ],
    "labels": [
      "rápida",
      "proteica"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_omelete_queijo_fiambre.png"
  },
  {
    "id": "ja_sopa_cenoura",
    "name": "Sopa de cenoura",
    "imageEmoji": "🥕",
    "mealType": "jantar",
    "prepMinutes": 25,
    "difficulty": "facil",
    "servings": 4,
    "costEstimate": 0.9,
    "calories": 130,
    "proteinG": 3,
    "carbsG": 22,
    "fatG": 4,
    "dietTags": [
      "vegetariana",
      "vegan",
      "economica",
      "saudavel",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "cenoura",
        "quantity": 0.5,
        "unit": "kg"
      },
      {
        "ingredientId": "batata",
        "quantity": 0.2,
        "unit": "kg"
      },
      {
        "ingredientId": "cebola",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Coze todos os legumes em água.",
      "Tritura até obter um creme liso.",
      "Tempera com sal e azeite."
    ],
    "labels": [
      "barata",
      "clássica"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_sopa_cenoura.png"
  },
  {
    "id": "ja_crepe_salgado_queijo",
    "name": "Crepe salgado de queijo",
    "imageEmoji": "🥞",
    "mealType": "jantar",
    "prepMinutes": 20,
    "difficulty": "medio",
    "servings": 2,
    "costEstimate": 1.8,
    "calories": 340,
    "proteinG": 16,
    "carbsG": 36,
    "fatG": 14,
    "dietTags": [
      "vegetariana",
      "economica"
    ],
    "allergens": [
      "ovo",
      "gluten",
      "lactose"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "farinha",
        "quantity": 120,
        "unit": "g"
      },
      {
        "ingredientId": "ovos",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "leite",
        "quantity": 250,
        "unit": "ml"
      },
      {
        "ingredientId": "queijo_fatiado",
        "quantity": 50,
        "unit": "g"
      }
    ],
    "steps": [
      "Bate a farinha, os ovos e o leite até obter uma massa lisa.",
      "Cozinha crepes finos numa frigideira.",
      "Recheia com queijo e dobra.",
      "Aquece até o queijo derreter."
    ],
    "labels": [
      "família",
      "versátil"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_crepe_salgado_queijo.png"
  },
  {
    "id": "ja_salada_couve_milho",
    "name": "Salada de couve com milho",
    "imageEmoji": "🥬",
    "mealType": "jantar",
    "prepMinutes": 12,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 1.1,
    "calories": 180,
    "proteinG": 5,
    "carbsG": 26,
    "fatG": 7,
    "dietTags": [
      "vegetariana",
      "vegan",
      "economica",
      "saudavel",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "couve_lombarda",
        "quantity": 0.2,
        "unit": "kg"
      },
      {
        "ingredientId": "milho_lata",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "cenoura",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Corta a couve bem fina.",
      "Raspa a cenoura.",
      "Mistura com o milho escorrido e azeite."
    ],
    "labels": [
      "crocante",
      "barata"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_salada_couve_milho.png"
  },
  {
    "id": "ja_sandes_atum_milho",
    "name": "Sandes de atum e milho",
    "imageEmoji": "🥪",
    "mealType": "jantar",
    "prepMinutes": 8,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.5,
    "calories": 330,
    "proteinG": 22,
    "carbsG": 34,
    "fatG": 10,
    "dietTags": [
      "economica",
      "rapida_simples"
    ],
    "allergens": [
      "peixe",
      "gluten"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "atum_lata",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "milho_lata",
        "quantity": 0.5,
        "unit": "un"
      },
      {
        "ingredientId": "pao_forma",
        "quantity": 2,
        "unit": "un"
      }
    ],
    "steps": [
      "Escorre o atum e o milho e mistura.",
      "Barra no pão.",
      "Fecha a sandes e serve."
    ],
    "labels": [
      "rápida",
      "barata"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_sandes_atum_milho.png"
  },
  {
    "id": "ja_sopa_juliana",
    "name": "Sopa juliana",
    "imageEmoji": "🍲",
    "mealType": "jantar",
    "prepMinutes": 30,
    "difficulty": "facil",
    "servings": 4,
    "costEstimate": 1.2,
    "calories": 150,
    "proteinG": 5,
    "carbsG": 22,
    "fatG": 4,
    "dietTags": [
      "saudavel",
      "vegetariana",
      "vegan",
      "economica",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "cenoura",
        "quantity": 0.15,
        "unit": "kg"
      },
      {
        "ingredientId": "couve_lombarda",
        "quantity": 0.15,
        "unit": "kg"
      },
      {
        "ingredientId": "batata",
        "quantity": 0.2,
        "unit": "kg"
      },
      {
        "ingredientId": "alho_frances",
        "quantity": 1,
        "unit": "un"
      }
    ],
    "steps": [
      "Corta todos os legumes em juliana (tiras finas).",
      "Coze em água com sal 20 minutos.",
      "Serve bem quente."
    ],
    "labels": [
      "clássica",
      "barata"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_sopa_juliana.png"
  },
  {
    "id": "ja_massa_ovo_queijo",
    "name": "Massa com ovo e queijo",
    "imageEmoji": "🍝",
    "mealType": "jantar",
    "prepMinutes": 18,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 1.8,
    "calories": 460,
    "proteinG": 20,
    "carbsG": 62,
    "fatG": 15,
    "dietTags": [
      "economica",
      "rapida_simples"
    ],
    "allergens": [
      "gluten",
      "ovo",
      "lactose"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "massa_esparguete",
        "quantity": 220,
        "unit": "g"
      },
      {
        "ingredientId": "ovos",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "parmesao",
        "quantity": 30,
        "unit": "g"
      },
      {
        "ingredientId": "bacon",
        "quantity": 50,
        "unit": "g"
      }
    ],
    "steps": [
      "Coze a massa.",
      "Frita o bacon até ficar estaladiço.",
      "Bate os ovos com o parmesão.",
      "Envolve a massa quente com os ovos e o bacon, fora do lume."
    ],
    "labels": [
      "cremoso",
      "rápida"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_massa_ovo_queijo.png"
  },
  {
    "id": "ja_tosta_queijo_derretido_fiambre",
    "name": "Tosta de queijo derretido e fiambre",
    "imageEmoji": "🧀",
    "mealType": "jantar",
    "prepMinutes": 8,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.4,
    "calories": 340,
    "proteinG": 18,
    "carbsG": 30,
    "fatG": 16,
    "dietTags": [
      "economica",
      "rapida_simples"
    ],
    "allergens": [
      "gluten",
      "lactose"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "pao_forma",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "queijo_fatiado",
        "quantity": 40,
        "unit": "g"
      },
      {
        "ingredientId": "fiambre",
        "quantity": 30,
        "unit": "g"
      },
      {
        "ingredientId": "manteiga",
        "quantity": 10,
        "unit": "g"
      }
    ],
    "steps": [
      "Monta a sandes com queijo e fiambre.",
      "Barra o exterior com manteiga.",
      "Cozinha na frigideira até dourar dos dois lados."
    ],
    "labels": [
      "rápida",
      "reconfortante"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_tosta_queijo_derretido_fiambre.png"
  },
  {
    "id": "ja_salada_feijao_frade",
    "name": "Salada de feijão com cebola e azeite",
    "imageEmoji": "🥗",
    "mealType": "jantar",
    "prepMinutes": 10,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 1.2,
    "calories": 220,
    "proteinG": 11,
    "carbsG": 30,
    "fatG": 7,
    "dietTags": [
      "vegetariana",
      "vegan",
      "economica",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "feijao_lata",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "cebola_roxa",
        "quantity": 0.5,
        "unit": "un"
      },
      {
        "ingredientId": "azeite",
        "quantity": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "vinagre",
        "quantity": 5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Escorre o feijão.",
      "Corta a cebola roxa em tiras finas.",
      "Tempera com azeite, vinagre e sal.",
      "Serve à temperatura ambiente."
    ],
    "labels": [
      "sem cozinhar",
      "barata"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_salada_feijao_frade.png"
  },
  {
    "id": "ja_sopa_tomate",
    "name": "Sopa de tomate",
    "imageEmoji": "🍅",
    "mealType": "jantar",
    "prepMinutes": 25,
    "difficulty": "facil",
    "servings": 4,
    "costEstimate": 1.1,
    "calories": 140,
    "proteinG": 4,
    "carbsG": 20,
    "fatG": 5,
    "dietTags": [
      "vegetariana",
      "vegan",
      "economica",
      "saudavel",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "tomate",
        "quantity": 0.6,
        "unit": "kg"
      },
      {
        "ingredientId": "cebola",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "batata",
        "quantity": 0.15,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Coze o tomate, cebola e batata em água.",
      "Tritura até obter um creme liso.",
      "Tempera com sal, manjerona e azeite."
    ],
    "labels": [
      "reconfortante",
      "barata"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_sopa_tomate.png"
  },
  {
    "id": "ja_batata_assada_atum",
    "name": "Batata assada recheada com atum",
    "imageEmoji": "🥔",
    "mealType": "jantar",
    "prepMinutes": 45,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 2.1,
    "calories": 380,
    "proteinG": 24,
    "carbsG": 48,
    "fatG": 10,
    "dietTags": [
      "economica",
      "sem_gluten"
    ],
    "allergens": [
      "peixe",
      "lactose"
    ],
    "equipment": [
      "forno"
    ],
    "ingredients": [
      {
        "ingredientId": "batata",
        "quantity": 0.5,
        "unit": "kg"
      },
      {
        "ingredientId": "atum_lata",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "queijo_fatiado",
        "quantity": 30,
        "unit": "g"
      },
      {
        "ingredientId": "maionese",
        "quantity": 15,
        "unit": "ml"
      }
    ],
    "steps": [
      "Assa as batatas inteiras no forno 40 minutos.",
      "Corta ao meio e escava um pouco a polpa.",
      "Mistura a polpa com atum e maionese e recheia.",
      "Cobre com queijo e volta ao forno 5 min a gratinar."
    ],
    "labels": [
      "reconfortante",
      "criativa"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/ja_batata_assada_atum.png"
  },
  {
    "id": "pa_overnight_oats_banana",
    "name": "Overnight oats de banana e canela",
    "imageEmoji": "🥣",
    "mealType": "pequeno_almoco",
    "prepMinutes": 5,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.1,
    "calories": 320,
    "proteinG": 10,
    "carbsG": 52,
    "fatG": 7,
    "dietTags": [
      "saudavel",
      "vegetariana",
      "rapida_simples",
      "economica"
    ],
    "allergens": [
      "lactose"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "aveia",
        "quantity": 50,
        "unit": "g"
      },
      {
        "ingredientId": "leite",
        "quantity": 150,
        "unit": "ml"
      },
      {
        "ingredientId": "banana",
        "quantity": 0.12,
        "unit": "kg"
      },
      {
        "ingredientId": "mel",
        "quantity": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Mistura a aveia com o leite num frasco.",
      "Corta metade da banana em rodelas e junta.",
      "Deixa no frigorífico de um dia para o outro.",
      "Serve com o resto da banana e um fio de mel por cima."
    ],
    "labels": [
      "sem preparação de manhã",
      "barata"
    ],
    "substitutions": [
      {
        "originalIngredientId": "leite",
        "substituteName": "Bebida de aveia",
        "reason": "opção vegan/sem lactose"
      }
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/pa_overnight_oats_banana.png"
  },
  {
    "id": "pa_papas_aveia_maca",
    "name": "Papas de aveia com maçã e canela",
    "imageEmoji": "🍎",
    "mealType": "pequeno_almoco",
    "prepMinutes": 10,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1,
    "calories": 300,
    "proteinG": 9,
    "carbsG": 50,
    "fatG": 6,
    "dietTags": [
      "saudavel",
      "vegetariana",
      "economica"
    ],
    "allergens": [
      "lactose"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "aveia",
        "quantity": 50,
        "unit": "g"
      },
      {
        "ingredientId": "leite",
        "quantity": 200,
        "unit": "ml"
      },
      {
        "ingredientId": "maca",
        "quantity": 1,
        "unit": "un"
      }
    ],
    "steps": [
      "Leva o leite e a aveia ao lume brando, mexendo.",
      "Corta a maçã em cubos pequenos e junta.",
      "Cozinha 5 minutos até engrossar.",
      "Polvilha com canela a gosto."
    ],
    "labels": [
      "reconfortante",
      "barata"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/pa_papas_aveia_maca.png"
  },
  {
    "id": "pa_omelete_queijo",
    "name": "Omelete simples com queijo",
    "imageEmoji": "🍳",
    "mealType": "pequeno_almoco",
    "prepMinutes": 8,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.3,
    "calories": 320,
    "proteinG": 22,
    "carbsG": 2,
    "fatG": 24,
    "dietTags": [
      "proteica",
      "low_carb",
      "rapida_simples",
      "sem_gluten"
    ],
    "allergens": [
      "ovo",
      "lactose"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "ovos",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "queijo_fatiado",
        "quantity": 30,
        "unit": "g"
      },
      {
        "ingredientId": "manteiga",
        "quantity": 5,
        "unit": "g"
      }
    ],
    "steps": [
      "Bate os ovos com uma pitada de sal.",
      "Derrete a manteiga na frigideira em lume médio.",
      "Deita os ovos e deixa cozinhar 2 minutos.",
      "Junta o queijo, dobra ao meio e serve."
    ],
    "labels": [
      "rápida",
      "proteica"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/pa_omelete_queijo.png"
  },
  {
    "id": "pa_omelete_espinafres_feta",
    "name": "Omelete de espinafres e queijo feta",
    "imageEmoji": "🍳",
    "mealType": "pequeno_almoco",
    "prepMinutes": 10,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.8,
    "calories": 340,
    "proteinG": 24,
    "carbsG": 4,
    "fatG": 25,
    "dietTags": [
      "proteica",
      "saudavel",
      "low_carb",
      "mediterranica",
      "sem_gluten"
    ],
    "allergens": [
      "ovo",
      "lactose"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "ovos",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "espinafres",
        "quantity": 40,
        "unit": "g"
      },
      {
        "ingredientId": "queijo_feta",
        "quantity": 30,
        "unit": "g"
      },
      {
        "ingredientId": "azeite",
        "quantity": 5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Refoga os espinafres num fio de azeite até murcharem.",
      "Bate os ovos e deita na frigideira.",
      "Junta o queijo feta esfarelado e os espinafres.",
      "Dobra ao meio quando estiver quase cozinhado."
    ],
    "labels": [
      "proteica",
      "mediterrânica"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/pa_omelete_espinafres_feta.png"
  },
  {
    "id": "pa_tosta_abacate_ovo",
    "name": "Tosta de abacate e ovo escalfado",
    "imageEmoji": "🥑",
    "mealType": "pequeno_almoco",
    "prepMinutes": 12,
    "difficulty": "medio",
    "servings": 1,
    "costEstimate": 2,
    "calories": 380,
    "proteinG": 16,
    "carbsG": 30,
    "fatG": 22,
    "dietTags": [
      "saudavel",
      "vegetariana"
    ],
    "allergens": [
      "ovo",
      "gluten"
    ],
    "equipment": [
      "fogao",
      "torradeira"
    ],
    "ingredients": [
      {
        "ingredientId": "pao_forma_integral",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "abacate",
        "quantity": 0.5,
        "unit": "un"
      },
      {
        "ingredientId": "ovos",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "limao",
        "quantity": 0.25,
        "unit": "un"
      }
    ],
    "steps": [
      "Torra o pão.",
      "Esmaga o abacate com sumo de limão e sal.",
      "Escalfa o ovo em água a ferver com um pouco de vinagre, 3 minutos.",
      "Espalha o abacate na torrada e coloca o ovo por cima."
    ],
    "labels": [
      "saudável",
      "instagramável"
    ],
    "substitutions": [
      {
        "originalIngredientId": "pao_forma_integral",
        "substituteName": "Pão de forma sem glúten",
        "reason": "alergia a glúten"
      }
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/pa_tosta_abacate_ovo.png"
  },
  {
    "id": "pa_tosta_queijo_tomate",
    "name": "Tosta de queijo fresco e tomate",
    "imageEmoji": "🍅",
    "mealType": "pequeno_almoco",
    "prepMinutes": 6,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.2,
    "calories": 260,
    "proteinG": 12,
    "carbsG": 32,
    "fatG": 9,
    "dietTags": [
      "saudavel",
      "economica",
      "rapida_simples"
    ],
    "allergens": [
      "gluten",
      "lactose"
    ],
    "equipment": [
      "torradeira"
    ],
    "ingredients": [
      {
        "ingredientId": "pao_forma",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "queijo_fresco",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "tomate",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "oregao",
        "quantity": 1,
        "unit": "g"
      }
    ],
    "steps": [
      "Torra o pão.",
      "Barra com o queijo fresco.",
      "Corta o tomate em rodelas finas e coloca por cima.",
      "Tempera com orégãos e um fio de azeite."
    ],
    "labels": [
      "rápida",
      "barata"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/pa_tosta_queijo_tomate.png"
  },
  {
    "id": "pa_iogurte_granola_mel",
    "name": "Iogurte grego com granola e mel",
    "imageEmoji": "🍯",
    "mealType": "pequeno_almoco",
    "prepMinutes": 3,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.4,
    "calories": 350,
    "proteinG": 15,
    "carbsG": 42,
    "fatG": 12,
    "dietTags": [
      "saudavel",
      "vegetariana",
      "rapida_simples"
    ],
    "allergens": [
      "lactose",
      "frutos_secos"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "iogurte_grego",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "granola",
        "quantity": 40,
        "unit": "g"
      },
      {
        "ingredientId": "mel",
        "quantity": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Deita o iogurte numa taça.",
      "Junta a granola por cima.",
      "Termina com um fio de mel."
    ],
    "labels": [
      "sem preparação",
      "rápida"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/pa_iogurte_granola_mel.png"
  },
  {
    "id": "pa_smoothie_banana_manteiga_amendoim",
    "name": "Smoothie de banana e manteiga de amendoim",
    "imageEmoji": "🥤",
    "mealType": "pequeno_almoco",
    "prepMinutes": 5,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.5,
    "calories": 380,
    "proteinG": 14,
    "carbsG": 45,
    "fatG": 16,
    "dietTags": [
      "saudavel",
      "proteica",
      "vegetariana",
      "rapida_simples"
    ],
    "allergens": [
      "lactose",
      "frutos_secos"
    ],
    "equipment": [
      "liquidificadora"
    ],
    "ingredients": [
      {
        "ingredientId": "banana",
        "quantity": 0.15,
        "unit": "kg"
      },
      {
        "ingredientId": "leite",
        "quantity": 200,
        "unit": "ml"
      },
      {
        "ingredientId": "manteiga_de_amendoim",
        "quantity": 15,
        "unit": "g"
      }
    ],
    "steps": [
      "Coloca todos os ingredientes no liquidificador.",
      "Bate até ficar cremoso.",
      "Serve bem fresco."
    ],
    "labels": [
      "rápida",
      "proteica"
    ],
    "substitutions": [
      {
        "originalIngredientId": "leite",
        "substituteName": "Bebida de amêndoa",
        "reason": "opção vegan/sem lactose"
      }
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/pa_smoothie_banana_manteiga_amendoim.png"
  },
  {
    "id": "pa_smoothie_verde",
    "name": "Smoothie verde detox",
    "imageEmoji": "🥬",
    "mealType": "pequeno_almoco",
    "prepMinutes": 5,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.3,
    "calories": 220,
    "proteinG": 6,
    "carbsG": 38,
    "fatG": 4,
    "dietTags": [
      "saudavel",
      "vegan",
      "vegetariana",
      "rapida_simples",
      "sem_lactose"
    ],
    "allergens": [],
    "equipment": [
      "liquidificadora"
    ],
    "ingredients": [
      {
        "ingredientId": "espinafres",
        "quantity": 30,
        "unit": "g"
      },
      {
        "ingredientId": "banana",
        "quantity": 0.12,
        "unit": "kg"
      },
      {
        "ingredientId": "leite_de_amendoa",
        "quantity": 0.2,
        "unit": "l"
      }
    ],
    "steps": [
      "Coloca os espinafres, a banana e a bebida de amêndoa no liquidificador.",
      "Bate até ficar liso.",
      "Serve imediatamente."
    ],
    "labels": [
      "vegan",
      "detox"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/pa_smoothie_verde.png"
  },
  {
    "id": "pa_panquecas_aveia_banana",
    "name": "Panquecas de aveia e banana",
    "imageEmoji": "🥞",
    "mealType": "pequeno_almoco",
    "prepMinutes": 15,
    "difficulty": "medio",
    "servings": 2,
    "costEstimate": 1.6,
    "calories": 310,
    "proteinG": 13,
    "carbsG": 45,
    "fatG": 9,
    "dietTags": [
      "saudavel",
      "vegetariana",
      "sem_gluten"
    ],
    "allergens": [
      "ovo",
      "lactose"
    ],
    "equipment": [
      "fogao",
      "liquidificadora"
    ],
    "ingredients": [
      {
        "ingredientId": "aveia",
        "quantity": 100,
        "unit": "g"
      },
      {
        "ingredientId": "banana",
        "quantity": 0.2,
        "unit": "kg"
      },
      {
        "ingredientId": "ovos",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "leite",
        "quantity": 100,
        "unit": "ml"
      }
    ],
    "steps": [
      "Tritura a aveia até virar farinha fina.",
      "Bate tudo no liquidificador até obter uma massa lisa.",
      "Cozinha porções pequenas na frigideira antiaderente, 2 min de cada lado.",
      "Serve com fruta ou mel."
    ],
    "labels": [
      "sem glúten",
      "criança-friendly"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/pa_panquecas_aveia_banana.png"
  },
  {
    "id": "pa_rabanadas_simples",
    "name": "Rabanadas simples ao pequeno-almoço",
    "imageEmoji": "🍞",
    "mealType": "pequeno_almoco",
    "prepMinutes": 12,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 1.4,
    "calories": 330,
    "proteinG": 11,
    "carbsG": 40,
    "fatG": 13,
    "dietTags": [
      "tradicional"
    ],
    "allergens": [
      "gluten",
      "ovo",
      "lactose"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "pao_forma",
        "quantity": 4,
        "unit": "un"
      },
      {
        "ingredientId": "ovos",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "leite",
        "quantity": 100,
        "unit": "ml"
      },
      {
        "ingredientId": "acucar",
        "quantity": 15,
        "unit": "g"
      }
    ],
    "steps": [
      "Bate os ovos com o leite e o açúcar.",
      "Passa as fatias de pão pela mistura.",
      "Frita em lume médio até dourar dos dois lados.",
      "Polvilha com canela e açúcar."
    ],
    "labels": [
      "tradicional",
      "reconfortante"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/pa_rabanadas_simples.png"
  },
  {
    "id": "pa_papas_aveia_proteicas",
    "name": "Papas de aveia proteicas",
    "imageEmoji": "💪",
    "mealType": "pequeno_almoco",
    "prepMinutes": 8,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.8,
    "calories": 380,
    "proteinG": 30,
    "carbsG": 42,
    "fatG": 8,
    "dietTags": [
      "proteica",
      "saudavel"
    ],
    "allergens": [
      "lactose"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "aveia",
        "quantity": 50,
        "unit": "g"
      },
      {
        "ingredientId": "leite",
        "quantity": 200,
        "unit": "ml"
      },
      {
        "ingredientId": "proteina_em_po",
        "quantity": 30,
        "unit": "g"
      }
    ],
    "steps": [
      "Cozinha a aveia com o leite em lume brando 5 minutos.",
      "Retira do lume e deixa arrefecer 1 minuto.",
      "Mistura a proteína em pó até dissolver bem.",
      "Serve morno."
    ],
    "labels": [
      "alta proteína",
      "pós-treino"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/pa_papas_aveia_proteicas.png"
  },
  {
    "id": "pa_wrap_ovo_fiambre",
    "name": "Wrap de ovo mexido e fiambre",
    "imageEmoji": "🌯",
    "mealType": "pequeno_almoco",
    "prepMinutes": 10,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.7,
    "calories": 340,
    "proteinG": 22,
    "carbsG": 28,
    "fatG": 15,
    "dietTags": [
      "proteica",
      "rapida_simples"
    ],
    "allergens": [
      "ovo",
      "gluten",
      "lactose"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "ovos",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "fiambre",
        "quantity": 40,
        "unit": "g"
      },
      {
        "ingredientId": "queijo_fatiado",
        "quantity": 20,
        "unit": "g"
      },
      {
        "ingredientId": "pao_forma",
        "quantity": 1,
        "unit": "un"
      }
    ],
    "steps": [
      "Mexe os ovos numa frigideira em lume médio.",
      "Aquece levemente uma tortilha ou usa pão amassado como base.",
      "Recheia com o ovo mexido, fiambre e queijo.",
      "Enrola e serve."
    ],
    "labels": [
      "proteica",
      "fácil de levar"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/pa_wrap_ovo_fiambre.png"
  },
  {
    "id": "pa_chia_pudding_frutos_vermelhos",
    "name": "Chia pudding com frutos vermelhos",
    "imageEmoji": "🫐",
    "mealType": "pequeno_almoco",
    "prepMinutes": 5,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.6,
    "calories": 260,
    "proteinG": 8,
    "carbsG": 28,
    "fatG": 12,
    "dietTags": [
      "vegan",
      "vegetariana",
      "saudavel",
      "sem_lactose",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "sementes_de_chia",
        "quantity": 30,
        "unit": "g"
      },
      {
        "ingredientId": "leite_de_amendoa",
        "quantity": 0.2,
        "unit": "l"
      },
      {
        "ingredientId": "frutos_vermelhos_congelados",
        "quantity": 50,
        "unit": "g"
      }
    ],
    "steps": [
      "Mistura as sementes de chia com a bebida de amêndoa.",
      "Deixa no frigorífico pelo menos 3 horas ou de um dia para o outro.",
      "Serve coberto com os frutos vermelhos."
    ],
    "labels": [
      "vegan",
      "sem preparação de manhã"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/pa_chia_pudding_frutos_vermelhos.png"
  },
  {
    "id": "pa_iogurte_soja_aveia_mirtilo",
    "name": "Iogurte de soja com aveia e mirtilos",
    "imageEmoji": "🫐",
    "mealType": "pequeno_almoco",
    "prepMinutes": 5,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.5,
    "calories": 290,
    "proteinG": 11,
    "carbsG": 38,
    "fatG": 8,
    "dietTags": [
      "vegan",
      "vegetariana",
      "sem_lactose",
      "saudavel"
    ],
    "allergens": [
      "soja"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "iogurte_de_soja",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "aveia",
        "quantity": 30,
        "unit": "g"
      },
      {
        "ingredientId": "mirtilo",
        "quantity": 40,
        "unit": "g"
      }
    ],
    "steps": [
      "Deita o iogurte de soja numa taça.",
      "Junta a aveia e mistura.",
      "Cobre com os mirtilos."
    ],
    "labels": [
      "vegan",
      "sem lactose"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/pa_iogurte_soja_aveia_mirtilo.png"
  },
  {
    "id": "pa_ovos_mexidos_cogumelos",
    "name": "Ovos mexidos com cogumelos",
    "imageEmoji": "🍄",
    "mealType": "pequeno_almoco",
    "prepMinutes": 10,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.6,
    "calories": 300,
    "proteinG": 20,
    "carbsG": 6,
    "fatG": 21,
    "dietTags": [
      "proteica",
      "low_carb",
      "saudavel",
      "sem_gluten"
    ],
    "allergens": [
      "ovo"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "ovos",
        "quantity": 3,
        "unit": "un"
      },
      {
        "ingredientId": "cogumelos",
        "quantity": 80,
        "unit": "g"
      },
      {
        "ingredientId": "azeite",
        "quantity": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Salteia os cogumelos fatiados no azeite até dourarem.",
      "Bate os ovos e tempera.",
      "Junta aos cogumelos e mexe em lume brando até cozinhar.",
      "Serve de imediato."
    ],
    "labels": [
      "proteica",
      "low carb"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/pa_ovos_mexidos_cogumelos.png"
  },
  {
    "id": "pa_sandes_queijo_fresco_pepino",
    "name": "Sandes de queijo fresco e pepino",
    "imageEmoji": "🥒",
    "mealType": "pequeno_almoco",
    "prepMinutes": 5,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.1,
    "calories": 250,
    "proteinG": 11,
    "carbsG": 30,
    "fatG": 8,
    "dietTags": [
      "economica",
      "rapida_simples",
      "vegetariana"
    ],
    "allergens": [
      "gluten",
      "lactose"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "pao_forma",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "queijo_fresco",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "pepino",
        "quantity": 0.5,
        "unit": "un"
      }
    ],
    "steps": [
      "Barra o pão com o queijo fresco.",
      "Corta o pepino em rodelas finas.",
      "Monta a sandes e serve."
    ],
    "labels": [
      "barata",
      "sem cozinhar"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/pa_sandes_queijo_fresco_pepino.png"
  },
  {
    "id": "pa_bowl_iogurte_frutas",
    "name": "Bowl de iogurte grego com frutas variadas",
    "imageEmoji": "🍓",
    "mealType": "pequeno_almoco",
    "prepMinutes": 6,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.7,
    "calories": 300,
    "proteinG": 14,
    "carbsG": 38,
    "fatG": 8,
    "dietTags": [
      "saudavel",
      "vegetariana",
      "rapida_simples"
    ],
    "allergens": [
      "lactose"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "iogurte_grego",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "morango",
        "quantity": 50,
        "unit": "g"
      },
      {
        "ingredientId": "banana",
        "quantity": 0.1,
        "unit": "kg"
      },
      {
        "ingredientId": "mel",
        "quantity": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Corta as frutas em pedaços pequenos.",
      "Deita o iogurte numa taça.",
      "Decora com a fruta por cima.",
      "Termina com um fio de mel."
    ],
    "labels": [
      "visual",
      "saudável"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/pa_bowl_iogurte_frutas.png"
  },
  {
    "id": "pa_muffins_aveia_banana",
    "name": "Muffins de aveia e banana",
    "imageEmoji": "🧁",
    "mealType": "pequeno_almoco",
    "prepMinutes": 30,
    "difficulty": "medio",
    "servings": 6,
    "costEstimate": 0.6,
    "calories": 180,
    "proteinG": 5,
    "carbsG": 28,
    "fatG": 5,
    "dietTags": [
      "saudavel",
      "vegetariana",
      "economica"
    ],
    "allergens": [
      "ovo",
      "gluten"
    ],
    "equipment": [
      "forno"
    ],
    "ingredients": [
      {
        "ingredientId": "aveia",
        "quantity": 150,
        "unit": "g"
      },
      {
        "ingredientId": "banana",
        "quantity": 0.3,
        "unit": "kg"
      },
      {
        "ingredientId": "ovos",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "fermento",
        "quantity": 5,
        "unit": "g"
      }
    ],
    "steps": [
      "Esmaga as bananas com um garfo.",
      "Mistura com a aveia, os ovos e o fermento.",
      "Distribui por formas de muffin.",
      "Leva ao forno a 180ºC por 20 minutos."
    ],
    "labels": [
      "para a semana toda",
      "criança-friendly"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/pa_muffins_aveia_banana.png"
  },
  {
    "id": "pa_tosta_manteiga_amendoim_banana",
    "name": "Tosta de manteiga de amendoim e banana",
    "imageEmoji": "🍌",
    "mealType": "pequeno_almoco",
    "prepMinutes": 5,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.2,
    "calories": 340,
    "proteinG": 10,
    "carbsG": 42,
    "fatG": 14,
    "dietTags": [
      "saudavel",
      "vegetariana",
      "rapida_simples"
    ],
    "allergens": [
      "gluten",
      "frutos_secos"
    ],
    "equipment": [
      "torradeira"
    ],
    "ingredients": [
      {
        "ingredientId": "pao_forma_integral",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "manteiga_de_amendoim",
        "quantity": 20,
        "unit": "g"
      },
      {
        "ingredientId": "banana",
        "quantity": 0.1,
        "unit": "kg"
      }
    ],
    "steps": [
      "Torra o pão.",
      "Barra com manteiga de amendoim.",
      "Corta a banana em rodelas e coloca por cima."
    ],
    "labels": [
      "rápida",
      "energética"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/pa_tosta_manteiga_amendoim_banana.png"
  },
  {
    "id": "sn_tosta_ovo_queijo",
    "name": "Tosta de ovo e queijo",
    "imageEmoji": "🍞",
    "mealType": "snack",
    "prepMinutes": 8,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 0.9,
    "calories": 260,
    "proteinG": 14,
    "carbsG": 24,
    "fatG": 12,
    "dietTags": [
      "rapida_simples",
      "economica"
    ],
    "allergens": [
      "ovo",
      "gluten",
      "lactose"
    ],
    "equipment": [
      "torradeira",
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "pao_forma",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "ovos",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "queijo_fatiado",
        "quantity": 20,
        "unit": "g"
      }
    ],
    "steps": [
      "Torra o pão.",
      "Estrela o ovo.",
      "Monta a tosta com o queijo."
    ],
    "labels": [
      "rápida",
      "barata"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/sn_tosta_ovo_queijo.png"
  },
  {
    "id": "sn_cenoura_humus",
    "name": "Palitos de cenoura com húmus",
    "imageEmoji": "🥕",
    "mealType": "snack",
    "prepMinutes": 8,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.1,
    "calories": 180,
    "proteinG": 6,
    "carbsG": 20,
    "fatG": 8,
    "dietTags": [
      "saudavel",
      "vegan",
      "vegetariana",
      "sem_gluten",
      "sem_lactose"
    ],
    "allergens": [],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "cenoura",
        "quantity": 0.15,
        "unit": "kg"
      },
      {
        "ingredientId": "grao_de_bico_lata",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "azeite",
        "quantity": 15,
        "unit": "ml"
      },
      {
        "ingredientId": "limao",
        "quantity": 0.5,
        "unit": "un"
      }
    ],
    "steps": [
      "Corta a cenoura em palitos.",
      "Tritura o grão-de-bico com azeite e sumo de limão até obter húmus.",
      "Serve os palitos com o húmus."
    ],
    "labels": [
      "vegan",
      "saudável"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/sn_cenoura_humus.png"
  },
  {
    "id": "sn_maca_manteiga_amendoim",
    "name": "Maçã com manteiga de amendoim",
    "imageEmoji": "🍎",
    "mealType": "snack",
    "prepMinutes": 3,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 0.8,
    "calories": 220,
    "proteinG": 6,
    "carbsG": 26,
    "fatG": 11,
    "dietTags": [
      "saudavel",
      "vegetariana",
      "vegan",
      "rapida_simples",
      "sem_gluten"
    ],
    "allergens": [
      "frutos_secos"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "maca",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "manteiga_de_amendoim",
        "quantity": 20,
        "unit": "g"
      }
    ],
    "steps": [
      "Corta a maçã em fatias.",
      "Barra com a manteiga de amendoim.",
      "Serve de imediato."
    ],
    "labels": [
      "sem preparação",
      "rápida"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/sn_maca_manteiga_amendoim.png"
  },
  {
    "id": "sn_mix_frutos_secos",
    "name": "Mix de frutos secos",
    "imageEmoji": "🥜",
    "mealType": "snack",
    "prepMinutes": 1,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.2,
    "calories": 210,
    "proteinG": 6,
    "carbsG": 8,
    "fatG": 18,
    "dietTags": [
      "saudavel",
      "vegan",
      "vegetariana",
      "low_carb",
      "sem_gluten",
      "sem_lactose"
    ],
    "allergens": [
      "frutos_secos"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "amendoas",
        "quantity": 20,
        "unit": "g"
      },
      {
        "ingredientId": "nozes",
        "quantity": 15,
        "unit": "g"
      }
    ],
    "steps": [
      "Mistura as amêndoas e as nozes numa taça pequena.",
      "Serve como snack entre refeições."
    ],
    "labels": [
      "sem preparação",
      "energético"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/sn_mix_frutos_secos.png"
  },
  {
    "id": "sn_iogurte_noz_mel",
    "name": "Iogurte com noz e mel",
    "imageEmoji": "🍯",
    "mealType": "snack",
    "prepMinutes": 3,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.1,
    "calories": 230,
    "proteinG": 10,
    "carbsG": 22,
    "fatG": 11,
    "dietTags": [
      "saudavel",
      "vegetariana",
      "rapida_simples",
      "sem_gluten"
    ],
    "allergens": [
      "lactose",
      "frutos_secos"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "iogurte_natural",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "nozes",
        "quantity": 15,
        "unit": "g"
      },
      {
        "ingredientId": "mel",
        "quantity": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Deita o iogurte numa taça.",
      "Junta as nozes picadas.",
      "Termina com um fio de mel."
    ],
    "labels": [
      "rápida",
      "sem preparação"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/sn_iogurte_noz_mel.png"
  },
  {
    "id": "sn_bolinhas_energeticas_aveia",
    "name": "Bolinhas energéticas de aveia",
    "imageEmoji": "🍪",
    "mealType": "snack",
    "prepMinutes": 15,
    "difficulty": "facil",
    "servings": 6,
    "costEstimate": 0.4,
    "calories": 110,
    "proteinG": 3,
    "carbsG": 13,
    "fatG": 5,
    "dietTags": [
      "saudavel",
      "vegetariana",
      "vegan",
      "economica"
    ],
    "allergens": [
      "frutos_secos"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "aveia",
        "quantity": 120,
        "unit": "g"
      },
      {
        "ingredientId": "manteiga_de_amendoim",
        "quantity": 40,
        "unit": "g"
      },
      {
        "ingredientId": "mel",
        "quantity": 30,
        "unit": "ml"
      }
    ],
    "steps": [
      "Mistura todos os ingredientes até formar uma massa.",
      "Molda pequenas bolas com as mãos.",
      "Leva ao frigorífico 30 minutos antes de servir."
    ],
    "labels": [
      "para a semana toda",
      "energético"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/sn_bolinhas_energeticas_aveia.png"
  },
  {
    "id": "sn_queijo_fresco_tomate_cherry",
    "name": "Queijo fresco com tomate cherry",
    "imageEmoji": "🍅",
    "mealType": "snack",
    "prepMinutes": 3,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1,
    "calories": 140,
    "proteinG": 9,
    "carbsG": 6,
    "fatG": 9,
    "dietTags": [
      "saudavel",
      "vegetariana",
      "low_carb",
      "sem_gluten",
      "rapida_simples"
    ],
    "allergens": [
      "lactose"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "queijo_fresco",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "tomate_cherry",
        "quantity": 80,
        "unit": "g"
      }
    ],
    "steps": [
      "Corta o queijo fresco em cubos.",
      "Junta os tomates cherry cortados ao meio.",
      "Regue com um fio de azeite se preferires."
    ],
    "labels": [
      "sem preparação",
      "leve"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/sn_queijo_fresco_tomate_cherry.png"
  },
  {
    "id": "sn_banana_chocolate",
    "name": "Banana com chocolate negro derretido",
    "imageEmoji": "🍫",
    "mealType": "snack",
    "prepMinutes": 5,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 0.9,
    "calories": 220,
    "proteinG": 3,
    "carbsG": 38,
    "fatG": 8,
    "dietTags": [
      "vegetariana",
      "vegan",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [
      "microondas"
    ],
    "ingredients": [
      {
        "ingredientId": "banana",
        "quantity": 0.12,
        "unit": "kg"
      },
      {
        "ingredientId": "chocolate_negro",
        "quantity": 20,
        "unit": "g"
      }
    ],
    "steps": [
      "Corta a banana ao meio no sentido do comprimento.",
      "Derrete o chocolate no micro-ondas 30 segundos.",
      "Rega a banana com o chocolate derretido."
    ],
    "labels": [
      "doce",
      "rápida"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/sn_banana_chocolate.png"
  },
  {
    "id": "sn_torradas_arroz_atum",
    "name": "Torradas de arroz com atum",
    "imageEmoji": "🍘",
    "mealType": "snack",
    "prepMinutes": 5,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.1,
    "calories": 180,
    "proteinG": 16,
    "carbsG": 16,
    "fatG": 5,
    "dietTags": [
      "proteica",
      "sem_gluten",
      "rapida_simples"
    ],
    "allergens": [
      "peixe"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "atum_lata",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "maionese",
        "quantity": 5,
        "unit": "ml"
      }
    ],
    "steps": [
      "Escorre o atum e mistura com um pouco de maionese.",
      "Espalha sobre bolachas/torradas de arroz.",
      "Serve de imediato."
    ],
    "labels": [
      "sem glúten",
      "proteica"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/sn_torradas_arroz_atum.png"
  },
  {
    "id": "sn_ovo_cozido",
    "name": "Ovo cozido simples",
    "imageEmoji": "🥚",
    "mealType": "snack",
    "prepMinutes": 10,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 0.3,
    "calories": 140,
    "proteinG": 12,
    "carbsG": 1,
    "fatG": 10,
    "dietTags": [
      "proteica",
      "low_carb",
      "sem_gluten",
      "economica",
      "rapida_simples"
    ],
    "allergens": [
      "ovo"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "ovos",
        "quantity": 2,
        "unit": "un"
      }
    ],
    "steps": [
      "Coze os ovos em água 9 minutos.",
      "Arrefece em água fria e descasca.",
      "Tempera com sal e serve."
    ],
    "labels": [
      "barata",
      "pós-treino"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/sn_ovo_cozido.png"
  },
  {
    "id": "sn_smoothie_morango_iogurte",
    "name": "Smoothie de morango e iogurte",
    "imageEmoji": "🍓",
    "mealType": "snack",
    "prepMinutes": 5,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.3,
    "calories": 220,
    "proteinG": 9,
    "carbsG": 32,
    "fatG": 6,
    "dietTags": [
      "saudavel",
      "vegetariana",
      "rapida_simples"
    ],
    "allergens": [
      "lactose"
    ],
    "equipment": [
      "liquidificadora"
    ],
    "ingredients": [
      {
        "ingredientId": "morango",
        "quantity": 100,
        "unit": "g"
      },
      {
        "ingredientId": "iogurte_natural",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "mel",
        "quantity": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Coloca todos os ingredientes no liquidificador.",
      "Bate até ficar cremoso.",
      "Serve fresco."
    ],
    "labels": [
      "refrescante",
      "rápida"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/sn_smoothie_morango_iogurte.png"
  },
  {
    "id": "sn_edamame_temperado",
    "name": "Edamame temperado",
    "imageEmoji": "🫛",
    "mealType": "snack",
    "prepMinutes": 8,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.4,
    "calories": 150,
    "proteinG": 13,
    "carbsG": 10,
    "fatG": 6,
    "dietTags": [
      "vegan",
      "vegetariana",
      "proteica",
      "saudavel",
      "sem_gluten",
      "sem_lactose"
    ],
    "allergens": [
      "soja"
    ],
    "equipment": [
      "fogao"
    ],
    "ingredients": [
      {
        "ingredientId": "edamame_congelado",
        "quantity": 150,
        "unit": "g"
      },
      {
        "ingredientId": "sal",
        "quantity": 2,
        "unit": "g"
      }
    ],
    "steps": [
      "Coze o edamame em água a ferver 5 minutos.",
      "Escorre e tempera com sal.",
      "Serve morno ou frio."
    ],
    "labels": [
      "vegan",
      "proteica"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/sn_edamame_temperado.png"
  },
  {
    "id": "sn_pepino_queijo_creme",
    "name": "Palitos de pepino com queijo creme",
    "imageEmoji": "🥒",
    "mealType": "snack",
    "prepMinutes": 5,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 0.9,
    "calories": 130,
    "proteinG": 5,
    "carbsG": 6,
    "fatG": 9,
    "dietTags": [
      "saudavel",
      "vegetariana",
      "low_carb",
      "sem_gluten"
    ],
    "allergens": [
      "lactose"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "pepino",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "queijo_creme",
        "quantity": 30,
        "unit": "g"
      }
    ],
    "steps": [
      "Corta o pepino em palitos.",
      "Barra ou serve ao lado do queijo creme para molhar."
    ],
    "labels": [
      "leve",
      "sem preparação"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/sn_pepino_queijo_creme.png"
  },
  {
    "id": "sn_mini_sandes_fiambre",
    "name": "Mini sandes de fiambre",
    "imageEmoji": "🥪",
    "mealType": "snack",
    "prepMinutes": 5,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 0.9,
    "calories": 220,
    "proteinG": 11,
    "carbsG": 26,
    "fatG": 7,
    "dietTags": [
      "economica",
      "rapida_simples"
    ],
    "allergens": [
      "gluten"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "pao_forma",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "fiambre",
        "quantity": 25,
        "unit": "g"
      }
    ],
    "steps": [
      "Monta a sandes com o fiambre.",
      "Corta em triângulos pequenos.",
      "Serve como snack rápido."
    ],
    "labels": [
      "rápida",
      "barata"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/sn_mini_sandes_fiambre.png"
  },
  {
    "id": "sn_amendoas_frutos_vermelhos",
    "name": "Amêndoas e frutos vermelhos",
    "imageEmoji": "🫐",
    "mealType": "snack",
    "prepMinutes": 1,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.3,
    "calories": 190,
    "proteinG": 6,
    "carbsG": 16,
    "fatG": 12,
    "dietTags": [
      "saudavel",
      "vegan",
      "vegetariana",
      "sem_gluten",
      "sem_lactose"
    ],
    "allergens": [
      "frutos_secos"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "amendoas",
        "quantity": 20,
        "unit": "g"
      },
      {
        "ingredientId": "mirtilo",
        "quantity": 50,
        "unit": "g"
      }
    ],
    "steps": [
      "Mistura as amêndoas com os mirtilos numa taça.",
      "Serve como snack antioxidante."
    ],
    "labels": [
      "sem preparação",
      "antioxidante"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/sn_amendoas_frutos_vermelhos.png"
  },
  {
    "id": "sn_iogurte_grego_chia",
    "name": "Iogurte grego com sementes de chia",
    "imageEmoji": "🥣",
    "mealType": "snack",
    "prepMinutes": 3,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 1.2,
    "calories": 210,
    "proteinG": 13,
    "carbsG": 16,
    "fatG": 9,
    "dietTags": [
      "proteica",
      "saudavel",
      "sem_gluten"
    ],
    "allergens": [
      "lactose"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "iogurte_grego",
        "quantity": 1,
        "unit": "un"
      },
      {
        "ingredientId": "sementes_de_chia",
        "quantity": 10,
        "unit": "g"
      }
    ],
    "steps": [
      "Deita o iogurte numa taça.",
      "Polvilha com as sementes de chia.",
      "Deixa repousar 5 minutos antes de comer."
    ],
    "labels": [
      "proteica",
      "fibra"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/sn_iogurte_grego_chia.png"
  },
  {
    "id": "sn_tosta_integral_queijo_creme",
    "name": "Tosta integral com queijo creme",
    "imageEmoji": "🍞",
    "mealType": "snack",
    "prepMinutes": 5,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 0.9,
    "calories": 210,
    "proteinG": 8,
    "carbsG": 24,
    "fatG": 9,
    "dietTags": [
      "saudavel",
      "vegetariana",
      "rapida_simples"
    ],
    "allergens": [
      "gluten",
      "lactose"
    ],
    "equipment": [
      "torradeira"
    ],
    "ingredients": [
      {
        "ingredientId": "pao_forma_integral",
        "quantity": 2,
        "unit": "un"
      },
      {
        "ingredientId": "queijo_creme",
        "quantity": 30,
        "unit": "g"
      }
    ],
    "steps": [
      "Torra o pão integral.",
      "Barra com o queijo creme.",
      "Serve de imediato."
    ],
    "labels": [
      "rápida",
      "integral"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/sn_tosta_integral_queijo_creme.png"
  },
  {
    "id": "sn_batata_doce_airfryer_palitos",
    "name": "Palitos de batata-doce na airfryer",
    "imageEmoji": "🍠",
    "mealType": "snack",
    "prepMinutes": 20,
    "difficulty": "facil",
    "servings": 2,
    "costEstimate": 1,
    "calories": 160,
    "proteinG": 2,
    "carbsG": 32,
    "fatG": 3,
    "dietTags": [
      "saudavel",
      "vegan",
      "vegetariana",
      "economica",
      "sem_gluten"
    ],
    "allergens": [],
    "equipment": [
      "airfryer"
    ],
    "ingredients": [
      {
        "ingredientId": "batata_doce",
        "quantity": 0.3,
        "unit": "kg"
      },
      {
        "ingredientId": "azeite",
        "quantity": 10,
        "unit": "ml"
      }
    ],
    "steps": [
      "Corta a batata-doce em palitos finos.",
      "Tempera com azeite e sal.",
      "Airfryer 180ºC durante 15 minutos, agitando a meio."
    ],
    "labels": [
      "airfryer",
      "vegan"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/sn_batata_doce_airfryer_palitos.png"
  },
  {
    "id": "sn_bolachas_arroz_manteiga_amendoim",
    "name": "Bolachas de arroz com manteiga de amendoim",
    "imageEmoji": "🍚",
    "mealType": "snack",
    "prepMinutes": 3,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 0.8,
    "calories": 190,
    "proteinG": 6,
    "carbsG": 18,
    "fatG": 11,
    "dietTags": [
      "saudavel",
      "vegetariana",
      "vegan",
      "sem_gluten"
    ],
    "allergens": [
      "frutos_secos"
    ],
    "equipment": [],
    "ingredients": [
      {
        "ingredientId": "manteiga_de_amendoim",
        "quantity": 25,
        "unit": "g"
      }
    ],
    "steps": [
      "Barra as bolachas de arroz com a manteiga de amendoim.",
      "Serve de imediato."
    ],
    "labels": [
      "sem glúten",
      "rápida"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/sn_bolachas_arroz_manteiga_amendoim.png"
  },
  {
    "id": "sn_gelado_banana_caseiro",
    "name": "Gelado de banana caseiro",
    "imageEmoji": "🍌",
    "mealType": "snack",
    "prepMinutes": 10,
    "difficulty": "facil",
    "servings": 1,
    "costEstimate": 0.6,
    "calories": 140,
    "proteinG": 2,
    "carbsG": 32,
    "fatG": 1,
    "dietTags": [
      "vegan",
      "vegetariana",
      "saudavel",
      "sem_lactose",
      "sem_gluten",
      "economica"
    ],
    "allergens": [],
    "equipment": [
      "liquidificadora"
    ],
    "ingredients": [
      {
        "ingredientId": "banana",
        "quantity": 0.2,
        "unit": "kg"
      }
    ],
    "steps": [
      "Corta a banana em rodelas e congela por pelo menos 3 horas.",
      "Tritura no liquidificador até obter uma textura cremosa tipo gelado.",
      "Serve de imediato."
    ],
    "labels": [
      "vegan",
      "sobremesa saudável"
    ],
    "imageUrl": "https://jvvwwtaiduvllwsedsua.supabase.co/storage/v1/object/public/recipe-images/sn_gelado_banana_caseiro.png"
  }
];

export function getRecipe(id: string) {
  return RECIPES.find((r) => r.id === id)!;
}
