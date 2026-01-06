import { useEffect, useRef, useState } from "react";
import "../../css/game/game.css";
import "../../css/game/gameButton.css";
import { GameEngine } from "./GameEngine";
import { InputController } from "./InputController";
import { Renderer } from "./Renderer";

export default function LocalGame() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const engineRef = useRef<GameEngine | null>(null);
    const [, forceRender] = useState(0);

    useEffect(() => {
        const engine = new GameEngine();
        engineRef.current = engine;

        const canvas = canvasRef.current!;
        canvas.width = engine.state.table.width;
        canvas.height = engine.state.table.height;

        const input = new InputController();
        const renderer = new Renderer(canvas);

        let lastTime = performance.now();
        let animationId: number;

        const loop = (time: number) => {
            const deltaTime = (time - lastTime) / 1000;
            lastTime = time;

            engine.applyInput("left", input.consumeInput());
            engine.tick(deltaTime);

            forceRender(v => v + 1);

            renderer.render(engine.state);
            animationId = requestAnimationFrame(loop);
        };

        animationId = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(animationId);
    }, []);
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
            </div>

            {/* RIGHT SCORE */}
            <div className="side-score right">
                {engineRef.current?.state.scoreRight}
            </div>
        </div>
    );
}
