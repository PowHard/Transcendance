import { useNavigate } from "react-router-dom";
import "../../css/game/gameButton.css";
import "../../css/game/gamePage.css";

export default function GameMenuPage() {
    const navigate = useNavigate();

    const startGame = (mode: "VsAI" | "VsGuest") => {
        navigate("/game/play", { state: { mode } });
    };

    return (
        <div className="game-page">
            <div className="game-box">
                <h1 className="game-title">PONG MENU</h1>

                <div className="game-content">
                    <div className="game-mode-menu">
                        <h2>Select Game Mode</h2>

                        <button
                            className="game-btn game-mode-btn-AI"
                            onClick={() => startGame("VsAI")}
                        >
                            1 Player (VS AI)
                        </button>

                        <button
                            className="game-btn game-mode-btn-Guest"
                            onClick={() => startGame("VsGuest")}
                        >
                            2 Players (VS Guest)
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}