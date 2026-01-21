type GameResultPlayload = {
    player2Name: string;
    player1Score: number;
    player2Score: number;
};

//send the request(game result) to api
export async function postGameResult(payload: GameResultPlayload) {
    const token = localStorage.getItem("token");
    const res = await fetch("/api/game/result", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
        const messsage = data?.messsage || `HTTP ${res.status}`;
        throw new Error(messsage);
    }
    return data;
}

//get the game stats
export async function fetchGameStats() {
    const token = localStorage.getItem("token");
    const res = await fetch("/api/game/stats", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    if (!res.ok)
        throw new Error("Failed to load stats");
    return res.json();
}

//get the game match details
export async function fetchGameMatches() {
    const token = localStorage.getItem("token");
    const res = await fetch("/api/game/matches", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    if (!res.ok)
        throw new Error("Failed to load matches");
    return res.json();
}