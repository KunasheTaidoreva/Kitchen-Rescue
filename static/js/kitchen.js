let selectedDish = "";
let missingDish = "";
let advice = 0;
let score = Number(sessionStorage.getItem("score") || 0);
let wrongCount = Number(sessionStorage.getItem("waste") || 0);
let currentDishIndex = 0;
let dishSolved = false;
let gameEnded = false;
let kitchenRecipes = [];

let kitchen = sessionStorage.getItem("currentKitchen");
let dishName = document.querySelector("#dish-name");
let ingredientList = document.querySelector("#ingredients-checklist");

function placeholderImage() {
    const dishImage = document.querySelector("#dish-image");
    if (dishImage) dishImage.src = "../images/placeholder.png";
}

function goToPage(url) {
    window.location.href = url;
}

function goBack(fallbackPage = "index.html") {
    if (window.history.length > 1) {
        window.history.back();
    } else {
        goToPage(fallbackPage);
    }
}
// Validation page functions
function validateChef() {
    const name = document.getElementById("chef-name").value.trim();
    const age = parseInt(document.getElementById("chef-age").value, 10);
    const nameError = document.getElementById("name-error");

    if (!name) {
        nameError.textContent = "Please enter your chef name.";
        return;
    }

    nameError.textContent = "";

    if (isNaN(age) || age < 12) {
        document.getElementById("age-popup").showModal();
        return;
    }

    sessionStorage.setItem("playerName", name);
    sessionStorage.setItem("playerAge", age);

    goToPage("kitchenhub.html");
}

function closeAgePopup() {
    document.getElementById("age-popup").close();
}

function selectKitchen(kitchenName) {
    sessionStorage.setItem("currentKitchen", kitchenName);
    sessionStorage.setItem("score", "0");
    sessionStorage.setItem("waste", "0");
    sessionStorage.removeItem("scoreSubmitted");

    goToPage("kitchen.html");
}

function openInstructions() {
    const popup = document.getElementById("instructions-popup");
    if (popup) popup.showModal();
}

function closeInstructions() {
    const popup = document.getElementById("instructions-popup");
    if (popup) popup.close();
}

function openWrongIngredientPopup() {
    const popup = document.getElementById("WrongIngredient-popup");
    if (popup) popup.showModal();
}

function closeWrongIngredientPopup() {
    const popup = document.getElementById("WrongIngredient-popup");
    if (popup) popup.close();
}

function openRescuedPopup(points = "+50 PTS", ecoTip = "") {
    const popup = document.getElementById("rescued-popup");
    const pointsEl = document.getElementById("points-earned");
    const tipEl = document.getElementById("eco-tip-text");

    if (pointsEl) pointsEl.textContent = points;
    if (tipEl && ecoTip) tipEl.textContent = ecoTip;
    if (popup) popup.showModal();
}

function closeRescuedPopup() {
    const popup = document.getElementById("rescued-popup");
    if (popup) popup.close();
}

function openGameOverPopup() {
    const popup = document.getElementById("gameover-popup");
    if (popup) popup.showModal();
}

function closeGameOverPopup() {
    const popup = document.getElementById("gameover-popup");
    if (popup) popup.close();
}

function openKitchenFinishedPopup() {
    const popup = document.getElementById("KitchenFinished-popup");
    if (popup) popup.showModal();
}

function closeKitchenFinishedPopup() {
    const popup = document.getElementById("KitchenFinished-popup");
    if (popup) popup.close();
}

function updateGameStatus() {
    const statusScore = document.getElementById("score");
    const statusWaste = document.getElementById("waste-count");

    if (statusScore) statusScore.textContent = score;
    if (statusWaste) statusWaste.textContent = `${wrongCount}/3`;

    sessionStorage.setItem("score", String(score));
    sessionStorage.setItem("waste", String(wrongCount));

    for (let i = 1; i <= 3; i++) {
        const wasteSlot = document.querySelector(`.waste-slot${i}`);

        if (wasteSlot) {
            wasteSlot.textContent = i <= wrongCount ? "X" : "";
        }
    }
}

function restartShift() {
    sessionStorage.setItem("score", "0");
    sessionStorage.setItem("waste", "0");
    sessionStorage.removeItem("scoreSubmitted");

    score = 0;
    wrongCount = 0;
    currentDishIndex = 0;
    selectedDish = "";
    missingDish = "";
    dishSolved = false;
    gameEnded = false;

    window.location.reload();
}

