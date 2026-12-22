import recipesRaw from '../data/recipesData.json';
import productDetailsRaw from '../data/productDetailsData.json';
import { getFoodUrl } from './foodUrl';

export interface EnrichedRecipe {
  id: string;
  title: string;
  category: string;
  prepTime: string;
  cookTime: string;
  totalTime: string;
  servings: string;
  calories: string;
  difficulty: string;
  tag: string;
  description: string;
  image: string;
  badgeColor: string;
  ingredients: string[];
  instructions: Array<{
    stepNumber: number;
    title: string;
    instruction: string;
  }>;
  nutritionHighlights: Array<{
    label: string;
    value: string;
    unit: string;
    color: string;
  }>;
  chefTips: string[];
  foodId?: string;
  foodName?: string;
  foodUrl?: string;
  foodImage?: string;
  foodCategory?: string;
}

interface RawRecipeItem {
  id: string;
  title?: string;
  category?: string;
  prepTime?: string;
  time?: string;
  servings?: string;
  calories?: string;
  difficulty?: string;
  tag?: string;
  description?: string;
  image?: string;
  badgeColor?: string;
}

/**
 * Returns all unique recipe IDs across recipesData.json and productDetailsData.json
 */
export function getAllRecipeIds(): string[] {
  const ids = new Set<string>();

  // 1. Add all from recipesData.json
  for (const r of recipesRaw as RawRecipeItem[]) {
    if (r.id) {
      ids.add(r.id.trim());
    }
  }

  // 2. Add all embedded recipes from productDetailsData.json
  const products = productDetailsRaw as Record<string, any>;
  for (const item of Object.values(products)) {
    if (Array.isArray(item.recipes)) {
      for (const r of item.recipes as RawRecipeItem[]) {
        if (r && r.id && typeof r.id === 'string') {
          ids.add(r.id.trim());
        }
      }
    }
  }

  return Array.from(ids);
}

/**
 * Generates tailored, realistic ingredients based on the recipe title and food item.
 */
