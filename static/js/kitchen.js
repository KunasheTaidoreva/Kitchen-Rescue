// Variables
let selectedDish = "";
let missingDish = "";
let advice = 0;
let score = 0;
let wrongCount = 0;
let currentDishIndex = 0;

let kitchenRecipes = [];

function placeholderImage() {
    let dishImage= document.querySelector("#dish-image");
    dishImage.src="../images/placeholder.png";
}

function goToPage(url) {
    window.location.href = url;
}

function goBack(fallbackPage = "index.html") {
    if (window.history.length > 1) {
        window.history.back();
    } else if (typeof goToPage === "function") {
        goToPage(fallbackPage);
    } else {
        window.location.href = fallbackPage;
    }
}
// Validation page functions
function validateChef() {
    const name = document.getElementById('chef-name').value.trim();
    const age = parseInt(document.getElementById('chef-age').value, 10);
    const nameError = document.getElementById('name-error');

    if (!name) {
        nameError.textContent = "Please enter your chef name.";
        return;
    }

    nameError.textContent = "";

    if (isNaN(age) || age < 12) {
        document.getElementById('age-popup').showModal();
        return;
    }

    sessionStorage.setItem('playerName', name);
    sessionStorage.setItem('playerAge', age);

    goToPage('kitchenhub.html');
}

function closeAgePopup() {
    document.getElementById('age-popup').close();
}

// Kitchen Hub functions
function selectKitchen(kitchen) {
    sessionStorage.setItem('currentKitchen', kitchen);
    sessionStorage.setItem('score', '0');
    sessionStorage.setItem('waste', '0');

    goToPage('kitchen.html');
}

function openInstructions() {
    const popup = document.getElementById('instructions-popup');

    if (popup) {
        popup.showModal();
    }
}

function closeInstructions() {
    const popup = document.getElementById('instructions-popup');

    if (popup) {
        popup.close();
    }
}

function openWrongIngredientPopup(){
    const popup = document.getElementById('WrongIngredient-popup');
    if (popup) {
        popup.showModal();
    }
}

function closeWrongIngredientPopup(){
    const popup = document.getElementById('WrongIngredient-popup');
    if (popup) {
        popup.close();
    }
}

// Page initialization
document.addEventListener('DOMContentLoaded', () => {

    const greetingEl = document.getElementById('chef-greeting');
    const instructionsPopup = document.getElementById('instructions-popup');

    if (greetingEl) {
        greetingEl.textContent = sessionStorage.getItem('playerName') || 'Chef';

        if (instructionsPopup) {
            instructionsPopup.showModal();
        }
    }

    const activeKitchen = sessionStorage.getItem('currentKitchen');
    const kitchenLabel = document.getElementById('kitchen-name');

    if (activeKitchen && kitchenLabel) {
        kitchenLabel.textContent = activeKitchen.toUpperCase();
    }

});

// Pop-up functions
function openRescuedPopup(points = '+100 PTS', ecoTip = '') {

    const popup = document.getElementById('rescued-popup');
    const pointsEl = document.getElementById('points-earned');
    const tipEl = document.getElementById('eco-tip-text');

    if (pointsEl) pointsEl.textContent = points;
    if (tipEl && ecoTip) tipEl.textContent = ecoTip;

    if (popup) popup.showModal();
}

function closeRescuedPopup() {
    const popup = document.getElementById('rescued-popup');

    if (popup) popup.close();
}

function openGameOverPopup() {
    const popup = document.getElementById('gameover-popup');

    if (popup) popup.showModal();
}

function openKitchenFinishedPopup() {
    const popup = document.getElementById('KitchenFinished-popup');
    if (popup) popup.showModal();
}

function closeKitchenFinishedPopup() {
    const popup = document.getElementById('KitchenFinished-popup');
    if (popup) popup.close();
}

function closeGameOverPopup() {
    const popup = document.getElementById('gameover-popup');

    if (popup) popup.close();
}

// Restart game
function restartShift() {

    sessionStorage.setItem('score', '0');
    sessionStorage.setItem('waste', '0');

    closeGameOverPopup();

    window.location.reload();
}

// Game variables
let kitchen = sessionStorage.getItem('currentKitchen');

let dishName = document.querySelector("#dish-name");

let ingredientList = document.querySelector("#ingredients-checklist");

