import { useEffect, useRef, useState } from "react";
import "../../css/game/game.css";
import "../../css/game/gameButton.css";
import { GameEngine } from "./GameEngine";
import { InputController } from "./InputController";
import { Renderer } from "./Renderer";
import { AIController } from "./AIController";
import { postGameResult } from "./api";

type GameMode = "VsAI" | "VsGuest";

type Props = {
    mode: GameMode;
};

//React component responsible for running and displaying a local Pong game
export default function LocalGame({ mode }: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const engineRef = useRef<GameEngine | null>(null);
    const rendererRef = useRef<Renderer | null>(null);
    const aiRef = useRef<AIController | null>(null);
    const gameResultSentRef = useRef(false);

    const [, forceRender] = useState(0);

    //Game set up and loop
    useEffect(() => {
        const engine = new GameEngine(mode);
        engineRef.current = engine;

        if (mode === "VsAI") {
            aiRef.current = new AIController();
        }

        const canvas = canvasRef.current!;
        canvas.width = engine.state.table.width;
        canvas.height = engine.state.table.height;

        const leftInput = new InputController({ up: "w", down: "s" });
        const rightInput =
            mode === "VsGuest"
                ? new InputController({ up: "ArrowUp", down: "ArrowDown" })
                : null;

        const renderer = new Renderer(canvas);
        rendererRef.current = renderer;

        let lastTime = performance.now();
        let animationId: number;

        const loop = (time: number) => {
            const deltaTime = (time - lastTime) / 1000;
            lastTime = time;

            const currentEngine = engineRef.current;
            if (!currentEngine)
                return;

            //left player (user)
            currentEngine.applyInput("left", leftInput.consumeInput());

            //right player (AI or guest)
            if (mode === "VsAI" && aiRef.current) {
                currentEngine.applyInput(
                    "right",
                    aiRef.current.getInput(currentEngine.state)
                );
            } else if (rightInput) {
                currentEngine.applyInput("right", rightInput.consumeInput());
            }

            currentEngine.tick(deltaTime);

            //save the result
            if (currentEngine.state.phase === "FINISHED" && !gameResultSentRef.current) {
                gameResultSentRef.current = true;

                postGameResult({
                    player2Name: mode === "VsAI" ? "AI" : "Guest",
                    player1Score: currentEngine.state.scoreLeft,
                    player2Score: currentEngine.state.scoreRight,
                }).catch(console.error);
            }

            renderer.render(currentEngine.state);
            forceRender(v => v + 1);

            animationId = requestAnimationFrame(loop);
        };

        animationId = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(animationId);
            leftInput.destroy();
            rightInput?.destroy();
        };
    }, [mode]);

    //rematch
    const handleRematch = () => {
        engineRef.current = new GameEngine(mode);
        gameResultSentRef.current = false;
        forceRender(v => v + 1);
    };

    const state = engineRef.current?.state;

    return (
        <div className="game-wrapper">
            {/* LEFT SCORE */}
            <div className="side-score left">
                {state?.scoreLeft ?? 0}
            </div>

            {/* GAME */}
            <div className="game-container">
                {state?.phase === "IDLE" && (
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

                {state?.phase === "COUNTDOWN" && (
                    <div className="countdown">
                        {Math.ceil(state.countdown)}
                    </div>
                )}

                {/* WINNER OVERLAY */}
                {state?.phase === "FINISHED" && (
                    <div className="winner-overlay">
                        <div className="winner-card">
                            <h2>
                                {state.winner === "left"
                                    ? "Player 1 Wins!"
                                    : mode === "VsAI"
                                        ? "AI Wins!"
                                        : "Guest Wins!"}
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
                {state?.scoreRight ?? 0}
            </div>
        </div>
    );
}