function buildIngredients(title: string, foodName: string): string[] {
  const lower = title.toLowerCase();

  if (lower.includes('smoothie') || lower.includes('shake') || lower.includes('drink') || lower.includes('beverage') || lower.includes('juice')) {
    return [
      `1 cup wholesome fresh ${foodName} (rinsed and portioned)`,
      '1 cup chilled unsweetened almond milk, coconut water, or kefir',
      '1 tablespoon organic chia seeds or golden flaxseeds',
      '1/2 frozen ripe banana for rich, natural velvety creaminess',
      '1 teaspoon pure raw honey, dates, or organic maple syrup',
      'Fresh garden mint leaves and a handful of ice cubes',
    ];
  }

  if (lower.includes('salad') || lower.includes('toss') || lower.includes('medley')) {
    return [
      `1.5 cups fresh ${foodName} (sliced or diced into bite-sized cuts)`,
      '2 cups crisp organic baby greens (baby spinach, rocket arugula, watercress)',
      '1/4 cup toasted walnuts, pumpkin seeds, or sliced almonds',
      '1.5 tablespoons cold-pressed extra virgin olive oil or avocado oil',
      '1 tablespoon freshly squeezed organic lemon juice or raw apple cider vinegar',
      'A pinch of pink Himalayan sea salt and freshly cracked black peppercorns',
    ];
  }

  if (lower.includes('soup') || lower.includes('broth') || lower.includes('stew')) {
    return [
      `2 cups prepared ${foodName} (chopped into even chunks)`,
      '3 cups low-sodium vegetable or fragrant bone broth',
      '2 cloves fresh garlic (crushed) and 1 small yellow onion (diced)',
      '1 tablespoon cold-pressed olive oil or grass-fed ghee',
      '1 sprig fresh thyme and a fragrant bay leaf',
      'Himalayan salt and cracked pepper to taste',
    ];
  }

  if (lower.includes('curry') || lower.includes('masala') || lower.includes('dal') || lower.includes('sauté') || lower.includes('saute') || lower.includes('stir-fry')) {
    return [
      `2 cups freshly prepared ${foodName}`,
      '1 tablespoon cold-pressed coconut oil, mustard oil, or pure ghee',
      '1 teaspoon whole cumin seeds and 1/2 teaspoon turmeric powder',
      '1 inch fresh ginger root (grated) and 2 garlic cloves (minced)',
      '1 small ripe tomato (pureed) and fresh coriander leaves for garnish',
      'Natural rock salt to taste',
    ];
  }

  if (lower.includes('roast') || lower.includes('bake') || lower.includes('grilled') || lower.includes('steak')) {
    return [
      `Generous portion of prepared ${foodName} (cleaned and patted dry)`,
      '1.5 tablespoons cold-pressed olive oil or melted grass-fed ghee',
      '1 teaspoon smoked paprika or dried Italian herbs (rosemary & thyme)',
      '2 cloves garlic, finely minced',
      'Coarse sea salt and cracked black peppercorns',
      'Lemon wedges for a bright, zesty citrus finish',
    ];
  }

  if (lower.includes('pudding') || lower.includes('jelly') || lower.includes('kadalpasi') || lower.includes('agar')) {
    return [
      `1 serving pure ${foodName} (soaked/prepped per guide)`,
      '1.5 cups almond milk, light coconut milk, or filtered water',
      '1 to 2 teaspoons pure raw honey, soaked date paste, or jaggery',
      '1/4 teaspoon freshly crushed green cardamom',
      'Fresh diced seasonal berries, mango, or rose petals for topping',
    ];
  }

  if (lower.includes('egg') || lower.includes('omelette') || lower.includes('boiled') || lower.includes('poached')) {
    return [
      `2 fresh ${foodName} (room temperature)`,
      '1 cup fresh baby spinach or mixed herbs (chopped)',
      '1 teaspoon cold-pressed olive oil or pure grass-fed butter',
      '1/4 teaspoon crushed black pepper and pinch of pink salt',
      'Whole-grain sourdough or millet toast alongside',
    ];
  }

  if (lower.includes('elixir') || lower.includes('tea') || lower.includes('infusion') || lower.includes('ushnodaka') || lower.includes('water')) {
    return [
      `1 tablespoon fresh or lightly crushed ${foodName}`,
      '1.5 cups warm or gently simmered filtered water',
      '1/2 inch fresh ginger coin & 2-3 tulsi or mint leaves',
      '1/2 teaspoon fresh lemon juice (added after steeping)',
    ];
  }

  if (lower.includes('dressing') || lower.includes('vinaigrette')) {
    return [
      `1.5 tablespoons pure ${foodName}`,
      '1 tablespoon freshly squeezed lemon juice or apple cider vinegar',
      '2 cups crisp mixed seasonal greens & shredded carrots',
      '1 teaspoon toasted sesame or sunflower seeds',
      'Pinch of sea salt and freshly ground black pepper',
    ];
  }

  // Default wholesome bowl / breakfast preparation
  return [
    `1 cup wholesome ${foodName} (finely sliced, grated, or gently flaked)`,
    '1/2 cup cooked quinoa, warm rolled oats, or crisp seasonal greens',
    '2 tablespoons mixed toasted superfood seeds (chia, pumpkin, and flax)',
    '1 tablespoon virgin cold-pressed oil, pure coconut butter, or raw organic honey',
    'A warming pinch of ground Ceylon cinnamon or freshly crushed cardamom',
  ];
}

/**
 * Generates tailored step-by-step instructions.
 */
