import { useNavigate } from "react-router-dom";
import LocalGame from "./LocalGame";
import "../../css/game/gameButton.css";
import "../../css/game/gamePage.css";

export default function GamePage() {
    const navigate = useNavigate();

    const handleBackToProfile = () => {
        const confirmLeave = window.confirm(
            "Are you sure you want to go back to your profile?\n\nYour current game will end and the score will NOT be saved."
        );
        if (confirmLeave) {
            navigate("/profile");
        }
    };
    return (
        <div className="game-page">
            <div className="game-card">
                <h1 className="game-title">PONG MATCH</h1>

                {/* PLAYER INFO */}
                <div className="players-bar">
                    <div className="player left">
                        <span className="player-name">Player 1</span>
                        <span className="player-keys">W / S</span>
                    </div>

                    <div className="player right">
                        <span className="player-name">Player 2</span>
                        <span className="player-keys">↑ / ↓</span>
                    </div>
                </div>

                <LocalGame />

                <div className="game-footer">
                    <button
                        className="game-btn leave-btn"
                        onClick={handleBackToProfile}
                    >
                        LEAVE THE MATCH
                    </button>
                </div>
            </div>
        </div>
    );
}
