import { useEffect, useRef, useState } from "react";
import "../../css/game/game.css";
import "../../css/game/gameButton.css";
import { GameEngine } from "./GameEngine";
import { InputController } from "./InputController";
import { Renderer } from "./Renderer";
import { postGameResult } from "./api";

//React component responsible for running and displaying a local Pong game
export default function LocalGame() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const engineRef = useRef<GameEngine | null>(null);
    const [, forceRender] = useState(0);
    const gameResultSentRef = useRef(false);

    useEffect(() => {
        const engine = new GameEngine();
        engineRef.current = engine;

        const canvas = canvasRef.current!;
        canvas.width = engine.state.table.width;
        canvas.height = engine.state.table.height;

        const leftInput = new InputController({ up: "w", down: "s" });
        const rightInput = new InputController({ up: "ArrowUp", down: "ArrowDown" });

        const renderer = new Renderer(canvas);

        let lastTime = performance.now();
        let animationId: number;

        const loop = (time: number) => {
            const deltaTime = (time - lastTime) / 1000;
            lastTime = time;

            engine.applyInput("left", leftInput.consumeInput());
            engine.applyInput("right", rightInput.consumeInput());

            engine.tick(deltaTime);
            if (engine.state.phase == "FINISHED" && !gameResultSentRef.current) {
                console.log("Sending the game result to api");
                gameResultSentRef.current = true;
                postGameResult({
                    player2Name: "Guest", //for now
                    player1Score: engine.state.scoreLeft,
                    player2Score: engine.state.scoreRight,
                }).catch(err => {
                    console.error("Failed to save game result", err);
                });
            }

            renderer.render(engine.state);

            forceRender(v => v + 1);

            animationId = requestAnimationFrame(loop);
        };

        animationId = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(animationId);
            leftInput.destroy();
            rightInput.destroy();
        };
    }, []);

    const state = engineRef.current?.state;

    const handleRematch = () => {
        engineRef.current = new GameEngine();
        gameResultSentRef.current = false;
        forceRender(v => v + 1);
    };

    return (
        <div className="game-wrapper">
            {/* LEFT SCORE */}
            <div className="side-score left">
                {engineRef.current?.state.scoreLeft}
            </div>

            {/* GAME */}
            <div className="game-container">
                {engineRef.current?.state.phase === "IDLE" && (
                    <button
                        className="game-btn start-btn"
                        onClick={() => {
                            engineRef.current?.startGame();
                            forceRender(v => v + 1);
                        }}
                        >
                        Start
                    </button>
                )}

                <canvas ref={canvasRef} />

                {engineRef.current?.state.phase === "COUNTDOWN" && (
                    <div className="countdown">
                        {Math.ceil(engineRef.current.state.countdown)}
                    </div>
                )}

                {/* WINNER OVERLAY */}
                {state?.phase === "FINISHED" && (
                    <div className="winner-overlay">
                        <div className="winner-card">
                            <h2>
                                {state.winner === "left"
                                    ? "🏆 Player 1 Wins!"
                                    : "🏆 Player 2 Wins!"}
                            </h2>

                            <p className="final-score">
                                Final Score: {state.scoreLeft} – {state.scoreRight}
                            </p>

                            <button
                                className="game-btn rematch-btn"
                                onClick={handleRematch}
                            >
                                REMATCH
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* RIGHT SCORE */}
            <div className="side-score right">
                {engineRef.current?.state.scoreRight}
            </div>
        </div>
    );
}
