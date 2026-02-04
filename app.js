(() => {
// Recipe Data Array
let currentFilter = "all";
let currentSort = null;

const recipes = [
  {
    id: 1,
    title: "Veg Pasta",
    time: 25,
    difficulty: "easy",
    description: "Quick and tasty vegetable pasta.",
    category: "pasta",

    steps: [
  "Boil water",
  "Add pasta",
  {
    step: "Prepare sauce",
    substeps: ["Chop vegetables", "Cook vegetables", "Add spices"]
  },
  "Mix pasta with sauce"
],

ingredients: ["Pasta", "Tomato", "Garlic", "Vegetables"]

  },
  {
    id: 2,
    title: "Chicken Curry",
    time: 60,
    difficulty: "medium",
    description: "Spicy Indian style chicken curry.",
    category: "curry"
  },
  {
    id: 3,
    title: "Fruit Salad",
    time: 15,
    difficulty: "easy",
    description: "Healthy and refreshing fruit mix.",
    category: "salad"
  },
  {
    id: 4,
    title: "Paneer Butter Masala",
    time: 45,
    difficulty: "medium",
    description: "Creamy paneer curry with rich flavor.",
    category: "curry"
  },
  {
    id: 5,
    title: "Biryani",
    time: 90,
    difficulty: "hard",
    description: "Traditional layered rice dish.",
    category: "rice",

    steps: [
  "Wash rice",
  {
    step: "Cook chicken",
    substeps: ["Marinate chicken", "Fry onions", "Add spices"]
  },
  "Layer rice and chicken",
  "Dum cooking"
],

ingredients: ["Rice", "Chicken", "Spices", "Onions"]

  },
  {
    id: 6,
    title: "Caesar Salad",
    time: 30,
    difficulty: "easy",
    description: "Classic salad with dressing and croutons.",
    category: "salad"
  },
  {
    id: 7,
    title: "Beef Steak",
    time: 70,
    difficulty: "hard",
    description: "Juicy grilled steak recipe.",
    category: "meat"
  },
  {
    id: 8,
    title: "Veg Fried Rice",
    time: 35,
    difficulty: "medium",
    description: "Chinese style vegetable fried rice.",
    category: "rice"
  }
];

// Select DOM Container
const recipeContainer = document.querySelector("#recipe-container");

// Create Recipe Card Function
const createRecipeCard = (recipe) => {
  return `
    <div class="recipe-card" data-id="${recipe.id}">
      <h3>${recipe.title}</h3>

      <div class="recipe-meta">
        <span>⏱️ ${recipe.time} min</span>
        <span class="difficulty ${recipe.difficulty}">
          ${recipe.difficulty}
        </span>
      </div>

      <p>${recipe.description}</p>

      <button class="toggle-btn" data-action="steps">
        Show Steps
      </button>

      <button class="toggle-btn" data-action="ingredients">
        Show Ingredients
      </button>

      <div class="recipe-details steps">
        <ul>
          ${renderSteps(recipe.steps || [])}
        </ul>
      </div>

      <div class="recipe-details ingredients">
        <ul>
          ${(recipe.ingredients || []).map(i => `<li>${i}</li>`).join("")}
        </ul>
      </div>

    </div>
  `;
};
const renderSteps = (steps) => {

  return steps.map(step => {

    if (typeof step === "string") {
      return `<li>${step}</li>`;
    }

    return `
      <li>
        ${step.step}
        <ul>
          ${renderSteps(step.substeps)}
        </ul>
      </li>
    `;

  }).join("");
};


// Render Recipes Function

const renderRecipes = (recipeList) => {
  const recipeHTML = recipeList
    .map(recipe => createRecipeCard(recipe))
    .join("");

  recipeContainer.innerHTML = recipeHTML;
};

// Initial Render

// Filter Logic (PURE FUNCTION)
const filterRecipes = (recipes, filter) => {
  switch (filter) {
    case "easy":
      return recipes.filter(recipe => recipe.difficulty === "easy");

    case "medium":
      return recipes.filter(recipe => recipe.difficulty === "medium");

    case "hard":
      return recipes.filter(recipe => recipe.difficulty === "hard");

    case "quick":
      return recipes.filter(recipe => recipe.time < 30);

    default:
      return recipes;
  }
};
// Sort Logic (PURE FUNCTION)
const sortRecipes = (recipes, sortType) => {

  const sorted = [...recipes]; // avoid mutation

  if (sortType === "name") {
    return sorted.sort((a, b) => a.title.localeCompare(b.title));
  }

  if (sortType === "time") {
    return sorted.sort((a, b) => a.time - b.time);
  }

  return sorted;
};
// Central Display Update
const updateDisplay = () => {

  let updatedRecipes = filterRecipes(recipes, currentFilter);

  updatedRecipes = sortRecipes(updatedRecipes, currentSort);

  renderRecipes(updatedRecipes);
};
// Filter Buttons
document.querySelectorAll(".filters button").forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    updateDisplay();
  });
});

// Sort Buttons
document.querySelectorAll(".sorting button").forEach(button => {
  button.addEventListener("click", () => {
    currentSort = button.dataset.sort;
    updateDisplay();
  });
});

// Initial Load
updateDisplay();
document.addEventListener("click", (e) => {

  if (!e.target.classList.contains("toggle-btn")) return;

  const card = e.target.closest(".recipe-card");
  const action = e.target.dataset.action;

  const section = card.querySelector(`.${action}`);

  section.style.display =
    section.style.display === "block" ? "none" : "block";
});
})();