async function showIngredients() {
    try {
        const response = await fetch(`../kitchen-recipes/${kitchen}-recipes.json`);

        if (!response.ok) {
            throw new Error("Unable to load kitchen recipes.");
        }

        const data = await response.json();
        kitchenRecipes = data;

        const wrongResponse = await fetch("../kitchen-recipes/wrong-recipes.json");

        if (!wrongResponse.ok) {
            throw new Error("Unable to load wrong ingredients.");
        }

        const wrongIngredients = await wrongResponse.json();

        ingredientList = document.querySelector("#ingredients-checklist");
        dishName = document.querySelector("#dish-name");

        if (!ingredientList || !dishName) return;

        ingredientList.innerHTML = "";

        const randomIndex = currentDishIndex;

        if (!data.dishes[randomIndex]) return;

        dishName.textContent = data.dishes[randomIndex].name;
        advice = randomIndex;

        const ingredients = data.dishes[randomIndex].ingredients;

        for (let i = 0; i < ingredients.length - 1; i++) {
            const ingredient = document.createElement("li");
            ingredient.textContent = ingredients[i];
            ingredientList.appendChild(ingredient);
        }

        const missing = document.createElement("li");
        missing.textContent = "???";
        ingredientList.appendChild(missing);

        const cardNumbers = [];

        while (cardNumbers.length < 4) {
            const cardNumber = Math.floor(Math.random() * 4) + 1;

            if (!cardNumbers.includes(cardNumber)) {
                cardNumbers.push(cardNumber);
            }
        }

        const wrongOptions = [...wrongIngredients.ingredients];

        for (let i = wrongOptions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [wrongOptions[i], wrongOptions[j]] = [wrongOptions[j], wrongOptions[i]];
        }

        for (let i = 0; i < 3; i++) {
            const shelfCard = document.querySelector(`.shelf-card${cardNumbers[i]}`);

            if (!shelfCard) continue;

            const shelfImage = shelfCard.querySelector(".shelf-img");
            const shelfText = shelfCard.querySelector("span");

            shelfText.textContent = wrongOptions[i].name;
            shelfImage.setAttribute("src", wrongOptions[i].image);
            shelfImage.setAttribute("alt", wrongOptions[i].name);

            shelfCard.onclick = function() {
                if (dishSolved || gameEnded) return;

                const activeDish = document.querySelector("#dish-image");

                if (activeDish) {
                    activeDish.src = shelfImage.src;
                    activeDish.alt = shelfText.textContent;
                }

                selectedDish = shelfText.textContent;
            };
        }

        const correctCard = document.querySelector(`.shelf-card${cardNumbers[3]}`);

        if (!correctCard) return;

        const correctImage = correctCard.querySelector(".shelf-img");
        const correctText = correctCard.querySelector("span");

        missingDish = ingredients[ingredients.length - 1];

        correctText.textContent = missingDish;
        correctImage.setAttribute("src", data.dishes[randomIndex].image);
        correctImage.setAttribute("alt", missingDish);

        correctCard.onclick = function() {
            if (dishSolved || gameEnded) return;

            const activeDish = document.querySelector("#dish-image");

            if (activeDish) {
                activeDish.src = correctImage.src;
                activeDish.alt = correctText.textContent;
            }

            selectedDish = correctText.textContent;
        };

    } catch (error) {
        console.error("Error loading ingredients:", error);
    }
}

async function file() {
    const response = await fetch(`../kitchen-recipes/${kitchen}-recipes.json`);

    if (!response.ok) {
        throw new Error("Unable to load recipe file.");
    }

    return await response.json();
}

async function saveFinalScore() {
    updateGameStatus();

    if (sessionStorage.getItem("scoreSubmitted") === "true") {
        return;
    }

    if (typeof submitScore === "function") {
        const saved = await submitScore();

        if (saved) {
            sessionStorage.setItem("scoreSubmitted", "true");
        } else {
            console.error("Score was not saved. Please check the API.");
        }
    } else {
        console.error("submitScore() is not available. Check api.js.");
    }
}

async function checkDish() {
    if (dishSolved || gameEnded) return;

    if (!selectedDish) {
        alert("Please select an ingredient first!");
        return;
    }

    if (selectedDish === missingDish) {
        dishSolved = true;

        score += 50;
        updateGameStatus();

        try {
            const recipeData = await file();
            openRescuedPopup("+50 PTS", recipeData.dishes[advice].ecoTip);
        } catch (error) {
            console.error("Unable to load eco tip:", error);
            openRescuedPopup("+50 PTS");
        }

    } else {
        wrongCount++;
        updateGameStatus();

        if (wrongCount >= 3) {
            gameEnded = true;
            await saveFinalScore();
            openGameOverPopup();
        } else {
            openWrongIngredientPopup();
        }
    }
}

async function nextDish() {
    if (!dishSolved || gameEnded) return;

    currentDishIndex++;
    selectedDish = "";
    missingDish = "";
    dishSolved = false;

    if (currentDishIndex < kitchenRecipes.dishes.length) {
        const dishImage = document.querySelector("#dish-image");

        if (dishImage) {
            dishImage.src = "../images/placeholder.png";
        }

        await showIngredients();

    } else {
        gameEnded = true;
        await saveFinalScore();
        openKitchenFinishedPopup();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const activeKitchen = sessionStorage.getItem("currentKitchen");
    const kitchenLabel = document.getElementById("kitchen-name");

    if (activeKitchen && kitchenLabel) {
        kitchenLabel.textContent = activeKitchen.toUpperCase();
    }

    if (document.getElementById("score")) {
        updateGameStatus();
    }

    if (
        document.getElementById("ingredients-checklist") &&
        ["italian", "asian", "bakery"].includes(kitchen)
    ) {
        showIngredients();
    }
});