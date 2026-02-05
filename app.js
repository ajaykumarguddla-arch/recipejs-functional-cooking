(() => {

/* ================= STATE ================= */
let currentFilter = "all";
let currentSort = null;
let searchQuery = "";
let showFavoritesOnly = false;

let favorites =
  JSON.parse(localStorage.getItem("favorites")) || [];

/* ================= DOM ================= */
const container = document.querySelector("#recipe-container");
const counter = document.querySelector("#recipe-counter");

/* ================= HELPERS ================= */

// Debounce
const debounce = (fn, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

// Recursive step renderer
const renderSteps = (steps) =>
  steps.map(step =>
    typeof step === "string"
      ? `<li>${step}</li>`
      : `<li>${step.step}<ul>${renderSteps(step.substeps)}</ul></li>`
  ).join("");

/* ================= DATA ================= */

const recipes = [
{
id:1,title:"Veg Pasta",time:25,difficulty:"easy",
description:"Quick pasta",category:"pasta",
steps:[
"Boil water",
{step:"Make sauce",substeps:["Chop","Cook veggies"]},
"Mix pasta"
],
ingredients:["Pasta","Tomato","Garlic"]
},

{
id:2,title:"Chicken Curry",time:60,difficulty:"medium",
description:"Spicy curry",category:"curry",
steps:["Cook chicken","Add spices"],
ingredients:["Chicken","Masala"]
},

{
id:3,title:"Fruit Salad",time:15,difficulty:"easy",
description:"Healthy mix",category:"salad",
steps:["Cut fruits","Mix"],
ingredients:["Apple","Banana"]
},

{
id:4,title:"Paneer Masala",time:45,difficulty:"medium",
description:"Creamy paneer",category:"curry",
steps:["Cook gravy","Add paneer"],
ingredients:["Paneer","Butter"]
},

{
id:5,title:"Biryani",time:90,difficulty:"hard",
description:"Layered rice dish",category:"rice",
steps:[
"Wash rice",
{step:"Cook chicken",substeps:["Marinate","Fry onions"]},
"Layer rice"
],
ingredients:["Rice","Chicken"]
},

{
id:6,title:"Caesar Salad",time:30,difficulty:"easy",
description:"Classic salad",category:"salad",
steps:["Mix","Serve"],
ingredients:["Lettuce"]
},

{
id:7,title:"Beef Steak",time:70,difficulty:"hard",
description:"Grilled steak",category:"meat",
steps:["Season","Grill"],
ingredients:["Beef"]
},

{
id:8,title:"Veg Fried Rice",time:35,difficulty:"medium",
description:"Chinese style rice",category:"rice",
steps:["Cook rice","Fry veggies"],
ingredients:["Rice","Vegetables"]
}
];

/* ================= CARD HTML ================= */

const card = (r) => `
<div class="recipe-card">

<span class="favorite" data-id="${r.id}">
${favorites.includes(r.id) ? "❤️" : "🤍"}
</span>

<h3>${r.title}</h3>

<div class="recipe-meta">
<span>⏱ ${r.time} min</span>
<span class="difficulty ${r.difficulty}">
${r.difficulty}
</span>
</div>

<p>${r.description}</p>

<button class="toggle-btn" data-type="steps">Steps</button>
<button class="toggle-btn" data-type="ingredients">Ingredients</button>

<div class="recipe-details steps">
<ul>${renderSteps(r.steps)}</ul>
</div>

<div class="recipe-details ingredients">
<ul>
${r.ingredients.map(i=>`<li>${i}</li>`).join("")}
</ul>
</div>

</div>`;

/* ================= FILTER / SORT ================= */

const processRecipes = () => {

let list = [...recipes];

// difficulty filter
if(currentFilter==="easy")
list=list.filter(r=>r.difficulty==="easy");

if(currentFilter==="medium")
list=list.filter(r=>r.difficulty==="medium");

if(currentFilter==="hard")
list=list.filter(r=>r.difficulty==="hard");

if(currentFilter==="quick")
list=list.filter(r=>r.time<30);

// search
list=list.filter(r=>
r.title.toLowerCase()
.includes(searchQuery.toLowerCase())
);

// favorites filter
if(showFavoritesOnly)
list=list.filter(r=>favorites.includes(r.id));

// sort
if(currentSort==="name")
list.sort((a,b)=>a.title.localeCompare(b.title));

if(currentSort==="time")
list.sort((a,b)=>a.time-b.time);

return list;
};

/* ================= RENDER ================= */

const render = () => {
const list = processRecipes();
container.innerHTML = list.map(card).join("");
counter.textContent =
`Showing ${list.length} of ${recipes.length} recipes`;
};

/* ================= EVENTS ================= */

// Filters
document.querySelectorAll(".filters button")
.forEach(btn=>{
btn.onclick=()=>{
currentFilter=btn.dataset.filter;
render();
};
});

// Sorting
document.querySelectorAll(".sorting button")
.forEach(btn=>{
btn.onclick=()=>{
currentSort=btn.dataset.sort;
render();
};
});

// Search
document.querySelector("#search-input")
.addEventListener("input",
debounce(e=>{
searchQuery=e.target.value;
render();
},300));

// Favorites toggle
document.querySelector("#favorites-filter")
.onclick=()=>{
showFavoritesOnly=!showFavoritesOnly;
render();
};

// Card interactions
document.addEventListener("click",e=>{

// Expand/collapse
if(e.target.classList.contains("toggle-btn")){
const card=e.target.closest(".recipe-card");
const section=card.querySelector(
`.${e.target.dataset.type}`
);
section.style.display=
section.style.display==="block"
?"none":"block";
}

// Favorite click
if(e.target.classList.contains("favorite")){
const id=+e.target.dataset.id;

favorites = favorites.includes(id)
? favorites.filter(f=>f!==id)
: [...favorites,id];

localStorage.setItem(
"favorites",
JSON.stringify(favorites)
);

render();
}

});

/* ================= START ================= */
render();

})();