function buildInstructions(title: string, foodName: string): Array<{ stepNumber: number; title: string; instruction: string }> {
  const lower = title.toLowerCase();

  if (lower.includes('smoothie') || lower.includes('shake') || lower.includes('drink') || lower.includes('juice')) {
    return [
      {
        stepNumber: 1,
        title: 'Mise en Place & Prep',
        instruction: `Carefully inspect and portion the fresh ${foodName}. Peel, rinse, or chop complementary ingredients into blendable portions.`,
      },
      {
        stepNumber: 2,
        title: 'Layer & High-Speed Blend',
        instruction: 'Pour the chilled liquid base into your blender first, followed by softer produce, seeds, and sweetener. Blend on high for 60 to 90 seconds until thoroughly emulsified and silky.',
      },
      {
        stepNumber: 3,
        title: 'Garnish & Savor Fresh',
        instruction: 'Pour into a chilled glass. Top with a sprinkle of chia seeds and fresh mint. Drink promptly within 20 minutes to absorb optimal active living enzymes.',
      },
    ];
  }

  if (lower.includes('pudding') || lower.includes('jelly') || lower.includes('kadalpasi') || lower.includes('agar')) {
    return [
      {
        stepNumber: 1,
        title: 'Hydrate & Dissolve Gently',
        instruction: `Soak or hydrate ${foodName} briefly, then simmer gently in light coconut milk or filtered water until silky and completely blended.`,
      },
      {
        stepNumber: 2,
        title: 'Infuse Aromatics & Chill',
        instruction: 'Whisk in cardamom and natural sweetener off the heat. Pour into serving bowls and chill until delicately set.',
      },
      {
        stepNumber: 3,
        title: 'Top & Serve Chilled',
        instruction: 'Garnish with fresh berries, sliced fruit, or chopped pistachios and enjoy cool as a light prebiotic dessert.',
      },
    ];
  }

  if (lower.includes('egg') || lower.includes('omelette') || lower.includes('boiled') || lower.includes('poached')) {
    return [
      {
        stepNumber: 1,
        title: 'Gentle Temperature Cook',
        instruction: `Prepare ${foodName} gently over low-to-medium heat (soft-boiled 6.5 mins, poached, or softly folded) to keep lipids unoxidized and delicate proteins tender.`,
      },
      {
        stepNumber: 2,
        title: 'Pair with Greens & Herbs',
        instruction: 'Plate beside lightly sautéed spinach, diced tomatoes, or fresh chives drizzled with a touch of olive oil.',
      },
      {
        stepNumber: 3,
        title: 'Season & Enjoy Warm',
        instruction: 'Finish with freshly cracked black pepper, sea salt, and whole-grain toast or steamed sweet potato.',
      },
    ];
  }

  if (lower.includes('elixir') || lower.includes('tea') || lower.includes('infusion') || lower.includes('ushnodaka') || lower.includes('water')) {
    return [
      {
        stepNumber: 1,
        title: 'Heat Water Cleanly',
        instruction: 'Bring filtered water just to a gentle simmer (do not violently boil delicate botanical compounds).',
      },
      {
        stepNumber: 2,
        title: 'Steep Covered',
        instruction: `Pour over prepared ${foodName} and aromatics, cover with a lid, and steep for 4 to 7 minutes to trap volatile essential oils.`,
      },
      {
        stepNumber: 3,
        title: 'Strain & Sip Mindfully',
        instruction: 'Strain into a warm glass cup, add a squeeze of lemon once comfortably warm, and sip slowly.',
      },
    ];
  }

  if (lower.includes('salad') || lower.includes('toss') || lower.includes('dressing')) {
    return [
      {
        stepNumber: 1,
        title: 'Wash & Crisp Produce',
        instruction: `Thoroughly rinse ${foodName} and mixed greens in cool water. Pat completely dry using clean kitchen towels or a salad spinner for peak crispness.`,
      },
      {
        stepNumber: 2,
        title: 'Emulsify Vinaigrette',
        instruction: 'In a small glass bowl, briskly whisk together the cold-pressed olive oil, fresh lemon juice, sea salt, and black pepper until golden and emulsified.',
      },
      {
        stepNumber: 3,
        title: 'Toss, Garnish & Serve',
        instruction: `In a wide wooden salad bowl, fold ${foodName} gently with the greens and toasted seeds. Drizzle the light vinaigrette immediately before serving to maintain delightful crunch.`,
      },
    ];
  }

  if (lower.includes('curry') || lower.includes('sauté') || lower.includes('stir-fry') || lower.includes('masala')) {
    return [
      {
        stepNumber: 1,
        title: 'Temper Aromatics',
        instruction: 'Gently heat the cold-pressed oil or ghee in a heavy-bottomed skillet over medium heat. Add cumin seeds, allowing them to sizzle and release aromatic essential oils.',
      },
      {
        stepNumber: 2,
        title: `Simmer with ${foodName}`,
        instruction: `Stir in minced ginger, garlic, and ground spices for 30 seconds. Add prepared ${foodName}, coat evenly, and cook gently until tender while preserving vibrant color and micronutrients.`,
      },
      {
        stepNumber: 3,
        title: 'Finish & Rest',
        instruction: 'Turn off the heat, season with rock salt, and scatter fresh coriander over top. Allow to rest for 3 minutes before pairing with steamed whole grains or warm flatbread.',
      },
    ];
  }

  return [
    {
      stepNumber: 1,
      title: 'Prepare & Clean',
      instruction: `Select and portion high-quality wholesome ${foodName}. Slice, dice, or lightly chop to uniform size for balanced flavor and mouthfeel.`,
    },
    {
      stepNumber: 2,
      title: 'Assemble Wholesome Bowl',
      instruction: `Layer your warm base grains, crisp seasonal greens, or yogurt into a wide bowl. Arrange ${foodName} elegantly alongside complimentary superfood seeds and nuts.`,
    },
    {
      stepNumber: 3,
      title: 'Season & Savor Mindfully',
      instruction: 'Drizzle with cold-pressed natural dressing or honey, dust with fragrant spices, and savor mindfully in a calm dining environment to promote optimal digestion.',
    },
  ];
}

