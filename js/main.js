var recipes = [
  {
    name: "Thai Green Curry",
    description: "Vibrant and aromatic curry with vegetables and coconut milk.",
    image: "images/c987e47793-062e728ad4ccc343589c.png",
    rating: 4.7,
    reviews: 312,
    prepTime: 15,
    cookTime: 25,
    servings: 4,
    difficulty: "Intermediate",
    cuisine: "Asian",
    ingredients: [
      "2 tbsp Green Curry Paste",
      "400ml Coconut Milk",
      "300g Chicken Breast",
      "Red Bell Pepper",
      "Green Beans",
      "Eggplant",
      "Fish Sauce",
      "Palm Sugar",
      "Thai Basil",
    ],
    instructions: [
      "Heat curry paste.",
      "Pour coconut milk.",
      "Add chicken.",
      "Cook vegetables.",
      "Season.",
      "Serve with rice.",
    ],
    nutrition: {
      calories: 520,
      protein: "32g",
      carbs: "38g",
      fat: "24g",
    },
    chefTip: "Don't boil the coconut milk for too long.",
  },
  {
    name: "Classic Lasagna",
    description: "Layers of pasta with rich meat sauce and mozzarella.",
    image: "images/photo-1455619452474-d2be8b1e70cd.jpeg",
    rating: 4.9,
    reviews: 780,
    prepTime: 30,
    cookTime: 55,
    servings: 6,
    difficulty: "Hard",
    cuisine: "Italian",
    ingredients: [
      "12 Lasagna noodles",
      "500g Ground beef",
      "1 Onion, chopped",
      "2 cloves Garlic, minced",
      "800g Crushed tomatoes",
      "2 tbsp Tomato paste",
      "500g Ricotta cheese",
      "300g Mozzarella cheese",
      "50g Parmesan cheese",
      "Fresh parsley",
    ],
    instructions: [
      "Boil the lasagna noodles until al dente.",
      "Brown the ground beef with onion and garlic.",
      "Stir in crushed tomatoes and tomato paste, let simmer.",
      "Mix ricotta with half of the mozzarella and parmesan.",
      "Layer noodles, meat sauce, and cheese mixture in a baking dish.",
      "Top with remaining mozzarella and bake for 45 minutes.",
    ],
    nutrition: {
      calories: 760,
      protein: "42g",
      carbs: "58g",
      fat: "31g",
    },
    chefTip:
      "Let it rest 10 minutes before cutting so the layers hold together.",
  },
  {
    name: "Margherita Pizza",
    description: "Classic Italian pizza with fresh mozzarella and basil.",
    image: "images/pizza.webp",
    rating: 4.8,
    reviews: 512,
    prepTime: 90,
    cookTime: 12,
    servings: 2,
    difficulty: "Intermediate",
    cuisine: "Italian",
    ingredients: [
      "300g pizza dough",
      "200g crushed tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "2 cloves garlic, minced",
      "Salt and pepper to taste",
      "Parmesan cheese for topping",
    ],
    instructions: [
      "Preheat your oven to 500°F (260°C) with a pizza stone inside.",
      "Stretch the pizza dough on a floured surface to your desired thickness.",
      "Spread crushed tomatoes evenly over the dough.",
      "Tear fresh mozzarella into chunks and distribute evenly.",
      "Bake for 10-12 minutes until the crust is golden and cheese is bubbly.",
      "Top with fresh basil leaves and a drizzle of olive oil before serving.",
    ],
    nutrition: {
      calories: 850,
      protein: "35g",
      carbs: "90g",
      fat: "38g",
    },
    chefTip: "Make sure your oven is as hot as possible for a crispy crust!",
  },
  {
    name: "Beef Tacos",
    description: "Authentic Mexican street tacos with fresh salsa.",
    image: "images/classic-ground-beef-tacos-1200x1200.jpg",
    rating: 4.6,
    reviews: 420,
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Mexican",
    ingredients: [
      "500g Ground Beef",
      "8 Corn Tortillas",
      "1 Red Onion, diced",
      "Fresh Cilantro",
      "2 Limes",
      "Taco Seasoning",
      "Salsa Verde",
      "Cotija Cheese",
    ],
    instructions: [
      "Brown the ground beef in a skillet over medium heat.",
      "Add taco seasoning and a splash of water, simmer for 5 mins.",
      "Warm the corn tortillas on a dry skillet.",
      "Assemble tacos with meat, onions, and cilantro.",
      "Top with salsa verde and a squeeze of lime.",
    ],
    nutrition: {
      calories: 450,
      protein: "28g",
      carbs: "30g",
      fat: "22g",
    },
    chefTip: "Double up the corn tortillas to prevent them from breaking.",
  },
  {
    name: "Chicken Tikka Masala",
    description: "Creamy and spicy Indian chicken curry.",
    image: "images/Chicken Tikka Masala.jpg",
    rating: 4.9,
    reviews: 1200,
    prepTime: 20,
    cookTime: 40,
    servings: 4,
    difficulty: "Intermediate",
    cuisine: "Indian",
    ingredients: [
      "600g Chicken Breast",
      "1 cup Plain Yogurt",
      "2 tbsp Garam Masala",
      "400g Tomato Puree",
      "1 cup Heavy Cream",
      "1 Onion, chopped",
      "3 cloves Garlic",
      "1 tbsp Ginger, grated",
    ],
    instructions: [
      "Marinate chicken in yogurt and spices for at least 1 hour.",
      "Grill or sear the chicken pieces until slightly charred.",
      "Saute onion, garlic, and ginger in a large pot.",
      "Add tomato puree and simmer for 15 minutes.",
      "Stir in heavy cream and the cooked chicken.",
      "Simmer for another 10 minutes and serve with naan.",
    ],
    nutrition: {
      calories: 620,
      protein: "45g",
      carbs: "15g",
      fat: "42g",
    },
    chefTip:
      "Letting the chicken marinate overnight makes it much more tender.",
  },
  {
    name: "Beef Bourguignon",
    description: "Classic French beef stew braised in red wine.",
    image: "images/Beef Bourguignon.jpg",
    rating: 4.8,
    reviews: 640,
    prepTime: 40,
    cookTime: 180,
    servings: 6,
    difficulty: "Hard",
    cuisine: "French",
    ingredients: [
      "1.5kg Beef Chuck",
      "1 bottle Red Wine (Burgundy)",
      "4 Carrots",
      "2 Onions",
      "250g Mushrooms",
      "150g Bacon",
      "Beef broth",
      "Bouquet Garni",
    ],
    instructions: [
      "Crisp the bacon in a large Dutch oven and remove.",
      "Sear the beef chunks in the bacon fat until brown.",
      "Saute carrots and onions.",
      "Pour in wine and beef broth, add Bouquet Garni.",
      "Simmer on low heat for 2.5 to 3 hours.",
      "Add sautéed mushrooms and bacon before serving.",
    ],
    nutrition: {
      calories: 580,
      protein: "52g",
      carbs: "12g",
      fat: "32g",
    },
    chefTip: "The stew tastes even better if you eat it the next day.",
  },
  {
    name: "Sushi Maki Rolls",
    description: "Fresh salmon and avocado sushi rolls.",
    image: "images/Sushi Maki Rolls.jpg",
    rating: 4.7,
    reviews: 890,
    prepTime: 45,
    cookTime: 20,
    servings: 2,
    difficulty: "Hard",
    cuisine: "Japanese",
    ingredients: [
      "2 cups Sushi Rice",
      "3 tbsp Rice Vinegar",
      "4 Nori Sheets",
      "200g Sashimi-grade Salmon",
      "1 Avocado",
      "Soy Sauce",
      "Pickled Ginger",
      "Wasabi",
    ],
    instructions: [
      "Wash and cook the sushi rice, then mix with rice vinegar.",
      "Lay a sheet of nori on a bamboo mat.",
      "Spread an even layer of rice over the nori.",
      "Place sliced salmon and avocado in a line.",
      "Roll tightly using the bamboo mat.",
      "Cut into 8 pieces and serve.",
    ],
    nutrition: {
      calories: 420,
      protein: "22g",
      carbs: "65g",
      fat: "10g",
    },
    chefTip:
      "Keep a bowl of water nearby to dip your fingers so the rice doesn't stick.",
  },
  {
    name: "Falafel Wrap",
    description: "Crispy falafels wrapped in warm pita with tahini.",
    image: "images/Falafel Wrap.jpg",
    rating: 4.6,
    reviews: 320,
    prepTime: 20,
    cookTime: 15,
    servings: 2,
    difficulty: "Easy",
    cuisine: "Middle Eastern",
    ingredients: [
      "1 cup Dried Chickpeas (soaked overnight)",
      "Fresh Parsley & Cilantro",
      "3 cloves Garlic",
      "1 tsp Cumin",
      "Pita Bread",
      "Tahini Sauce",
      "Tomatoes and Cucumbers",
      "Frying Oil",
    ],
    instructions: [
      "Blend soaked chickpeas, herbs, garlic, and spices in a food processor.",
      "Form the mixture into small balls or patties.",
      "Deep fry until golden brown and crispy.",
      "Warm the pita bread.",
      "Assemble with falafels, veggies, and drizzle with tahini.",
    ],
    nutrition: {
      calories: 550,
      protein: "18g",
      carbs: "62g",
      fat: "28g",
    },
    chefTip:
      "Never use canned chickpeas for falafel, they will fall apart when frying!",
  },
  {
    name: "Kung Pao Chicken",
    description: "Spicy and savory Chinese stir-fry with peanuts.",
    image: "images/Kung Pao Chicken.jpg",
    rating: 4.5,
    reviews: 410,
    prepTime: 20,
    cookTime: 15,
    servings: 3,
    difficulty: "Intermediate",
    cuisine: "Chinese",
    ingredients: [
      "500g Chicken Breast, diced",
      "1/2 cup Peanuts",
      "Dried Red Chili Peppers",
      "Soy Sauce",
      "Black Vinegar",
      "Sichuan Peppercorns",
      "Garlic & Ginger",
      "Bell Peppers",
    ],
    instructions: [
      "Marinate diced chicken in soy sauce and cornstarch.",
      "Stir-fry peanuts in a wok until golden, set aside.",
      "Stir-fry chilies and peppercorns, then add chicken.",
      "Add bell peppers, garlic, and ginger.",
      "Pour in the sauce mixture and simmer until thick.",
      "Garnish with peanuts and serve.",
    ],
    nutrition: {
      calories: 480,
      protein: "38g",
      carbs: "18g",
      fat: "26g",
    },
    chefTip:
      "Toast the Sichuan peppercorns for a more aromatic numbing flavor.",
  },
  {
    name: "Classic Cheeseburger",
    description: "Juicy beef burger with melted cheddar and fresh veggies.",
    image: "images/Classic Cheeseburger.jpg",
    rating: 4.9,
    reviews: 2100,
    prepTime: 15,
    cookTime: 10,
    servings: 2,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "400g Ground Beef (80/20)",
      "2 Brioche Buns",
      "2 slices Cheddar Cheese",
      "Lettuce",
      "Tomato slices",
      "Red Onion",
      "Pickles",
      "Burger Sauce",
    ],
    instructions: [
      "Form the beef into two equal patties.",
      "Season generously with salt and pepper.",
      "Grill on high heat for 3-4 minutes per side.",
      "Add cheese during the last minute of cooking.",
      "Toast the buns and spread burger sauce.",
      "Assemble with veggies and patties.",
    ],
    nutrition: {
      calories: 720,
      protein: "40g",
      carbs: "35g",
      fat: "45g",
    },
    chefTip:
      "Don't press down on the patties while cooking to keep them juicy.",
  },
  {
    name: "Greek Salad",
    description: "Fresh and crisp Mediterranean salad with feta.",
    image: "images/Greek Salad.jpg",
    rating: 4.7,
    reviews: 350,
    prepTime: 15,
    cookTime: 0,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Greek",
    ingredients: [
      "3 Large Tomatoes",
      "1 English Cucumber",
      "1 Red Onion",
      "Kalamata Olives",
      "200g Feta Cheese",
      "Extra Virgin Olive Oil",
      "Dried Oregano",
      "Red Wine Vinegar",
    ],
    instructions: [
      "Chop tomatoes and cucumbers into large chunks.",
      "Thinly slice the red onion.",
      "Combine veggies and olives in a large bowl.",
      "Place a large block of feta on top.",
      "Drizzle heavily with olive oil, a splash of vinegar, and sprinkle oregano.",
    ],
    nutrition: {
      calories: 310,
      protein: "8g",
      carbs: "12g",
      fat: "27g",
    },
    chefTip: "A true Greek salad doesn't have lettuce in it!",
  },
  {
    name: "Spaghetti Carbonara",
    description: "Creamy Roman pasta dish made with egg and pancetta.",
    image: "images/Spaghetti Carbonara.jpg",
    rating: 4.8,
    reviews: 840,
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    difficulty: "Intermediate",
    cuisine: "Italian",
    ingredients: [
      "200g Spaghetti",
      "100g Pancetta or Guanciale",
      "2 Large Eggs",
      "50g Pecorino Romano",
      "50g Parmesan",
      "Black Pepper",
      "Salt",
    ],
    instructions: [
      "Boil pasta in salted water until al dente.",
      "Crisp the pancetta in a pan.",
      "Whisk eggs, cheese, and lots of black pepper in a bowl.",
      "Toss hot pasta with pancetta off the heat.",
      "Quickly stir in the egg mixture to create a creamy sauce.",
    ],
    nutrition: {
      calories: 650,
      protein: "28g",
      carbs: "70g",
      fat: "25g",
    },
    chefTip:
      "Remove the pan from heat before adding eggs to prevent scrambling them.",
  },
  {
    name: "French Onion Soup",
    description: "Rich beef broth with caramelized onions and cheesy bread.",
    image: "images/French Onion Soup.jpg",
    rating: 4.7,
    reviews: 420,
    prepTime: 15,
    cookTime: 60,
    servings: 4,
    difficulty: "Intermediate",
    cuisine: "French",
    ingredients: [
      "4 Large Onions, sliced",
      "2 tbsp Butter",
      "1L Beef Broth",
      "1/2 cup Dry White Wine",
      "Baguette slices",
      "Gruyere Cheese",
      "Thyme",
    ],
    instructions: [
      "Slowly caramelize onions in butter until deep brown (40 mins).",
      "Deglaze pan with white wine.",
      "Add beef broth and thyme, simmer for 20 mins.",
      "Ladle soup into oven-safe bowls.",
      "Top with baguette and cheese, broil until melted.",
    ],
    nutrition: {
      calories: 380,
      protein: "16g",
      carbs: "34g",
      fat: "18g",
    },
    chefTip:
      "Patience is key: don't rush the caramelizing process of the onions.",
  },
  {
    name: "Chicken Fajitas",
    description: "Sizzling spiced chicken with bell peppers and onions.",
    image: "images/Chicken Fajitas.jpg",
    rating: 4.6,
    reviews: 510,
    prepTime: 20,
    cookTime: 15,
    servings: 3,
    difficulty: "Easy",
    cuisine: "Mexican",
    ingredients: [
      "500g Chicken Breast, sliced",
      "2 Bell Peppers",
      "1 Red Onion",
      "Fajita Seasoning",
      "Flour Tortillas",
      "Sour Cream",
      "Guacamole",
    ],
    instructions: [
      "Slice chicken, peppers, and onions into thin strips.",
      "Toss chicken in fajita seasoning and olive oil.",
      "Cook chicken in a hot skillet until browned.",
      "Add peppers and onions, cook until softened but crisp.",
      "Serve sizzling hot with warm tortillas and toppings.",
    ],
    nutrition: {
      calories: 420,
      protein: "35g",
      carbs: "40g",
      fat: "14g",
    },
    chefTip: "Use a cast-iron skillet to get that authentic restaurant sizzle.",
  },
  {
    name: "Shakshuka",
    description: "Poached eggs in a hearty, spiced tomato and pepper sauce.",
    image: "images/Shakshuka-main-1.webp",
    rating: 4.8,
    reviews: 620,
    prepTime: 15,
    cookTime: 25,
    servings: 2,
    difficulty: "Easy",
    cuisine: "Middle Eastern",
    ingredients: [
      "4 Large Eggs",
      "1 can Crushed Tomatoes",
      "1 Red Bell Pepper, chopped",
      "1 Onion, chopped",
      "2 cloves Garlic",
      "1 tsp Cumin",
      "1 tsp Paprika",
      "Fresh Parsley",
    ],
    instructions: [
      "Saute onions and peppers until soft.",
      "Add garlic and spices, cook for 1 minute.",
      "Pour in tomatoes and simmer until slightly thickened.",
      "Make small wells in the sauce and crack the eggs into them.",
      "Cover and cook until egg whites are set but yolks are runny.",
      "Garnish with parsley and serve with crusty bread.",
    ],
    nutrition: {
      calories: 280,
      protein: "14g",
      carbs: "22g",
      fat: "15g",
    },
    chefTip: "Great for breakfast, lunch, or dinner. Serve with warm pita.",
  },
];

