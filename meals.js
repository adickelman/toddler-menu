// Meal database for 1-year-old: soft, whole foods, high protein/fat, limited grains
// Each meal has: name, description, portion, ingredients (with quantities for 1 serving)

const MEAL_DB = {
  breakfast: [
    {
      name: "Scrambled Eggs & Avocado",
      desc: "Soft scrambled eggs with mashed avocado",
      portion: "1 egg + 1/4 avocado",
      ingredients: [
        { item: "Eggs", qty: 1, unit: "large", category: "Protein" },
        { item: "Avocado", qty: 0.25, unit: "whole", category: "Produce" },
        { item: "Butter", qty: 0.5, unit: "tsp", category: "Dairy" }
      ]
    },
    {
      name: "Greek Yogurt & Banana",
      desc: "Full-fat Greek yogurt with mashed banana",
      portion: "1/3 cup yogurt + 1/2 banana",
      ingredients: [
        { item: "Full-Fat Greek Yogurt", qty: 0.33, unit: "cup", category: "Dairy" },
        { item: "Banana", qty: 0.5, unit: "whole", category: "Produce" }
      ]
    },
    {
      name: "Egg Yolk & Sweet Potato",
      desc: "Soft-cooked egg yolk with mashed sweet potato",
      portion: "1 egg yolk + 1/4 cup sweet potato",
      ingredients: [
        { item: "Eggs", qty: 1, unit: "large", category: "Protein" },
        { item: "Sweet Potato", qty: 0.25, unit: "whole", category: "Produce" },
        { item: "Butter", qty: 0.5, unit: "tsp", category: "Dairy" }
      ]
    },
    {
      name: "Yogurt & Blueberry Mash",
      desc: "Greek yogurt with smashed blueberries",
      portion: "1/3 cup yogurt + 2 tbsp blueberries",
      ingredients: [
        { item: "Full-Fat Greek Yogurt", qty: 0.33, unit: "cup", category: "Dairy" },
        { item: "Blueberries", qty: 2, unit: "tbsp", category: "Produce" }
      ]
    },
    {
      name: "Scrambled Eggs & Cheese",
      desc: "Soft scrambled eggs with melted cheddar",
      portion: "1 egg + 1 tbsp cheese",
      ingredients: [
        { item: "Eggs", qty: 1, unit: "large", category: "Protein" },
        { item: "Cheddar Cheese", qty: 1, unit: "tbsp shredded", category: "Dairy" },
        { item: "Butter", qty: 0.5, unit: "tsp", category: "Dairy" }
      ]
    },
    {
      name: "Avocado & Yogurt Bowl",
      desc: "Mashed avocado swirled into Greek yogurt",
      portion: "1/4 avocado + 1/4 cup yogurt",
      ingredients: [
        { item: "Avocado", qty: 0.25, unit: "whole", category: "Produce" },
        { item: "Full-Fat Greek Yogurt", qty: 0.25, unit: "cup", category: "Dairy" }
      ]
    },
    {
      name: "Egg & Banana Pancake",
      desc: "Grain-free pancake (egg + mashed banana)",
      portion: "1 small pancake",
      ingredients: [
        { item: "Eggs", qty: 1, unit: "large", category: "Protein" },
        { item: "Banana", qty: 0.5, unit: "whole", category: "Produce" },
        { item: "Coconut Oil", qty: 0.5, unit: "tsp", category: "Pantry" }
      ]
    }
  ],
  lunch: [
    {
      name: "Ground Beef & Carrots",
      desc: "Soft ground beef with steamed mashed carrots",
      portion: "2 oz beef + 2 tbsp carrots",
      ingredients: [
        { item: "Ground Beef 85/15", qty: 2, unit: "oz", category: "Meat" },
        { item: "Carrots", qty: 1, unit: "medium", category: "Produce" },
        { item: "Olive Oil", qty: 0.5, unit: "tsp", category: "Pantry" }
      ]
    },
    {
      name: "Beef & Sweet Potato Mash",
      desc: "Ground beef mixed with mashed sweet potato",
      portion: "2 oz beef + 1/4 cup sweet potato",
      ingredients: [
        { item: "Ground Beef 85/15", qty: 2, unit: "oz", category: "Meat" },
        { item: "Sweet Potato", qty: 0.25, unit: "whole", category: "Produce" },
        { item: "Butter", qty: 0.5, unit: "tsp", category: "Dairy" }
      ]
    },
    {
      name: "Egg Salad Mash",
      desc: "Mashed hard-boiled egg with avocado",
      portion: "1 egg + 1/4 avocado",
      ingredients: [
        { item: "Eggs", qty: 1, unit: "large", category: "Protein" },
        { item: "Avocado", qty: 0.25, unit: "whole", category: "Produce" }
      ]
    },
    {
      name: "Beef & Avocado Bowl",
      desc: "Ground beef with mashed avocado and soft peas",
      portion: "2 oz beef + 1/4 avocado",
      ingredients: [
        { item: "Ground Beef 85/15", qty: 2, unit: "oz", category: "Meat" },
        { item: "Avocado", qty: 0.25, unit: "whole", category: "Produce" },
        { item: "Frozen Peas", qty: 2, unit: "tbsp", category: "Frozen" }
      ]
    },
    {
      name: "Chicken & Butternut Squash",
      desc: "Shredded chicken with mashed butternut squash",
      portion: "1.5 oz chicken + 1/4 cup squash",
      ingredients: [
        { item: "Chicken Thighs (boneless)", qty: 1.5, unit: "oz", category: "Meat" },
        { item: "Butternut Squash", qty: 0.25, unit: "cup cubed", category: "Produce" },
        { item: "Butter", qty: 0.5, unit: "tsp", category: "Dairy" }
      ]
    },
    {
      name: "Beef & Zucchini",
      desc: "Ground beef with soft steamed zucchini",
      portion: "2 oz beef + 2 tbsp zucchini",
      ingredients: [
        { item: "Ground Beef 85/15", qty: 2, unit: "oz", category: "Meat" },
        { item: "Zucchini", qty: 0.25, unit: "whole", category: "Produce" },
        { item: "Olive Oil", qty: 0.5, unit: "tsp", category: "Pantry" }
      ]
    },
    {
      name: "Salmon & Avocado",
      desc: "Flaked soft salmon with mashed avocado",
      portion: "1.5 oz salmon + 1/4 avocado",
      ingredients: [
        { item: "Wild Salmon Fillet", qty: 1.5, unit: "oz", category: "Meat" },
        { item: "Avocado", qty: 0.25, unit: "whole", category: "Produce" },
        { item: "Olive Oil", qty: 0.5, unit: "tsp", category: "Pantry" }
      ]
    }
  ],
  dinner: [
    {
      name: "Beef Stew Mash",
      desc: "Slow-cooked beef with soft carrots and potato",
      portion: "2 oz beef + 2 tbsp veg",
      ingredients: [
        { item: "Beef Stew Meat", qty: 2, unit: "oz", category: "Meat" },
        { item: "Carrots", qty: 0.5, unit: "medium", category: "Produce" },
        { item: "Potato", qty: 0.25, unit: "whole", category: "Produce" },
        { item: "Butter", qty: 0.5, unit: "tsp", category: "Dairy" }
      ]
    },
    {
      name: "Ground Beef & Broccoli",
      desc: "Ground beef with steamed soft broccoli florets",
      portion: "2 oz beef + 2 tbsp broccoli",
      ingredients: [
        { item: "Ground Beef 85/15", qty: 2, unit: "oz", category: "Meat" },
        { item: "Broccoli", qty: 2, unit: "florets", category: "Produce" },
        { item: "Butter", qty: 0.5, unit: "tsp", category: "Dairy" }
      ]
    },
    {
      name: "Lamb & Sweet Potato",
      desc: "Soft ground lamb with mashed sweet potato",
      portion: "2 oz lamb + 1/4 cup sweet potato",
      ingredients: [
        { item: "Ground Lamb", qty: 2, unit: "oz", category: "Meat" },
        { item: "Sweet Potato", qty: 0.25, unit: "whole", category: "Produce" },
        { item: "Olive Oil", qty: 0.5, unit: "tsp", category: "Pantry" }
      ]
    },
    {
      name: "Beef & Pea Puree",
      desc: "Ground beef with smooth pea puree",
      portion: "2 oz beef + 2 tbsp peas",
      ingredients: [
        { item: "Ground Beef 85/15", qty: 2, unit: "oz", category: "Meat" },
        { item: "Frozen Peas", qty: 2, unit: "tbsp", category: "Frozen" },
        { item: "Butter", qty: 0.5, unit: "tsp", category: "Dairy" }
      ]
    },
    {
      name: "Meatballs & Squash",
      desc: "Soft beef meatballs with butternut squash mash",
      portion: "2 small meatballs + 1/4 cup squash",
      ingredients: [
        { item: "Ground Beef 85/15", qty: 2, unit: "oz", category: "Meat" },
        { item: "Eggs", qty: 0.25, unit: "large", category: "Protein" },
        { item: "Butternut Squash", qty: 0.25, unit: "cup cubed", category: "Produce" },
        { item: "Olive Oil", qty: 0.5, unit: "tsp", category: "Pantry" }
      ]
    },
    {
      name: "Beef Liver & Apple",
      desc: "Pureed beef liver with steamed apple",
      portion: "1 oz liver + 2 tbsp apple",
      ingredients: [
        { item: "Beef Liver", qty: 1, unit: "oz", category: "Meat" },
        { item: "Apple", qty: 0.25, unit: "whole", category: "Produce" },
        { item: "Butter", qty: 0.5, unit: "tsp", category: "Dairy" }
      ]
    },
    {
      name: "Bison & Carrot Mash",
      desc: "Ground bison with steamed carrot puree",
      portion: "2 oz bison + 2 tbsp carrots",
      ingredients: [
        { item: "Ground Bison", qty: 2, unit: "oz", category: "Meat" },
        { item: "Carrots", qty: 1, unit: "medium", category: "Produce" },
        { item: "Butter", qty: 0.5, unit: "tsp", category: "Dairy" }
      ]
    }
  ]
};