/**
 * Enriches a raw recipe item into a full presentation object.
 */
function enrichRecipeRecord(
  raw: RawRecipeItem,
  fallbackFood?: { id: string; name: string; image: string; category: string }
): EnrichedRecipe {
  const foodName = fallbackFood?.name || raw.title?.replace(/^(Fresh |Wholesome |Nutritious |Gourmet )/i, '').split(' ')[0] || 'Healthy Produce';
  const foodCategory = fallbackFood?.category || raw.category || 'Healthy Food';
  const title = raw.title || `Nutritious ${foodName} Bowl`;
  const category = raw.category || (title.toLowerCase().includes('smoothie') ? 'Smoothie' : title.toLowerCase().includes('salad') ? 'Salad' : 'Healthy Meal');
  const prepTime = raw.prepTime || raw.time || '15 mins';
  const cookTime = '10 mins';
  const totalTime = '25 mins';
  const servings = raw.servings || '2 servings';
  const calories = raw.calories || '220 kcal';
  const difficulty = raw.difficulty || 'Easy';
  const tag = raw.tag || 'Nutrient Dense';

  const description =
    raw.description ||
    `A delicious, nutrient-dense culinary creation celebrating wholesome ${foodName}. Carefully balanced with complementary whole foods for sustained daily energy, gentle digestion, and cellular nourishment.`;

  const image =
    raw.image &&
    (raw.image.startsWith('/recipes/images/') || raw.image.startsWith('/beverages/images/'))
      ? raw.image
      : '/recipes/images/healthy-recipes-placeholder.webp';

  const badgeColor =
    raw.badgeColor ||
    'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/80 dark:text-emerald-300 dark:border-emerald-800';

  const ingredients = buildIngredients(title, foodName);
  const instructions = buildInstructions(title, foodName);

  const nutritionHighlights = [
    { label: 'Energy', value: calories.replace(/[^0-9]/g, '') || '220', unit: 'kcal', color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/50' },
    { label: 'Dietary Fiber', value: '6.5', unit: 'g', color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50' },
    { label: 'Clean Protein', value: '8.2', unit: 'g', color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/50' },
    { label: 'Healthy Fats', value: '9.4', unit: 'g', color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/50' },
  ];

  const chefTips = [
    `Always prioritize fresh, organic ${foodName} to preserve natural biological phytonutrients and clean aroma.`,
    'Avoid high sustained heat when cooking to protect heat-sensitive vitamins and delicate plant enzymes.',
    'Store any leftovers in an airtight glass container in the refrigerator and consume within 24–48 hours for maximum freshness.',
  ];

  return {
    id: raw.id,
    title,
    category,
    prepTime,
    cookTime,
    totalTime,
    servings,
    calories,
    difficulty,
    tag,
    description,
    image,
    badgeColor,
    ingredients,
    instructions,
    nutritionHighlights,
    chefTips,
    foodId: fallbackFood?.id,
    foodName,
    foodUrl: fallbackFood?.id ? getFoodUrl(fallbackFood.id, fallbackFood.category) : undefined,
    foodImage: fallbackFood?.image,
    foodCategory,
  };
}

/**
 * Looks up any recipe by its unique ID across the entire database.
 */
export function getRecipeById(rawId: string): EnrichedRecipe | null {
  if (!rawId) return null;
  const targetId = decodeURIComponent(rawId).trim().toLowerCase();

  // 1. Search in recipesData.json
  for (const r of recipesRaw as RawRecipeItem[]) {
    if (r.id && r.id.toLowerCase() === targetId) {
      return enrichRecipeRecord(r);
    }
  }

  // 2. Search in productDetailsData.json under .recipes
  const products = productDetailsRaw as Record<string, any>;
  for (const [prodKey, prod] of Object.entries(products)) {
    if (Array.isArray(prod.recipes)) {
      for (const r of prod.recipes as RawRecipeItem[]) {
        if (r.id && r.id.toLowerCase() === targetId) {
          return enrichRecipeRecord(r, {
            id: prodKey,
            name: prod.name || prodKey,
            image: prod.image,
            category: prod.category,
          });
        }
      }
    }
  }

  // 3. Fallback: match without "recipe-" prefix or check if food item ID was passed
  const strippedId = targetId.replace(/^recipe-/, '');
  for (const [prodKey, prod] of Object.entries(products)) {
    if (prodKey.toLowerCase() === strippedId || prodKey.toLowerCase() === targetId) {
      const scoreVal = Number(prod.healthScore?.overall ?? prod.score ?? prod.rating ?? 8.5);
      if (prod.badgeType === 'danger' || prod.badgeType === 'warning' || scoreVal < 7.5) {
        return null;
      }
      if (Array.isArray(prod.recipes) && prod.recipes.length > 0) {
        const firstValid = (prod.recipes as RawRecipeItem[]).find((r) => r && r.id && r.title);
        if (firstValid) {
          return enrichRecipeRecord(firstValid, {
            id: prodKey,
            name: prod.name || prodKey,
            image: prod.image,
            category: prod.category,
          });
        }
      }
      // Synthesize a recipe for healthy foods if requested directly
      return enrichRecipeRecord(
        {
          id: `recipe-${prodKey}-1`,
          title: `Fresh Wholesome ${prod.name || prodKey} Bowl`,
          prepTime: '15 mins',
          servings: '2 servings',
          calories: '210 kcal',
          difficulty: 'Easy',
          image: '/recipes/images/healthy-recipes-placeholder.webp',
        },
        {
          id: prodKey,
          name: prod.name || prodKey,
          image: prod.image,
          category: prod.category,
        }
      );
    }
  }

  return null;
}