// Loading ingredients
async function showIngredients() {

    // Fetching recipes
    let response = await fetch(`../kitchen-recipes/${kitchen}-recipes.json`);

    let data = await response.json();

    kitchenRecipes = data;

    // Fetching wrong ingredients
    let wrong = await fetch("../kitchen-recipes/wrong-recipes.json");

    let wrongIngredients = await wrong.json();


    // Clearing previous ingredients
    ingredientList.innerHTML = "";


    // Selecting current dish
    let randomIndex = currentDishIndex;

    dishName.textContent = data.dishes[randomIndex].name;

    advice = randomIndex;


    // Displaying dish ingredients except the missing one
    for (let list = 0; list < data.dishes[randomIndex].ingredients.length - 1; list++) {

        let ingredient = document.createElement("li");

        ingredient.textContent = data.dishes[randomIndex].ingredients[list];

        ingredientList.appendChild(ingredient);

    }


    // Displaying missing ingredient placeholder
    let missing = document.createElement("li");

    missing.textContent = "???";

    ingredientList.appendChild(missing);


    // Randomly selecting shelf card positions
    let cardsNum = [];

    while (cardsNum.length < 4) {

        let cardNum = Math.floor(Math.random() * 4) + 1;

        if (!cardsNum.includes(cardNum)) {
            cardsNum.push(cardNum);
        }

    }


    // Displaying wrong ingredients
    let randomArray=[];// To store random wrong ingredient indexes and avoid duplicateslet randomArray=[];// To store random wrong ingredient indexes and avoid duplicates
    for (let card = 0; card < 3; card++) {

        let randomWrongIndex= Math.floor(Math.random() * 10);
        console.log(randomWrongIndex);

        if (!randomArray.includes(randomWrongIndex)) {
            randomArray.push(randomWrongIndex);
        } else{
            card--; // Decrement card to retry this iteration
            continue; // Skip the rest of the loop and go to the next iteration
        }
        
        
        let shelfCard = document.querySelector(`.shelf-card${cardsNum[card]}`);

        let shelfImage = shelfCard.querySelector(".shelf-img");

        let shelfText = shelfCard.querySelector("span");

        shelfText.textContent = wrongIngredients.ingredients[randomArray[card]].name;

        shelfImage.setAttribute("src", wrongIngredients.ingredients[randomArray[card]].image);

        shelfImage.setAttribute("alt", wrongIngredients.ingredients[randomArray[card]].name);

        let ActiveDish = document.querySelector("#dish-image");

        shelfCard.onclick = function () {

            ActiveDish.src = shelfImage.src;

            ActiveDish.alt = shelfText.textContent;

            selectedDish = shelfText.textContent;

        };

    }


    // Displaying correct missing ingredient
    let shelfCard = document.querySelector(`.shelf-card${cardsNum[3]}`);

    let shelfImage = shelfCard.querySelector(".shelf-img");

    let shelfText = shelfCard.querySelector("span");

    shelfText.textContent = data.dishes[randomIndex].ingredients[
        data.dishes[randomIndex].ingredients.length - 1
    ];

    shelfImage.setAttribute("src", data.dishes[randomIndex].image);

    shelfImage.setAttribute("alt", shelfText.textContent);

    missingDish = shelfText.textContent;


    // Selecting missing ingredient
    let ActiveDish = document.querySelector("#dish-image");

    shelfCard.onclick = function () {

        ActiveDish.src = shelfImage.src;

        ActiveDish.alt = shelfText.textContent;

        selectedDish = shelfText.textContent;

    };

}

// Loading dish according to the selected kitchen
if (kitchen == 'italian'|| kitchen == 'asian' || kitchen == 'bakery') {
    showIngredients();
}

// Fetching recipe file
async function file() {
    let file = await fetch(`../kitchen-recipes/${kitchen}-recipes.json`);
    let Javafile = await file.json();
    return Javafile;
}

// Checking selected ingredient
async function checkDish() {
    let response = await file();
    if (missingDish == selectedDish) {
        console.log("Yohhh");
        let statusScore = document.getElementById('score');
        score += 50;
        openRescuedPopup(score, response.dishes[advice].ecoTip);
        statusScore.textContent = score;
        return score;
    } else {
        console.log(missingDish);
        openWrongIngredientPopup();
        wrongCount++;
        if (wrongCount <= 2) {
            let wasteSlot = document.querySelector(`.waste-slot${wrongCount}`);
            wasteSlot.textContent = "X";
            let statusWaste = document.getElementById('waste-count');
            statusWaste.textContent = `${wrongCount}/3`;
            
        } else {
            openGameOverPopup();
            let wasteSlot = document.querySelector(`.waste-slot${wrongCount}`);
            wasteSlot.textContent = "X";
            let statusWaste = document.getElementById('waste-count');
            statusWaste.textContent = `${wrongCount}/3`;

        }

    }

}


// NEXT DISH FUNCTION
async function nextDish() {
    currentDishIndex++;
    selectedDish = "";
    missingDish = "";
    if (currentDishIndex < kitchenRecipes.dishes.length) {
        let dishImage= document.querySelector("#dish-image");
        dishImage.src="../images/placeholder.png";
        await showIngredients();
        console.log("Next dish loaded!");
    } else {
        console.log("Kitchen completed!");
        let statusScore = document.getElementById('score');
        console.log("Final Score: " + score);
        openKitchenFinishedPopup();
    }

}