// Generate a weekly menu following the rules:
// - Red meat at least once per day
// - High in eggs, healthy fats
// - Soft foods
// - Limited grains
function generateWeeklyMenu() {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const menu = {};

  for (const day of days) {
    // Pick meals ensuring red meat appears at least once per day
    const breakfast = pickRandom(MEAL_DB.breakfast);

    // Decide which meal gets the red meat
    // Lunch and dinner pools both have red meat options
    const redMeatLunch = MEAL_DB.lunch.filter(m =>
      m.ingredients.some(i => ['Ground Beef 85/15', 'Beef Stew Meat', 'Ground Lamb', 'Ground Bison', 'Beef Liver'].includes(i.item))
    );
    const redMeatDinner = MEAL_DB.dinner.filter(m =>
      m.ingredients.some(i => ['Ground Beef 85/15', 'Beef Stew Meat', 'Ground Lamb', 'Ground Bison', 'Beef Liver'].includes(i.item))
    );

    let lunch, dinner;

    // Randomly decide if red meat is at lunch, dinner, or both
    const redMeatSlot = Math.random();
    if (redMeatSlot < 0.3) {
      // Red meat at lunch only
      lunch = pickRandom(redMeatLunch);
      dinner = pickRandom(MEAL_DB.dinner);
    } else if (redMeatSlot < 0.6) {
      // Red meat at dinner only
      lunch = pickRandom(MEAL_DB.lunch);
      dinner = pickRandom(redMeatDinner);
    } else {
      // Red meat at both
      lunch = pickRandom(redMeatLunch);
      dinner = pickRandom(redMeatDinner);
    }

    menu[day] = {
      breakfast: { ...breakfast },
      lunch: { ...lunch },
      dinner: { ...dinner }
    };
  }

  return menu;
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Aggregate ingredients from a weekly menu into a grocery list
function generateGroceryList(menu) {
  const aggregated = {};

  for (const day of Object.values(menu)) {
    for (const mealType of ['breakfast', 'lunch', 'dinner']) {
      const meal = day[mealType];
      if (!meal || !meal.ingredients) continue;
      for (const ing of meal.ingredients) {
        const key = ing.item;
        if (!aggregated[key]) {
          aggregated[key] = {
            item: ing.item,
            qty: 0,
            unit: ing.unit,
            category: ing.category,
            checked: false
          };
        }
        aggregated[key].qty += ing.qty;
      }
    }
  }

  // Round and format quantities, then calculate purchase amounts
  const groceryList = Object.values(aggregated).map(item => {
    const purchase = calculatePurchaseAmount(item);
    return { ...item, qty: Math.ceil(item.qty * 10) / 10, purchaseQty: purchase.qty, purchaseUnit: purchase.unit };
  });

  // Sort by category
  groceryList.sort((a, b) => a.category.localeCompare(b.category));
  return groceryList;
}

function calculatePurchaseAmount(item) {
  // Convert accumulated recipe quantities to purchase amounts
  const name = item.item;
  const qty = item.qty;

  if (name === 'Eggs') {
    return { qty: Math.ceil(qty / 12) + " dozen", unit: "" };
  }
  if (name.includes('Ground Beef') || name.includes('Beef Stew') || name.includes('Ground Lamb') || name.includes('Ground Bison') || name.includes('Beef Liver')) {
    const lbs = Math.ceil(qty / 16 * 10) / 10;
    return { qty: Math.max(1, Math.ceil(lbs)) + " lb", unit: "" };
  }
  if (name.includes('Chicken Thighs') || name.includes('Salmon')) {
    const lbs = Math.ceil(qty / 16 * 10) / 10;
    return { qty: Math.max(0.5, Math.ceil(lbs * 2) / 2) + " lb", unit: "" };
  }
  if (name === 'Avocado') {
    return { qty: Math.ceil(qty) + "", unit: "avocados" };
  }
  if (name === 'Banana') {
    return { qty: Math.ceil(qty) + "", unit: "bananas" };
  }
  if (name === 'Sweet Potato') {
    return { qty: Math.ceil(qty) + "", unit: "sweet potatoes" };
  }
  if (name === 'Potato') {
    return { qty: Math.ceil(qty) + "", unit: "potatoes" };
  }
  if (name === 'Apple') {
    return { qty: Math.ceil(qty) + "", unit: "apples" };
  }
  if (name === 'Zucchini') {
    return { qty: Math.ceil(qty) + "", unit: "zucchini" };
  }
  if (name === 'Carrots') {
    return { qty: "1", unit: "bag" };
  }
  if (name === 'Broccoli') {
    return { qty: "1", unit: "head" };
  }
  if (name === 'Butternut Squash') {
    return { qty: "1", unit: "small squash" };
  }
  if (name === 'Full-Fat Greek Yogurt') {
    return { qty: "1", unit: "container (16 oz)" };
  }
  if (name === 'Butter') {
    return { qty: "1", unit: "stick" };
  }
  if (name === 'Cheddar Cheese') {
    return { qty: "1", unit: "small block" };
  }
  if (name === 'Blueberries') {
    return { qty: "1", unit: "pint" };
  }
  if (name === 'Frozen Peas') {
    return { qty: "1", unit: "bag (10 oz)" };
  }
  if (name === 'Olive Oil' || name === 'Coconut Oil') {
    return { qty: "1", unit: "bottle" };
  }

  return { qty: qty.toFixed(1), unit: item.unit };
}
