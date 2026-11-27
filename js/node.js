var recipes = [
  {
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    category: "Italian",
    difficulty: "Easy",
    prep: 15,
    cook: 20,
    servings: 4,
    rating: 4.8,
    reviews: 234,
    image: "images/img4.jpg",
    ingredients: [
      "400g spaghetti pasta",
      "200g pancetta or guanciale, diced",
      "4 large eggs",
      "100g Pecorino Romano cheese, grated",
      "50g Parmesan cheese, grated",
      "Freshly ground black pepper",
      "Salt for pasta water"
    ],
    instructions: [
      "Boil the spaghetti in well-salted water until al dente. Save a cup of the pasta water.",
      "Fry the pancetta in a dry pan until crisp, then turn off the heat.",
      "Whisk the eggs with the Pecorino, Parmesan, and plenty of black pepper.",
      "Toss the hot pasta with the pancetta, then take the pan off the heat and stir in the egg mixture, adding pasta water a splash at a time until creamy.",
      "Serve right away with extra cheese and pepper."
    ],
    nutrition: { calories: "520 kcal", protein: "28g", carbs: "62g", fat: "18g", fiber: "3g", sodium: "680mg" },
    tips: [
      "Use room temperature eggs for a smoother sauce consistency",
      "Take the pan off the heat before adding the eggs so they don't scramble",
      "Pasta water is what makes the sauce glossy, so don't skip it"
    ]
  },
  {
    name: "Caesar Salad",
    description: "Classic salad with crispy romaine and creamy dressing",
    category: "Mediterranean",
    difficulty: "Easy",
    prep: 15,
    cook: 0,
    servings: 2,
    rating: 4.4,
    reviews: 198,
    image: "images/img3.jpg",
    ingredients: [
      "1 large romaine lettuce",
      "1/2 cup Caesar dressing",
      "1/2 cup parmesan cheese, shaved",
      "1 cup croutons",
      "2 anchovy fillets (optional)",
      "Lemon wedges",
      "Black pepper"
    ],
    instructions: [
      "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
      "Place lettuce in a large salad bowl.",
      "Add Caesar dressing and toss until evenly coated.",
      "Add croutons and half the parmesan cheese. Toss gently.",
      "Top with remaining parmesan shavings and anchovies if using.",
      "Serve immediately with lemon wedges and fresh black pepper."
    ],
    nutrition: { calories: "320 kcal", protein: "12g", carbs: "18g", fat: "22g", fiber: "3g", sodium: "680mg" },
    tips: [
      "Use cold, crisp lettuce for best texture",
      "Make homemade croutons for better flavor",
      "Add grilled chicken for a complete meal",
      "Don't dress salad until ready to serve"
    ]
  },
  {
    name: "Slow Braised Beef Stew",
    description: "Tender beef and root vegetables in a rich, savory broth",
    category: "Comfort Food",
    difficulty: "Medium",
    prep: 50,
    cook: 120,
    servings: 6,
    rating: 4.9,
    reviews: 312,
    image: "images/imgi_2_photo-1509722747041-616f39b57569.jpg",
    ingredients: [
      "1kg beef chuck, cubed",
      "3 carrots, sliced",
      "3 potatoes, cubed",
      "1 large onion, diced",
      "3 tbsp tomato paste",
      "1 liter beef stock",
      "2 bay leaves",
      "2 tbsp flour",
      "Salt and pepper"
    ],
    instructions: [
      "Season the beef and toss it with the flour.",
      "Brown the beef in batches, then set it aside.",
      "Cook the onion and tomato paste in the same pot for a few minutes.",
      "Return the beef, add the stock and bay leaves, and simmer gently for 90 minutes.",
      "Add the carrots and potatoes and cook 30 more minutes until tender."
    ],
    nutrition: { calories: "430 kcal", protein: "36g", carbs: "28g", fat: "18g", fiber: "4g", sodium: "720mg" },
    tips: [
      "Brown the beef in batches; crowding the pot steams it instead",
      "It tastes even better the next day"
    ]
  },
  {
    name: "Chicken Tikka Masala",
    description: "Rich and creamy Indian curry with tender chicken pieces",
    category: "Asian",
    difficulty: "Intermediate",
    prep: 20,
    cook: 30,
    servings: 4,
    rating: 4.7,
    reviews: 389,
    image: "images/img1.jpg",
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala paste",
      "400ml coconut cream",
      "1 onion, diced",
      "4 cloves garlic, minced",
      "2 tablespoons ginger, grated",
      "400g canned tomatoes",
      "Fresh cilantro for garnish"
    ],
    instructions: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice."
    ],
    nutrition: { calories: "450 kcal", protein: "38g", carbs: "24g", fat: "22g", fiber: "4g", sodium: "760mg" },
    tips: [
      "Marinate chicken overnight for deeper flavor",
      "Use full-fat coconut cream for richest sauce",
      "Adjust spice level by varying the tikka paste amount",
      "Serve with naan bread and basmati rice"
    ]
  },
  {
    name: "French Onion Soup",
    description: "Rich beef broth with caramelized onions and melted cheese",
    category: "Mediterranean",
    difficulty: "Intermediate",
    prep: 15,
    cook: 60,
    servings: 4,
    rating: 4.7,
    reviews: 267,
    image: "images/img5.jpg",
    ingredients: [
      "4 large onions, thinly sliced",
      "4 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup white wine",
      "2 bay leaves",
      "Fresh thyme",
      "Baguette slices",
      "200g Gruyère cheese, grated"
    ],
    instructions: [
      "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.",
      "Add white wine and deglaze the pot, scraping up brown bits.",
      "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
      "Meanwhile, toast baguette slices until golden.",
      "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
      "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot."
    ],
    nutrition: { calories: "380 kcal", protein: "18g", carbs: "36g", fat: "18g", fiber: "4g", sodium: "980mg" },
    tips: [
      "Patience is key - don't rush the onion caramelization",
      "Use good quality beef broth for best flavor",
      "Gruyère can be substituted with Swiss cheese",
      "Watch carefully when broiling to avoid burning"
    ]
  }
];

