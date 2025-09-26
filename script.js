const userInput = document.getElementById("userInput");
const searchBtn = document.getElementById("searchBtn");
const recipeDetail = document.getElementById("recipeDetail");
const recipe = document.getElementById("recipe");
const randomBtn = document.getElementById("randomBtn");

/*const recipeName=document.getElementById("recipeName");
const recipeImg=document.getElementById("recipeImg");*/

//save to localStorage

function saveToFavorites(meal) {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  //to avoid Duplicates
  if (!favorites.some((fav) => fav.idMeal === meal.idMeal)) {
    favorites.push(meal);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    document.getElementById("favoritesSection").style.opacity = "0";
  }
}
function getIngredientArr(data, randomN) {
  let ingredientsArr = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient = data.meals[randomN][`strIngredient${i}`];
    if (ingredient) {
      ingredientsArr.push(ingredient);
    }
  }
  return ingredientsArr;
}

function getmeasuresArr(data, randomN) {
  let measuresArr = [];

  for (i = 1; i <= 20; i++) {
    const measure = data.meals[randomN][`strMeasure${i}`];
    if (measure && measure != " ") {
      measuresArr.push(measure);
    }
  }
  return measuresArr;
}

async function randomRecipes() {
  const strMealsArr = [];
  try {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/random.php
`);
    if (!res.ok) throw new Error("Network response was not ok");

    const data = await res.json();

    //vidioEmbed
    let vidioEmbed = "";
    if (data.meals[0].strYoutube) {
      const embedUrl = data.meals[0].strYoutube.replace("watch?v=", "embed/");
      vidioEmbed = `
        <div class="recipe-video">
          <h3>Recipe Vidio<h3>
          <iframe width="100%" height="315"
            src="${embedUrl}"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media;
            gyroscope; picture-in-picture"
            allowfullscreen>
          </iframe>
        </div>
      `;
    }

    recipeDetail.innerHTML = `
      <h3>${data.meals[0].strMeal}</h3>
      <img src="${data.meals[0].strMealThumb}" alt="recipe-image" id="recipeImg">
        <p><span>Category:</span><span class="detail">${data.meals[0].strCategory}</span></p>
        <p><span>Area:</span><span class="detail">${data.meals[0].strArea}</span></p>
        <button id="favoritesBtn" class="favoritesBtn">🌟Add to Favorites🌟</button>
        <button id="displayfavoritesBtn">🌟Display Favorites🌟</button>
    `;

    recipe.innerHTML = `
      <div class="recipe-ingr">
        <legend><span>Ingredients:</span></legend>
        <ol id="ingredientUl">
        </ol>
        <legend><span>Measures:</span></legend>
        <ul id="measuresUl">
        </ul>
      </div>

      <div class="recipe-inst">
        <legend><span>Instructions:</span></legend>
        <p>${data.meals[0].strInstructions}</p>
      </div>
      ${vidioEmbed}
    `;

    //display ingredient
    const ingredientArr = getIngredientArr(data, 0);

    const ingredientUl = document.getElementById("ingredientUl");
    ingredientUl.innerHTML = ``;
    ingredientArr.forEach((ingred) => {
      const ingredientLi = document.createElement("li");
      ingredientLi.textContent = ingred;
      ingredientUl.appendChild(ingredientLi);
    });
    //display measures
    const measuresArr = getmeasuresArr(data, 0);

    const measuresUl = document.getElementById("measuresUl");
    measuresUl.innerHTML = ``;
    measuresArr.forEach((masure) => {
      const measuresLi = document.createElement("li");
      measuresLi.textContent = masure;
      measuresUl.appendChild(measuresLi);

      //favoritesBtn
      const favoritesBtn = document.getElementById("favoritesBtn");
      favoritesBtn.addEventListener("click", () => {
        saveToFavorites(data.meals[0]);
      });

      //displayfavoritsBtn
      const displayfavoritesBtn = document.getElementById(
        "displayfavoritesBtn"
      );
      displayfavoritesBtn.addEventListener("click", () => {
        console.log("randomDisplay");

        showFavorites();
      });
    });
  } catch (err) {
    console.error("Fetch error", err.message);
    alert("Try again or use an other name!!!!");
  }
}

async function displayRecipe() {
  try {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${userInput.value}`
    );
    if (!res.ok) throw new Error("Network response was not ok");

    const data = await res.json();

    //random number between min and max: Math.floor(Math.random()*(max-min+1))+min
    //let randomN=Math.floor(Math.random()* (((data.meals).length-0+1)+1))+0;
    let randomN = Math.floor(Math.random() * data.meals.length);

    //vidioEmbed
    let vidioEmbed = "";
    if (data.meals[randomN].strYoutube) {
      const embedUrl = data.meals[randomN].strYoutube.replace(
        "watch?v=",
        "embed/"
      );
      vidioEmbed = `
        <div class="recipe-video">
          <h3>Recipe Vidio<h3>
          <iframe width="100%" height="315"
            src="${embedUrl}"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media;
            gyroscope; picture-in-picture"
            allowfullscreen>
          </iframe>
        </div>
      `;
    }

    recipeDetail.innerHTML = `
      <h3>${data.meals[randomN].strMeal}</h3>
      <img src="${data.meals[randomN].strMealThumb}" alt="${data.meals[randomN].strMeal}" id="recipeImg">
        <p><span>Category:</span><span class="detail">${data.meals[randomN].strCategory}</span></p>
        <p><span>Area:</span><span class="detail">${data.meals[randomN].strArea}</span></p>
        <button id="favoritesBtn" class="favoritesBtn">🌟Add to Favorites🌟</button>
        <button id="displayfavoritesBtn">🌟Display Favorites🌟</button>
    `;
    recipe.innerHTML = `
      <div class="recipe-ingr">
        <legend><span>Ingredients:</span></legend>
        <ol id="ingredientUl">
        </ol>
        <legend><span>Measures:</span></legend>
        <ul id="measuresUl">
        </ul>
      </div>

      <div class="recipe-inst">
        <legend><span>Instructions:</span></legend>
        <p>${data.meals[randomN].strInstructions}</p>
      </div>
      ${vidioEmbed}
    `;

    /*recipeName.textContent=`${data.meals[0].strMeal}`;
    recipeImg.getAttribute("src")=`${data.meals[0].strImageSource}`
    console.log(recipeName.textContent)*/

    //display ingredient
    const ingredientArr = getIngredientArr(data, randomN);

    const ingredientUl = document.getElementById("ingredientUl");
    ingredientUl.innerHTML = ``;
    ingredientArr.forEach((ingred) => {
      const ingredientLi = document.createElement("li");
      ingredientLi.textContent = ingred;
      ingredientUl.appendChild(ingredientLi);
    });
    //display measures
    const measuresArr = getmeasuresArr(data, randomN);

    const measuresUl = document.getElementById("measuresUl");
    measuresUl.innerHTML = ``;
    measuresArr.forEach((masure) => {
      const measuresLi = document.createElement("li");
      measuresLi.textContent = masure;
      measuresUl.appendChild(measuresLi);
    });

    //favoritesBtn
    const favoritesBtn = document.getElementById("favoritesBtn");
    favoritesBtn.addEventListener("click", () => {
      saveToFavorites(data.meals[randomN]);
      console.log(2);
    });

    //displayfavoritsBtn
    const displayfavoritesBtn = document.getElementById("displayfavoritesBtn");
    displayfavoritesBtn.addEventListener("click", () => {
      console.log("Display");
      showFavorites();
    });
  } catch (err) {
    console.error("Fetch error", err.message);
    alert("Try again or use an other name!!!!");
  }
}

//show favorites
const showFavorites = () => {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  const favContainer = document.getElementById("favorites");
  favContainer.innerHTML = "";

  if (favorites.length==0) {
    favContainer.innerHTML="<p class='favoritesP'>*No favorites yet! Add some recipes🌟🌟</p>";
  } else {
    favorites.forEach((meal) => {
      const card = document.createElement("div");
      card.classList.add("fav-card");
      card.innerHTML = `
        <h3>${meal.strMeal}</h3>
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
        <button class="favoritesBtn" onclick="removeFromFavorites('${meal.idMeal}')">Remove</button>
        `;

      favContainer.appendChild(card);
    });
  }
    document.getElementById("favoritesSection").style.opacity = "1";
};

//remove from favorites
const removeFromFavorites = (id) => {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  favorites = favorites.filter((meal) => meal.idMeal !== id);
  localStorage.setItem("favorites", JSON.stringify(favorites));
  showFavorites();
};

//display on the page
randomRecipes();

randomBtn.addEventListener("click", () => {
  randomRecipes();
});

searchBtn.addEventListener("click", () => {
  const input = userInput.value;

  if (!input) {
    alert("Please type somthing!.");
  } else {
    console.log("button clickes");
    displayRecipe();
  }
});
