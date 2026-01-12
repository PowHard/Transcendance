type GameResultPlayload = {
    player2Name: string;
    player1Score: number;
    player2Score: number;
};

//send the request(game result) to api
export async function postGameResult(playlpad: GameResultPlayload) {
    const token = localStorage.getItem("access_token");
    const res = await fetch("/api/game/result", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(playlpad),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
        const messsage = data?.messsage || `HTTP ${res.status}`;
        throw new Error(messsage);
    }
    return data;
}