var current = 0;

function showRecipe(recipe) {

  document.getElementById("recipe-name").textContent = recipe.name;
  document.getElementById("recipe-description").textContent = recipe.description;
  document.getElementById("category-badge").textContent = recipe.category;
  document.getElementById("difficulty-badge").textContent = recipe.difficulty;
  document.getElementById("rating-average").textContent = recipe.rating;
  document.getElementById("rating-quantity").textContent = "(" + recipe.reviews + " reviews)";
  document.getElementById("prep-time-display").textContent = recipe.prep + " min";
  document.getElementById("cook-time-display").textContent = recipe.cook + " min";
  document.getElementById("servings-display").textContent = recipe.servings + " people";

  document.getElementById("calories-value").textContent = recipe.nutrition.calories;
  document.getElementById("protein-value").textContent = recipe.nutrition.protein;
  document.getElementById("carbs-value").textContent = recipe.nutrition.carbs;
  document.getElementById("fat-value").textContent = recipe.nutrition.fat;
  document.getElementById("fiber-value").textContent = recipe.nutrition.fiber;
  document.getElementById("sodium-value").textContent = recipe.nutrition.sodium;

  var image = document.getElementById("recipe-image");
  var media = document.getElementById("recipe-media");
  if (recipe.image) {
    image.src = recipe.image;
    image.alt = recipe.name;
    image.classList.remove("d-none");
    media.classList.remove("bg-orange-soft");
  } else {
    image.classList.add("d-none");
    media.classList.add("bg-orange-soft");
  }

  var warning = document.getElementById("time-warning");
  if (recipe.prep > 45) {
    warning.classList.remove("d-none");
  } else {
    warning.classList.add("d-none");
  }

  var html = "";
  for (var i = 0; i < recipe.ingredients.length; i++) {
    html += '<li class="d-flex align-items-start">' +
              '<div class="sz-24 bg-orange rounded-circle d-flex align-items-center justify-content-center text-white small fw-bold mt-1 me-3 flex-shrink-0">' + (i + 1) + '</div>' +
              '<span class="text-body">' + recipe.ingredients[i] + '</span>' +
            '</li>';
  }
  document.getElementById("ingredients-list").innerHTML = html;

  html = "";
  for (var i = 0; i < recipe.instructions.length; i++) {
    html += '<div class="d-flex align-items-start">' +
              '<div class="sz-48 bg-orange rounded-4 d-flex align-items-center justify-content-center text-white fs-5 fw-bold me-3 flex-shrink-0">' + (i + 1) + '</div>' +
              '<div class="flex-grow-1 pt-2"><p class="text-body mb-0">' + recipe.instructions[i] + '</p></div>' +
            '</div>';
  }
  document.getElementById("instructions-list").innerHTML = html;

  html = "";
  for (var i = 0; i < recipe.tips.length; i++) {
    html += '<div class="d-flex align-items-start p-3 bg-warning-subtle rounded-4 border-start border-4 border-warning">' +
              '<i class="fa-solid fa-check-circle text-warning-emphasis fs-5 me-3 mt-1"></i>' +
              '<p class="text-body mb-0">' + recipe.tips[i] + '</p>' +
            '</div>';
  }
  document.getElementById("tips-list").innerHTML = html;

  showTab("ingredients");
}

function showTab(tabName) {

  var buttons = document.getElementsByClassName("tab-button");
  for (var i = 0; i < buttons.length; i++) {
    if (buttons[i].dataset.tab === tabName) {
      buttons[i].classList.add("active");
      buttons[i].classList.remove("text-secondary");
    } else {
      buttons[i].classList.remove("active");
      buttons[i].classList.add("text-secondary");
    }
  }

  var panes = document.getElementsByClassName("tab-content");
  for (var i = 0; i < panes.length; i++) {
    if (panes[i].id === tabName + "-tab") {
      panes[i].classList.remove("d-none");
    } else {
      panes[i].classList.add("d-none");
    }
  }
}

var buttons = document.getElementsByClassName("tab-button");
for (var i = 0; i < buttons.length; i++) {
  buttons[i].onclick = function () {
    showTab(this.dataset.tab);
  };
}

document.getElementById("try-another-btn").onclick = function () {
  var next = Math.floor(Math.random() * recipes.length);
  if (next === current) {
    next = (next + 1) % recipes.length;
  }
  current = next;
  showRecipe(recipes[current]);
};

showRecipe(recipes[0]);