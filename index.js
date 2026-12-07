const meals = [
  {
    id: 1,
    name: "Vegetable Curry",
    description: "Hearty vegetarian curry with coconut milk",
    difficulty: "Easy",
    cuisine: "Asian",
    rating: 4.6,
    reviews: 289,
    image: "images/1.jpg",
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    ingredients: [
      "2 potatoes, cubed",
      "1 cauliflower, florets",
      "2 carrots, sliced",
      "1 can chickpeas",
      "400ml coconut milk",
      "3 tablespoons curry powder",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "Fresh spinach",
    ],
    instructions: [
      "Sauté the onion and garlic in a little oil until soft.",
      "Add the curry powder and stir for one minute.",
      "Add the potatoes, carrots and cauliflower, then pour in the coconut milk.",
      "Simmer for 20 minutes until the vegetables are tender.",
      "Add the chickpeas and spinach and cook for 5 more minutes.",
    ],
    nutrition: { calories: 320, protein: 9, carbs: 42, fat: 14, fiber: 10, sodium: 480 },
    tips: [
      "Serve with rice or warm bread.",
      "Add chili flakes if you like it spicy.",
      "Cut the vegetables to a similar size so they cook evenly.",
      "Toast the curry powder in oil first for a deeper flavor.",
    ],
  },
  {
    id: 2,
    name: "Pad Thai",
    description: "Popular Thai stir-fried noodles with shrimp and peanuts",
    difficulty: "Intermediate",
    cuisine: "Asian",
    rating: 4.8,
    reviews: 445,
    image: "images/2.jpg",
    prepTime: 20,
    cookTime: 15,
    servings: 2,
    ingredients: [
      "200g rice noodles",
      "200g shrimp, peeled",
      "2 eggs",
      "3 tablespoons tamarind paste",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Bean sprouts",
      "Crushed peanuts",
      "Lime wedges and cilantro",
    ],
    instructions: [
      "Soak rice noodles in warm water for 30 minutes. Drain and set aside.",
      "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
      "Heat wok over high heat. Scramble eggs and set aside.",
      "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
      "Add scrambled eggs and bean sprouts. Toss everything together.",
    ],
    nutrition: { calories: 540, protein: 32, carbs: 62, fat: 16, fiber: 4, sodium: 1120 },
    tips: [
      "Don't oversoak noodles or they'll be mushy",
      "Cook on high heat for authentic wok flavor",
      "Balance sweet, sour, and salty flavors",
      "Prepare all ingredients before starting to cook",
    ],
  },
  {
    id: 3,
    name: "Honey Garlic Salmon",
    description: "Pan-seared salmon with a sweet and savory glaze",
    difficulty: "Easy",
    cuisine: "Seafood",
    rating: 4.9,
    reviews: 187,
    image: "images/3.jpg",
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    ingredients: [
      "2 salmon fillets (6oz each)",
      "3 tablespoons honey",
      "2 tablespoons soy sauce",
      "4 cloves garlic, minced",
      "1 tablespoon olive oil",
      "1 teaspoon fresh ginger, grated",
      "Sesame seeds for garnish",
      "Green onions, sliced",
    ],
    instructions: [
      "Whisk the honey, soy sauce, garlic and ginger together.",
      "Heat the olive oil in a pan over medium-high heat.",
      "Sear the salmon skin-side up for 4 minutes until golden.",
      "Flip, pour in the sauce and cook for 4 more minutes, spooning it over the fish.",
      "Garnish with sesame seeds and green onions.",
    ],
    nutrition: { calories: 460, protein: 36, carbs: 24, fat: 22, fiber: 1, sodium: 890 },
    tips: [
      "Pat the salmon dry so it sears properly.",
      "Don't move the fish while it sears to get a golden crust.",
      "Serve with steamed rice and broccoli.",
    ],
  },
  {
    id: 4,
    name: "Classic Beef Burger",
    description: "Juicy home-made beef patty with melted cheddar and fresh toppings",
    difficulty: "Intermediate",
    cuisine: "American",
    rating: 4.7,
    reviews: 356,
    image: "images/4.jpg",
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "500g ground beef (80/20)",
      "4 burger buns",
      "4 slices cheddar cheese",
      "1 tomato, sliced",
      "Lettuce leaves",
      "1 red onion, sliced",
      "Pickles",
      "Salt and black pepper",
      "Burger sauce",
    ],
    instructions: [
      "Divide the beef into 4 balls and press each into a patty slightly wider than the bun.",
      "Season both sides generously with salt and pepper.",
      "Cook the patties in a hot pan for 3-4 minutes per side.",
      "Add the cheese in the last minute and cover so it melts.",
      "Toast the buns, spread the sauce, and stack the patty with the toppings.",
    ],
    nutrition: { calories: 680, protein: 38, carbs: 45, fat: 38, fiber: 3, sodium: 920 },
    tips: [
      "Press a small dimple in the center so the patty stays flat.",
      "Don't press the patty while it cooks or you'll lose the juices.",
      "Keep the meat cold until it hits the pan.",
    ],
  },
  {
    id: 5,
    name: "Caprese Sandwich",
    description: "Fresh mozzarella, tomato and basil pressed in toasted ciabatta",
    difficulty: "Easy",
    cuisine: "Italian",
    rating: 4.5,
    reviews: 214,
    image: "images/5.jpg",
    prepTime: 10,
    cookTime: 5,
    servings: 2,
    ingredients: [
      "4 slices ciabatta bread",
      "2 large tomatoes, sliced",
      "200g fresh mozzarella, sliced",
      "Fresh basil leaves",
      "2 tablespoons pesto",
      "1 tablespoon olive oil",
      "1 tablespoon balsamic glaze",
      "Salt and black pepper",
    ],
    instructions: [
      "Brush the outside of the bread with olive oil.",
      "Spread pesto on the inside of each slice.",
      "Layer the mozzarella, tomato and basil, then season with salt and pepper.",
      "Drizzle with balsamic glaze and close the sandwiches.",
      "Toast in a pan for 2 minutes per side until golden and the cheese softens.",
    ],
    nutrition: { calories: 520, protein: 24, carbs: 48, fat: 26, fiber: 3, sodium: 780 },
    tips: [
      "Pat the tomato slices dry so the bread stays crisp.",
      "Use ripe tomatoes at room temperature for the best flavor.",
    ],
  },
  {
    id: 6,
    name: "Mediterranean Quinoa Bowl",
    description: "Protein-packed quinoa with chickpeas, feta and a lemon dressing",
    difficulty: "Easy",
    cuisine: "Mediterranean",
    rating: 4.6,
    reviews: 268,
    image: "images/6.jpg",
    prepTime: 15,
    cookTime: 20,
    servings: 2,
    ingredients: [
      "1 cup quinoa",
      "1 cucumber, diced",
      "1 cup cherry tomatoes, halved",
      "1 can chickpeas",
      "1/2 cup kalamata olives",
      "100g feta cheese, crumbled",
      "2 tablespoons olive oil",
      "1 lemon, juiced",
      "Fresh parsley",
    ],
    instructions: [
      "Rinse the quinoa and cook it in 2 cups of water for 15 minutes, then fluff with a fork.",
      "Whisk the olive oil and lemon juice with a pinch of salt.",
      "Chop the cucumber and tomatoes and drain the chickpeas.",
      "Combine the quinoa with the vegetables, chickpeas and olives.",
      "Top with feta and parsley and drizzle with the dressing.",
    ],
    nutrition: { calories: 450, protein: 16, carbs: 56, fat: 18, fiber: 9, sodium: 640 },
    tips: [
      "Rinse the quinoa well to remove the bitter coating.",
      "Make it ahead: the bowl keeps well in the fridge for 2 days.",
    ],
  },
  {
    id: 7,
    name: "Teriyaki Chicken Bowl",
    description: "Glazed teriyaki chicken over rice with steamed broccoli",
    difficulty: "Easy",
    cuisine: "Japanese",
    rating: 4.7,
    reviews: 331,
    image: "images/7.jpg",
    prepTime: 15,
    cookTime: 20,
    servings: 3,
    ingredients: [
      "2 chicken breasts, cubed",
      "3 tablespoons soy sauce",
      "2 tablespoons honey",
      "1 tablespoon rice vinegar",
      "1 teaspoon fresh ginger, grated",
      "2 cloves garlic, minced",
      "1 cup rice",
      "1 head broccoli, florets",
      "1 teaspoon cornstarch",
      "Sesame seeds for garnish",
    ],
    instructions: [
      "Cook the rice according to the package instructions.",
      "Mix the soy sauce, honey, vinegar, ginger and garlic to make the sauce.",
      "Sear the chicken in a hot pan for 6-7 minutes until golden.",
      "Pour in the sauce with the cornstarch and simmer until thick and glossy.",
      "Steam the broccoli and serve everything over the rice with sesame seeds.",
    ],
    nutrition: { calories: 560, protein: 42, carbs: 64, fat: 12, fiber: 4, sodium: 1040 },
    tips: [
      "Dissolve the cornstarch in a little cold water first to avoid lumps.",
      "Slice the chicken evenly so it cooks at the same speed.",
    ],
  },
  {
    id: 8,
    name: "Greek Moussaka",
    description: "Layers of eggplant, spiced meat sauce and creamy béchamel",
    difficulty: "Advanced",
    cuisine: "Greek",
    rating: 4.8,
    reviews: 192,
    image: "images/8.jpg",
    prepTime: 40,
    cookTime: 60,
    servings: 6,
    ingredients: [
      "3 eggplants, sliced",
      "500g ground lamb or beef",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "400g crushed tomatoes",
      "2 potatoes, thinly sliced",
      "1/2 teaspoon cinnamon",
      "50g butter",
      "50g flour",
      "500ml milk",
      "100g grated cheese",
    ],
    instructions: [
      "Salt the eggplant slices for 20 minutes, rinse, pat dry and roast until golden.",
      "Brown the onion, garlic and meat, then add the tomatoes and cinnamon and simmer for 20 minutes.",
      "Make the béchamel: melt the butter, stir in the flour, then whisk in the milk until thick.",
      "Layer the potatoes, eggplant and meat sauce in a baking dish.",
      "Top with béchamel and cheese and bake at 180°C for 40 minutes until golden.",
    ],
    nutrition: { calories: 590, protein: 28, carbs: 34, fat: 38, fiber: 8, sodium: 710 },
    tips: [
      "Let it rest for 15 minutes after baking so the layers hold together.",
      "Roast the eggplant instead of frying to keep it lighter.",
      "A pinch of nutmeg in the béchamel adds a lot of flavor.",
    ],
  },
  {
    id: 9,
    name: "Shrimp Scampi",
    description: "Garlic butter shrimp tossed with linguine and fresh lemon",
    difficulty: "Intermediate",
    cuisine: "Italian",
    rating: 4.7,
    reviews: 247,
    image: "images/9.jpg",
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "300g linguine",
      "400g shrimp, peeled",
      "4 cloves garlic, minced",
      "3 tablespoons butter",
      "2 tablespoons olive oil",
      "1/2 cup white wine",
      "1 lemon, juiced and zested",
      "1/2 teaspoon red pepper flakes",
      "Fresh parsley",
    ],
    instructions: [
      "Boil the linguine in salted water until al dente and save a cup of pasta water.",
      "Sauté the garlic in the butter and olive oil for 30 seconds.",
      "Add the shrimp and cook for 2 minutes per side until pink.",
      "Pour in the wine and lemon juice and let it reduce for 2 minutes.",
      "Toss the pasta in the pan with a splash of pasta water, then add parsley and lemon zest.",
    ],
    nutrition: { calories: 580, protein: 34, carbs: 62, fat: 20, fiber: 3, sodium: 760 },
    tips: [
      "Don't overcook the shrimp or they turn rubbery.",
      "Add the garlic over medium heat so it doesn't burn.",
    ],
  },
  {
    id: 10,
    name: "Caesar Salad",
    description: "Crisp romaine with grilled chicken, parmesan and crunchy croutons",
    difficulty: "Easy",
    cuisine: "American",
    rating: 4.4,
    reviews: 176,
    image: "images/10.jpg",
    prepTime: 15,
    cookTime: 10,
    servings: 2,
    ingredients: [
      "1 large romaine heart, chopped",
      "2 chicken breasts",
      "1 cup croutons",
      "50g parmesan, shaved",
      "1/3 cup Caesar dressing",
      "1 tablespoon lemon juice",
      "1 tablespoon olive oil",
      "Black pepper",
    ],
    instructions: [
      "Season the chicken and grill it in olive oil for 5 minutes per side, then slice.",
      "Chop the romaine and place it in a large bowl.",
      "Toss the lettuce with the dressing and lemon juice.",
      "Top with the chicken, croutons and parmesan.",
      "Finish with freshly ground black pepper.",
    ],
    nutrition: { calories: 430, protein: 36, carbs: 18, fat: 24, fiber: 3, sodium: 880 },
    tips: [
      "Dress the salad right before serving so the lettuce stays crisp.",
      "Make your own croutons by baking cubed bread with olive oil.",
    ],
  },
  {
    id: 11,
    name: "Chicken Stir-Fry",
    description: "Quick wok-fried chicken with crunchy vegetables in a savory sauce",
    difficulty: "Easy",
    cuisine: "Asian",
    rating: 4.5,
    reviews: 305,
    image: "images/11.jpg",
    prepTime: 15,
    cookTime: 12,
    servings: 4,
    ingredients: [
      "500g chicken breast, sliced",
      "1 bell pepper, sliced",
      "1 carrot, sliced",
      "1 cup broccoli florets",
      "1 cup snap peas",
      "3 tablespoons soy sauce",
      "1 tablespoon oyster sauce",
      "2 cloves garlic, minced",
      "1 teaspoon fresh ginger, grated",
      "1 tablespoon cornstarch",
      "2 tablespoons vegetable oil",
    ],
    instructions: [
      "Toss the chicken with the cornstarch and a splash of soy sauce.",
      "Heat the oil in a wok over high heat and cook the chicken for 4 minutes, then set aside.",
      "Stir-fry the garlic, ginger and carrots for 2 minutes.",
      "Add the remaining vegetables and cook for 3 more minutes.",
      "Return the chicken, add the soy and oyster sauce, and toss for 1 minute.",
    ],
    nutrition: { calories: 340, protein: 34, carbs: 20, fat: 14, fiber: 5, sodium: 960 },
    tips: [
      "Keep the heat high and don't overcrowd the pan.",
      "Cut all the vegetables to a similar size so they cook together.",
      "Have everything chopped before you start cooking.",
    ],
  },
];

