document.addEventListener("DOMContentLoaded", async function() {
    const finalScore = Number(sessionStorage.getItem("score") || 0);
    const finalWaste = Number(sessionStorage.getItem("waste") || 0);
    const playerName = sessionStorage.getItem("playerName") || "";

    const finalScoreElement = document.getElementById("final-score");
    const finalWasteElement = document.getElementById("final-waste");
    const wasteBoxes = document.querySelectorAll("#waste-summary-boxes .waste-slot");
    const leaderboardRows = document.getElementById("leaderboard-rows");

    if (finalScoreElement) {
        finalScoreElement.textContent = String(finalScore).padStart(5, "0");
    }

    if (finalWasteElement) {
        finalWasteElement.textContent = finalWaste;
    }

    wasteBoxes.forEach(function(box, index) {
        box.classList.toggle("filled", index < finalWaste);
    });

    if (typeof fetchLeaderboard !== "function") {
        console.error("fetchLeaderboard() is not available. Check api.js.");
        return;
    }

    const leaderboard = await fetchLeaderboard();

    if (!leaderboardRows) return;

    leaderboardRows.innerHTML = "";

    if (!leaderboard || leaderboard.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 3;
        cell.textContent = "No scores yet. Be the first Junior Chef!";

        row.appendChild(cell);
        leaderboardRows.appendChild(row);

        return;
    }

    const currentPlayerIndex = leaderboard.findIndex(function(record) {
        return record.player_name === playerName &&
            Number(record.score) === finalScore;
    });

    leaderboard.slice(0, 5).forEach(function(record, index) {
        const row = document.createElement("tr");

        if (index === currentPlayerIndex) {
            row.classList.add("current-player");
        }

        const rankCell = document.createElement("td");
        const nameCell = document.createElement("td");
        const scoreCell = document.createElement("td");

        rankCell.textContent = index + 1;
        nameCell.textContent = record.player_name;
        scoreCell.textContent = record.score;

        row.appendChild(rankCell);
        row.appendChild(nameCell);
        row.appendChild(scoreCell);

        leaderboardRows.appendChild(row);
    });
});