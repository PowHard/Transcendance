import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import LocalGame from "./LocalGame";
import LocalGame3D from "./LocalGame3D";
import "../../css/game/gameButton.css";

type GameMode = "VsAI" | "VsGuest";
type Dimension = "2D" | "3D";

export default function GamePage() {
    const [username, setUsername] = useState("Player 1");

    const navigate = useNavigate();
    const location = useLocation();

    const [rulesChecked, setRulesChecked] = useState(false);
    const [rulesAccepted, setRulesAccepted] = useState(false);

    const { mode, dimension } = location.state as {
        mode?: GameMode;
        dimension?: Dimension;
    };

    if (!mode || !dimension) {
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
                if (import.meta.env.DEV) {
                    console.error("Failed to fetch user", err);
                }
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
                            <h2>{dimension} Pong Rules ({mode})</h2>

                            <ul className="rules-list">
                                <li>First player to reach 5 points wins.</li>

                                {mode == "VsAI" && (
                                    <>
                                        <li>Use "W" and "S" key to move your paddle.</li>
                                    </>
                                )}

                                {mode == "VsGuest" && (
                                    <>
                                        <li>{username} will use "W" and "S" key to move the paddle.</li>
                                        <li>Guest player will use "🡡" and "🡣" key to move the paddle.</li>
                                    </>
                                )}

                                {dimension === "2D" && (
                                    <>
                                        <li>Classic 2D top-down Pong gameplay.</li>
                                        <li>Ball speed increases gradually.</li>
                                    </>
                                )}

                                {dimension === "3D" && (
                                    <>
                                        <li>You can change the camera angle with "A" and "D" key.</li>
                                        <li>3D perspective affects ball depth.</li>
                                        <li>Depth perception matters for defense.</li>
                                    </>
                                )}

                                <li>
                                    Leaving the match early will NOT save the score.
                                </li>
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
                {rulesAccepted && dimension === "2D" && (
                    <LocalGame mode={mode} username={username} />
                )}

                {rulesAccepted && dimension === "3D" && (
                    <LocalGame3D mode={mode} username={username} />
                )}

                {/* FOOTER */}
                <div className="game-footer">
                    <button className="game-btn" onClick={handleBackToMenu}>
                        BACK TO GAME MENU
                    </button>
                </div>
            </div>
        </div>
    );
}