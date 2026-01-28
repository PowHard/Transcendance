import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "../../css/game/gameButton.css";
import "../../css/game/gamePage.css";
import "../../css/game/gameMenu.css";
import Pong2D from "../../assets/avatars/2DPong.png";
import Pong3D from "../../assets/avatars/3DPong.png";

type Dimension = "2D" | "3D";

export default function GameMenuPage() {
    const navigate = useNavigate();

    const [selectedMode, setSelectedMode] = useState<"VsAI" | "VsGuest" | null>(null);

    const [dimension, setDimension] = useState<Dimension | null>(null);

    const [step, setStep] = useState<1 | 2>(1);

    useEffect(() => {
        const alreadyReloaded = sessionStorage.getItem("menuReloaded");

        if (!alreadyReloaded) {
            sessionStorage.setItem("menuReloaded", "true");
            window.location.reload();
        }
    }, []);

    const goToProfile = () => {
        // navigate("/profile");
        window.location.href = "/profile";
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

                        {/* ================= STEP 1 ================= */}
                        {step === 1 && (
                            <>
                                <h2 className="menu-subtitle">
                                    <span className="step-number">1</span> Select Game Mode
                                </h2>

                                <div className="mode-cards">
                                    {/* VS AI */}
                                    <div
                                        className={`mode-card ${
                                            selectedMode === "VsAI" ? "selected" : ""
                                        }`}
                                        tabIndex={0}
                                        onClick={() => setSelectedMode("VsAI")}
                                    >
                                        <div className="mode-icon">🤖</div>
                                        <h3>1 Player</h3>
                                        <p>VS AI</p>
                                        <p>
                                            Play against an AI opponent. Ideal for practice
                                            and solo matches.
                                        </p>
                                    </div>

                                    {/* VS Guest */}
                                    <div
                                        className={`mode-card ${
                                            selectedMode === "VsGuest" ? "selected" : ""
                                        }`}
                                        tabIndex={0}
                                        onClick={() => setSelectedMode("VsGuest")}
                                    >
                                        <div className="mode-icon">👥</div>
                                        <h3>2 Players</h3>
                                        <p>VS Guest</p>
                                        <p>
                                            Play with a friend on the same keyboard.
                                            No account required for the second player.
                                        </p>
                                    </div>
                                </div>

                                {/* NEXT BUTTON */}
                                <button
                                    className="game-btn primary"
                                    style={{ marginTop: "2rem" }}
                                    disabled={!selectedMode}
                                    onClick={() => setStep(2)}
                                >
                                    NEXT
                                </button>
                            </>
                        )}

                        {/* ================= STEP 2 ================= */}
                        {step === 2 && (
                            <>
                                <h2 className="menu-subtitle">
                                    <span className="step-number">2</span> Select Game Dimension
                                </h2>

                                {/* PREVIEW IMAGE */}
                                {dimension && (
                                    <div className="dimension-preview">
                                        <img
                                            src={dimension === "2D" ? Pong2D : Pong3D}
                                            alt={`${dimension} Pong Preview`}
                                        />
                                    </div>
                                )}

                                {/* DIMENSION CARDS */}
                                <div className="dimension-cards">
                                    <div
                                        className={`dimension-card ${
                                            dimension === "2D" ? "selected" : ""
                                        }`}
                                        onClick={() => setDimension("2D")}
                                    >
                                        <h3>2D Mode</h3>
                                        <p>Classic Pong gameplay</p>
                                    </div>

                                    <div
                                        className={`dimension-card ${
                                            dimension === "3D" ? "selected" : ""
                                        }`}
                                        onClick={() => setDimension("3D")}
                                    >
                                        <h3>3D Mode</h3>
                                        <p>Depth & perspective gameplay</p>
                                    </div>
                                </div>

                                {/* ACTION BUTTONS */}
                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "center",
                                        gap: "1rem",
                                        marginTop: "1.5rem",
                                    }}
                                >
                                    <button
                                        className="game-btn secondary"
                                        onClick={() => setStep(1)}
                                    >
                                        ← BACK
                                    </button>

                                    <button
                                        className="game-btn primary"
                                        disabled={!dimension}
                                        onClick={() =>
                                            navigate("/game/play", {
                                                state: {
                                                    mode: selectedMode,
                                                    dimension,
                                                },
                                            })
                                        }
                                    >
                                        START MATCH
                                    </button>
                                </div>
                            </>
                        )}

                        {/* EXTRA ACTIONS */}
                        <button
                            className="game-btn secondary"
                            onClick={goToStats}
                            style={{ marginTop: "2rem" }}
                        >
                            📊 View Your Game Stats
                        </button>

                        <button
                            className="game-btn secondary"
                            onClick={goToProfile}
                        >
                            ← Back to Profile
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );

}