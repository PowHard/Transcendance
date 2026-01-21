import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import LocalGame from "./LocalGame";
import GameStatsPanel from "./GameStatsPanel";
import "../../css/game/gameButton.css";
import "../../css/game/gamePage.css";

type GameMode = "VsAI" | "VsGuest";

export default function GamePage() {
    const [username, setUsername] = useState("Player 1");

    const navigate = useNavigate();
    const location = useLocation();

    const [rulesChecked, setRulesChecked] = useState(false);
    const [rulesAccepted, setRulesAccepted] = useState(false);

    const [showStats, setShowStats] = useState(false);

    const mode = (location.state as { mode?: GameMode })?.mode;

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
                                START MATCH
                            </button>
                        </div>
                    </div>
                )}

                {/* GAME */}
                {rulesAccepted && (
                    <LocalGame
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
                    <button
                        className="game-btn secondary"
                        onClick={() => setShowStats(v => !v)}
                    >
                        {showStats ? "HIDE GAME STATS" : "SEE GAME STATS"}
                    </button>
                </div>
                {/* STATS PANEL */}
                {showStats && (
                    <div className="stats-wrapper">
                        <GameStatsPanel username={username} />
                    </div>
                )}
            </div>
        </div>
    );
}