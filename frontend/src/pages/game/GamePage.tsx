import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import LocalGame from "./LocalGame";
import LocalGame3D from "./LocalGame3D";
import GameStatsPanel from "./GameStatsPanel";
import "../../css/game/gameButton.css";
import Pong2D from "../../assets/avatars/2DPong.png";
import Pong3D from "../../assets/avatars/3DPong.png";

type GameMode = "VsAI" | "VsGuest";

export default function GamePage() {
    const [username, setUsername] = useState("Player 1");

    const navigate = useNavigate();
    const location = useLocation();

    const [rulesChecked, setRulesChecked] = useState(false);
    const [rulesAccepted, setRulesAccepted] = useState(false);

    const mode = (location.state as { mode?: GameMode })?.mode;
    const [gameView, setGameView] = useState<"2D" | "3D">("2D");
    const [gameStarted, setGameStarted] = useState(false);

    if (!mode) {
        navigate("/game/menu");
        return null;
    }

    const handleBackToMenu = () => {
        const confirmLeave = window.confirm(
            "Are you sure you want to go back to the game menu?\n\nIf you didn't finish the match, your score will NOT be saved."
        );
        if (confirmLeave) {
            navigate("/game/menu");
        }
    };

    useEffect(() => {
        const fetchMe = async () => {
            const token = localStorage.getItem("token");
            if (!token)
                return;

            try {
                const res = await fetch("/api/auth/me", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (!res.ok)
                    return;

                const data = await res.json();
                if (data.username) {
                    setUsername(data.username);
                }
            } catch (err) {
                console.error("Failed to fetch user", err);
            }
        };

        fetchMe();
    }, []);



    return (
        <div className="game-page">
            <div>
                <h1 className="game-title">PONG MATCH</h1>

                {/* PLAYER INFO */}
                <div className="players-bar">
                    <div className="player left">
                        <span className="player-name">{username}</span>
                        <span className="player-keys">W / S</span>
                    </div>

                    <div className="player right">
                        <span className="player-name">
                            {mode === "VsAI" ? "AI" : "Guest"}
                        </span>
                        <span className="player-keys">
                            {mode === "VsAI" ? "Auto" : "↑ / ↓"}
                        </span>
                    </div>
                </div>

                {/* RULES OVERLAY */}
                {!rulesAccepted && (
                    <div className="rules-overlay">
                        <div className="rules-card">
                            <h2>Game Rules</h2>

                            <ul className="rules-list">
                                <li>First player to reach 5 points wins.</li>
                                <li>Use your assigned keys to move your paddle.</li>
                                <li>If you leave the match before the match finishes, the score will NOT be saved.</li>
                            </ul>

                            <label className="rules-checkbox">
                                <input
                                    type="checkbox"
                                    checked={rulesChecked}
                                    onChange={(e) =>
                                        setRulesChecked(e.target.checked)
                                    }
                                />
                                I have read and understood the rules
                            </label>

                            <button
                                className="game-btn"
                                disabled={!rulesChecked}
                                onClick={() => setRulesAccepted(true)}
                            >
                                CHOOSE YOUR DIMENSION
                            </button>
                        </div>
                    </div>
                )}

                {/* GAME */}
                {rulesAccepted && !gameStarted && (
                    <div className="game-version-choice" style={{ marginTop: "2rem", textAlign: "center" }}>
                        <h2>Choose a game version :</h2>

                        {/* generated image visualizer */}
                        <div style={{ margin: "1rem 0" }}>
                            <img
                                src={gameView === "3D" ? Pong3D : Pong2D} 
                                alt={`Pong ${gameView}`} 
                                style={{ width: "600px", height: "auto", borderRadius: "0.5rem", boxShadow: "0 0 10px rgba(0,0,0,0.5)" }}
                            />
                        </div>
                        {/* 2D / 3D bouttons */}
                        <div style={{ display: "inline-flex", gap: "1rem" }}>
                            <button
                                className={`game-btn ${gameView === "2D" ? "active" : ""}`}
                                onClick={() => setGameView("2D")}
                            >
                                2D
                            </button>

                            <button
                                className={`game-btn ${gameView === "3D" ? "active" : ""}`}
                                onClick={() => setGameView("3D")}
                            >
                                3D
                            </button>
                        </div>

                        {/* START MATCH */}
                        <div style={{ marginTop: "2rem" }}>
                            <button
                                className="game-btn primary"
                                onClick={() => setGameStarted(true)}
                            >
                                START MATCH
                            </button>
                        </div>
                    </div>
                )}
                {rulesAccepted && gameStarted && gameView === "2D" && (
                    <LocalGame
                        mode={mode}
                        username={username}
                    />
                )}

                {rulesAccepted && gameStarted && gameView === "3D" && (
                    <LocalGame3D
                        mode={mode}
                        username={username}
                    />
                )}
                {/* FOOTER */}
                <div className="game-footer">
                    <button
                        className="game-btn"
                        onClick={handleBackToMenu}
                    >
                        BACK TO GAME MENU
                    </button>
                </div>
            </div>
        </div>
    );
}