var RecipeIndex = 0;
function displayRecipe(index) {
  var recipe = recipes[index];

  var alertHTML = "";
  if (recipe.prepTime + recipe.cookTime > 45) {
    alertHTML = `
      <div class="alert border-0 border-start border-danger border-4 rounded-end-3 p-3 d-flex align-items-start mb-4">
        <i class="fa-solid fa-triangle-exclamation text-danger fs-5 me-3 mt-1"></i>
        <div>
          <div class="fw-bold text-danger mb-1 fs-6">Extended Preparation Time</div>
          <div class="text-danger mb-0 fs-7">This recipe requires more than 45 minutes to prepare. Plan accordingly!</div>
        </div>
      </div>
    `;
  }

  var imgCard = `
    <img
      src="${recipe.image}"
      alt="${recipe.name}"
      class="img-fluid w-100 h-100 object-fit-cover"
    />
    <!-- Review Badge -->
    <div class="position-absolute top-0 start-0 m-4">
      <span class="badge bg-white text-dark rounded-pill shadow-sm px-3 py-2 d-flex align-items-center gap-2 fs-6 fw-bold">
        <i class="fa-solid fa-star text-warning"></i> <span>${recipe.rating}</span>
        <span class="text-secondary fw-normal fs-7">(${recipe.reviews} reviews)</span>
      </span>
    </div>
    <!-- Bottom Info Bar -->
    <div class="position-absolute bottom-0 start-0 w-100 p-3 p-md-4">
      <div class="bg-white rounded-4 p-3 shadow-sm d-flex justify-content-between align-items-center text-center px-4">
        <div>
          <i class="fa-solid fa-clock text-orange mb-2 fs-5"></i>
          <div class="small text-secondary fw-semibold mb-1">Prep Time</div>
          <div class="fw-bold text-dark fs-6">${recipe.prepTime} min</div>
        </div>
        <div>
          <i class="fa-solid fa-fire-burner text-danger mb-2 fs-5"></i>
          <div class="small text-secondary fw-semibold mb-1">Cook Time</div>
          <div class="fw-bold text-dark fs-6">${recipe.cookTime} min</div>
        </div>
        <div>
          <i class="fa-solid fa-user-group text-primary mb-2 fs-5"></i>
          <div class="small text-secondary fw-semibold mb-1">Servings</div>
          <div class="fw-bold text-dark fs-6">${recipe.servings} people</div>
        </div>
      </div>
    </div>
  `;
  document.getElementById("recipeImageContainer").innerHTML = imgCard;

  var header = `
    <div class="d-flex gap-2 mb-3">
      <span class="badge bg-success-subtle text-success rounded-pill px-3 py-2 fw-semibold fs-7">${recipe.difficulty}</span>
      <span class="badge bg-primary-subtle text-primary rounded-pill px-3 py-2 fw-semibold fs-7">${recipe.cuisine}</span>
    </div>
    <div class="d-flex justify-content-between align-items-start mb-2">
      <h2 class="fw-bold mb-0 text-dark display-6 fs-2">${recipe.name}</h2>
      <div class="d-flex gap-2">
        <button class="btn btn-warning-subtle text-orange rounded-3 border-0 action-btn">
          <i class="fa-solid fa-bookmark"></i>
        </button>
        <button class="btn btn-warning-subtle text-orange rounded-3 border-0 action-btn">
          <i class="fa-solid fa-share-nodes"></i>
        </button>
      </div>
    </div>
    <p class="text-secondary mb-4 fs-6">${recipe.description}</p>
    <div id="alert">${alertHTML}</div>
  `;
  document.getElementById("recipeHeaderInfo").innerHTML = header;

  var ingredients = "";
  for (let i = 0; i < recipe.ingredients.length; i++) {
    ingredients += `
      <li class="d-flex align-items-center mb-3">
        <span class="number-circle">${i + 1}</span>
        <span class="text-secondary fw-semibold">${recipe.ingredients[i]}</span>
      </li>
    `;
  }
  document.getElementById("recipeIngredientsList").innerHTML = ingredients;

  var instructions = "";
  for (let i = 0; i < recipe.instructions.length; i++) {
    instructions += `
      <li class="d-flex mb-4">
        <span class="number-circle flex-shrink-0 mt-1">${i + 1}</span>
        <span class="text-secondary lh-lg fs-6">${recipe.instructions[i]}</span>
      </li>
    `;
  }
  document.getElementById("recipeInstructionsList").innerHTML = instructions;

  var nutrition = `
    <div class="col-md-6">
      <div class="bg-nutrition-card rounded-4 p-3 d-flex align-items-center justify-content-between">
        <div class="d-flex align-items-center gap-3">
          <div class="icon-box bg-orange-subtle text-orange"><i class="fa-solid fa-fire"></i></div>
          <span class="text-secondary fw-semibold">Calories</span>
        </div>
        <span class="fw-bold text-dark fs-5">${recipe.nutrition.calories} kcal</span>
      </div>
    </div>
    <div class="col-md-6">
      <div class="bg-nutrition-card rounded-4 p-3 d-flex align-items-center justify-content-between">
        <div class="d-flex align-items-center gap-3">
          <div class="icon-box bg-blue-subtle text-blue"><i class="fa-solid fa-dumbbell"></i></div>
          <span class="text-secondary fw-semibold">Protein</span>
        </div>
        <span class="fw-bold text-dark fs-5">${recipe.nutrition.protein}</span>
      </div>
    </div>
    <div class="col-md-6">
      <div class="bg-nutrition-card rounded-4 p-3 d-flex align-items-center justify-content-between">
        <div class="d-flex align-items-center gap-3">
          <div class="icon-box bg-yellow-subtle text-yellow"><i class="fa-solid fa-wheat-awn"></i></div>
          <span class="text-secondary fw-semibold">Carbohydrates</span>
        </div>
        <span class="fw-bold text-dark fs-5">${recipe.nutrition.carbs}</span>
      </div>
    </div>
    <div class="col-md-6">
      <div class="bg-nutrition-card rounded-4 p-3 d-flex align-items-center justify-content-between">
        <div class="d-flex align-items-center gap-3">
          <div class="icon-box bg-red-subtle text-red"><i class="fa-solid fa-droplet"></i></div>
          <span class="text-secondary fw-semibold">Fat</span>
        </div>
        <span class="fw-bold text-dark fs-5">${recipe.nutrition.fat}</span>
      </div>
    </div>
    <div class="col-md-6">
      <div class="bg-nutrition-card rounded-4 p-3 d-flex align-items-center justify-content-between">
        <div class="d-flex align-items-center gap-3">
          <div class="icon-box bg-green-subtle text-green"><i class="fa-solid fa-leaf"></i></div>
          <span class="text-secondary fw-semibold">Fiber</span>
        </div>
        <span class="fw-bold text-dark fs-5">5g</span>
      </div>
    </div>
    <div class="col-md-6">
      <div class="bg-nutrition-card rounded-4 p-3 d-flex align-items-center justify-content-between">
        <div class="d-flex align-items-center gap-3">
          <div class="icon-box bg-pink-subtle text-pink"><i class="fa-solid fa-cube"></i></div>
          <span class="text-secondary fw-semibold">Sodium</span>
        </div>
        <span class="fw-bold text-dark fs-5">890mg</span>
      </div>
    </div>
  `;
  document.getElementById("nutritionContainer").innerHTML = nutrition;

  var tipsList = `
    <li class="tip-card bg-light-yellow rounded-end-4 rounded-start-2 p-3 p-md-4 mb-3 d-flex align-items-center gap-3 shadow-sm">
      <i class="fa-solid fa-circle-check text-orange fs-4"></i>
      <span class="text-secondary fw-semibold">${recipe.chefTip}</span>
    </li>
  `;
  document.getElementById("recipeTipsList").innerHTML = tipsList;
}

function changeRecipe() {
  RecipeIndex = Math.floor(Math.random() * recipes.length);
  displayRecipe(RecipeIndex);
}

displayRecipe(RecipeIndex);
