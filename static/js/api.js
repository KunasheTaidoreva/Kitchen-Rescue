
async function submitScore() {
    // Do not save the same game session twice.
    if (sessionStorage.getItem("scoreSubmitted") === "true") {
        return true;
    }

    const playerName = sessionStorage.getItem("playerName");
    const score = Number(sessionStorage.getItem("score") || 0);
    const kitchen = (
        sessionStorage.getItem("currentKitchen") || ""
    ).toLowerCase();

    if (!playerName || !kitchen) {
        console.error("Missing player name or kitchen.");
        return false;
    }

    try {
        const response = await fetch("/api/scores", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                player_name: playerName,
                score: score,
                kitchen: kitchen
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Unable to save score");
        }

        sessionStorage.setItem("scoreSubmitted", "true");
        console.log("Score saved:", data);

        return true;

    } catch (error) {
        console.error("Score submission failed:", error);
        return false;
    }
}


async function fetchLeaderboard() {
    try {
        const response = await fetch("/api/leaderboard");

        if (!response.ok) {
            throw new Error("Unable to load leaderboard");
        }

        const data = await response.json();

        return data.leaderboard || [];

    } catch (error) {
        console.error("Leaderboard loading failed:", error);
        return [];
    }
}
