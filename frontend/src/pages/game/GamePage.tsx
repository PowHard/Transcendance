import { useNavigate, useLocation } from "react-router-dom";
import LocalGame from "./LocalGame";
import "../../css/game/gameButton.css";
import "../../css/game/gamePage.css";

type GameMode = "VsAI" | "VsGuest";

export default function GamePage() {
    const navigate = useNavigate();
    const location = useLocation();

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

    return (
        <div className="game-page">
            <div>
                <h1 className="game-title">PONG MATCH</h1>

                {/* PLAYER INFO */}
                <div className="players-bar">
                    <div className="player left">
                        <span className="player-name">Player 1</span>
                        <span className="player-keys">W / S</span>
                    </div>

                    <div className="player right">
                        <span className="player-name">
                            {mode === "VsAI" ? "AI" : "Player 2"}
                        </span>
                        <span className="player-keys">
                            {mode === "VsAI" ? "Auto" : "↑ / ↓"}
                        </span>
                    </div>
                </div>

                <LocalGame
                    mode={mode}
                    onBackToMenu={handleBackToMenu}
                    />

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