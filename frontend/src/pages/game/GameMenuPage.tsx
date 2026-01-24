import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../../css/game/gameButton.css";
import "../../css/game/gamePage.css";
import "../../css/game/gameMenu.css";


export default function GameMenuPage() {
    const navigate = useNavigate();

    const [hoveredMode, setHoveredMode] = useState<"VsAI" | "VsGuest" | null>(null);

    const startGame = (mode: "VsAI" | "VsGuest") => {
        navigate("/game/play", { state: { mode } });
    };

    const goToProfile = () => {
        navigate("/profile");
    };

    const goToStats = () => {
        navigate("/game/stats");
    };

    return (
        <div className="game-page">
            <div className="game-box">
                <h1 className="game-title">PONG MENU</h1>

                <div className="game-content">
                    <div className="game-mode-menu">
                        <h2 className="menu-subtitle">Select Game Mode</h2>

                        <div className="mode-cards">
                            {/* VS AI */}
                            <div
                                className="mode-card"
                                onMouseEnter={() => setHoveredMode("VsAI")}
                                onMouseLeave={() => setHoveredMode(null)}
                                onFocus={() => setHoveredMode("VsAI")}
                                onBlur={() => setHoveredMode(null)}
                                tabIndex={0}
                                onClick={() => startGame("VsAI")}
                                >
                                <div className="mode-icon">🤖</div>
                                    <h3>1 Player</h3>
                                <p>VS AI</p>
                            </div>

                            {/* VS Guest */}
                            <div
                                className="mode-card"
                                onMouseEnter={() => setHoveredMode("VsGuest")}
                                onMouseLeave={() => setHoveredMode(null)}
                                onFocus={() => setHoveredMode("VsGuest")}
                                onBlur={() => setHoveredMode(null)}
                                tabIndex={0}
                                onClick={() => startGame("VsGuest")}
                                >
                                <div className="mode-icon">👥</div>
                                    <h3>2 Players</h3>
                                <p>VS Guest</p>
                            </div>
                        </div>

                    {/* Hover description */}
                    <div className="mode-description">
                        {hoveredMode === "VsAI" && (
                            <>
                                <h4>AI Mode</h4>
                                <p>
                                    Play against an AI opponent.  
                                    Ideal for practice and solo matches.
                                </p>
                            </>
                        )}

                        {hoveredMode === "VsGuest" && (
                            <>
                                <h4>Local Multiplayer</h4>
                                <p>
                                    Play with a friend on the same keyboard.  
                                    No account required for the second player.
                                </p>
                            </>
                        )}
                    </div>

                    <button
                        className="game-btn secondary"
                        onClick={goToStats}
                    >
                        📊 View Your Game Stats
                    </button>

                    <button className="game-btn secondary" onClick={goToProfile}>
                        ← Back to Profile
                    </button>
                    </div>
                </div>
            </div>
        </div>
    );

}