let currentMeal = null;

function getRandomMeal() {
  let meal;
  do {
    const randomIndex = Math.floor(Math.random() * meals.length);
    meal = meals[randomIndex];
  } while (meals.length > 1 && meal === currentMeal);
  return meal;
}

const $ = (id) => document.getElementById(id);

function showTab(panelId) {
  document.querySelectorAll(".tabBtn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.panel === panelId);
  });
  document.querySelectorAll(".tab-pane").forEach((pane) => {
    pane.classList.toggle("active", pane.id === panelId);
  });
}

document.querySelectorAll(".tabBtn").forEach((btn) => {
  btn.addEventListener("click", () => showTab(btn.dataset.panel));
});

function setBookmark(isSaved) {
  $("bookmarkBtn").classList.toggle("btn-solid", isSaved);
  $("bookmarkBtn").classList.toggle("btn-subtle", !isSaved);
}

function renderMeal(meal) {
  currentMeal = meal;

  const mealImage = $("mealImage");
  if (meal.image) {
    mealImage.style.backgroundImage = `url("${meal.image}")`;
    mealImage.classList.remove("noImage");
  } else {
    mealImage.style.backgroundImage = "";
    mealImage.classList.add("noImage");
  }

  $("rating").innerHTML = `<i class="fa-solid fa-star starIcon"></i> ${meal.rating} <span class="fw-normal fg-3">(${meal.reviews} reviews)</span>`;
  $("prepTime").textContent = `${meal.prepTime} min`;
  $("cookTime").textContent = `${meal.cookTime} min`;
  $("servings").textContent = `${meal.servings} people`;
  $("difficulty").textContent = meal.difficulty;
  $("cuisine").textContent = meal.cuisine;
  $("mealName").textContent = meal.name;
  $("mealDesc").textContent = meal.description;

  const totalTime = meal.prepTime + meal.cookTime;
  $("warning").classList.toggle("d-none", totalTime <= 45);

  $("ingredientsList").innerHTML = meal.ingredients
    .map(
      (item, index) => `
      <div class="d-flex align-items-center gap-5 py-3">
        <span class="numCircle themeOrange theme-contrast rounded-circle d-flex align-items-center justify-content-center fw-bold small flex-shrink-0">${index + 1}</span>
        <span class="fs-lg">${item}</span>
      </div>`
    )
    .join("");

  $("instructionsList").innerHTML = meal.instructions
    .map(
      (step, index) => `
      <div class="d-flex align-items-center gap-5 mb-5">
        <span class="numCircle numLarge themeOrange theme-contrast rounded-7 d-flex align-items-center justify-content-center fw-bold flex-shrink-0">${index + 1}</span>
        <p class="mb-0">${step}</p>
      </div>`
    )
    .join("");

  const n = meal.nutrition;
  const nutritionItems = [
    ["fa-fire", "themeOrange theme-subtle", "Calories", `${n.calories} kcal`],
    ["fa-dumbbell", "theme-primary theme-subtle", "Protein", `${n.protein}g`],
    ["fa-wheat-awn", "theme-warning theme-subtle", "Carbohydrates", `${n.carbs}g`],
    ["fa-droplet", "theme-danger theme-subtle", "Fat", `${n.fat}g`],
    ["fa-seedling", "theme-success theme-subtle", "Fiber", `${n.fiber}g`],
    ["fa-cube", "theme-accent theme-subtle", "Sodium", `${n.sodium}mg`],
  ];
  $("nutritionList").innerHTML = nutritionItems
    .map(
      ([icon, tileTheme, label, value]) => `
      <div class="col-6">
        <div class="nutriBox p-5 d-flex align-items-center gap-5">
          <span class="iconTile ${tileTheme} rounded-6 d-flex align-items-center justify-content-center"><i class="fa-solid ${icon}"></i></span>
          <span class="flex-grow-1">${label}</span>
          <strong class="fs-lg">${value}</strong>
        </div>
      </div>`
    )
    .join("");

  $("tipsList").innerHTML = meal.tips
    .map((tip) => `<div class="tipItem alert border-0 fg-body mb-3 align-items-center"><i class="fa-solid fa-circle-check fgOrange fs-lg"></i><span>${tip}</span></div>`)
    .join("");

  showTab("ingredientsPanel");
  setBookmark(false);
}

$("tryBtn").addEventListener("click", () => renderMeal(getRandomMeal()));

$("bookmarkBtn").addEventListener("click", () => {
  const isSaved = $("bookmarkBtn").classList.contains("btn-solid");
  setBookmark(!isSaved);
});

$("shareBtn").addEventListener("click", () => {
  navigator.clipboard.writeText(`Tonight's dinner: ${currentMeal.name}`);
});

renderMeal(getRandomMeal());