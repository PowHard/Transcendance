import { useEffect, useRef, useState } from "react";
import "../../css/game/game.css";
import "../../css/game/gameButton.css";
import { InputController } from "./InputController";
import { Renderer } from "./Renderer";
import { socket } from "./socket";
import type { GameState } from "./types";

type GameMode = "VsAI" | "VsGuest";

type Props = {
    mode: GameMode;
    onBackToMenu: () => void;
};

export default function LocalGame({ mode, onBackToMenu }: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const rendererRef = useRef<Renderer | null>(null);

    // we keep state ONLY for rendering/UI
    const stateRef = useRef<GameState | null>(null);

    const [, forceRender] = useState(0);

    // setup socket + renderer
    useEffect(() => {
        const canvas = canvasRef.current!;
        const renderer = new Renderer(canvas);
        rendererRef.current = renderer;

        const leftInput = new InputController({ up: "w", down: "s" });
        const rightInput =
            mode === "VsGuest"
                ? new InputController({ up: "ArrowUp", down: "ArrowDown" })
                : null;

        // join game room
        socket.emit("join_game", mode);

        // receive authoritative game state
        socket.on("game_state", (state: GameState) => {
            stateRef.current = state;

            // resize canvas once
            canvas.width = state.table.width;
            canvas.height = state.table.height;

            renderer.render(state);
            forceRender(v => v + 1);
        });

        // send inputs at animation frame rate
        let animationId: number;
        const inputLoop = () => {
            socket.emit("player_input", {
                player: "left",
                input: leftInput.consumeInput(),
            });

            if (mode === "VsGuest" && rightInput) {
                socket.emit("player_input", {
                    player: "right",
                    input: rightInput.consumeInput(),
                });
            }

            animationId = requestAnimationFrame(inputLoop);
        };

        animationId = requestAnimationFrame(inputLoop);

        return () => {
            cancelAnimationFrame(animationId);
            socket.emit("leave_game");
            socket.off("game_state");
            leftInput.destroy();
            rightInput?.destroy();
        };
    }, [mode]);

    const state = stateRef.current;

    // rematch = tell server to reset
    const handleRematch = () => {
        socket.emit("reset_game");
        socket.emit("start_game");
    };
return (
    <div className="game-wrapper">
        {/* LEFT SCORE */}
        <div className="side-score left">
            {state?.scoreLeft ?? 0}
        </div>

        {/* GAME */}
        <div className="game-container">
            {state?.phase === "IDLE" && (
                <div className="start-btn-wrapper">
                    <button
                        className="game-btn"
                        onClick={() => socket.emit("start_game")}
                    >
                        Start
                    </button>
                </div>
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

                        <div className="winner-actions">
                            <button
                                className="game-btn"
                                onClick={handleRematch}
                            >
                                REMATCH
                            </button>

                            {/* <button
                                className="game-btn "
                                onClick={onBackToMenu}
                            >
                                BACK TO MENU
                            </button> */}
                        </div>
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
