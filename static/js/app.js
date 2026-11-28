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

// Page initialization
document.addEventListener('DOMContentLoaded', () => {
    const greetingEl = document.getElementById('chef-greeting');
    const instructionsPopup = document.getElementById('instructions-popup');

    // Only auto-open Instructions on Kitchen Hub if chef greeting is only there
    if (greetingEl) {
        greetingEl.textContent = sessionStorage.getItem('playerName') || 'Chef';
        if (instructionsPopup) {
            instructionsPopup.showModal();
        }
    }

    // Apply selected kitchen theme on the kitchen game page
    const activeKitchen = sessionStorage.getItem('currentKitchen');
    const kitchenLabel = document.getElementById('kitchen-name');
    if (activeKitchen && kitchenLabel) {
        kitchenLabel.textContent = activeKitchen.toUpperCase();
    }
});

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

function closeGameOverPopup() {
    const popup = document.getElementById('gameover-popup');
    if (popup) popup.close();
}

function restartShift() {
    sessionStorage.setItem('score', '0');
    sessionStorage.setItem('waste', '0');
    closeGameOverPopup();
    window.location.reload();
}