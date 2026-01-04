import { useEffect, useRef } from "react";
import { GameEngine } from "./GameEngine";
import { InputController } from "./InputController";
import { Renderer } from "./Renderer";

export default function LocalGame() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const engine = new GameEngine();
        const input = new InputController();
        const renderer = new Renderer(canvasRef.current!);

        let animationId: number;

        const loop = () => {
        engine.applyInput("left", input.consumeInput());
        engine.tick();
        renderer.render(engine.state);
        animationId = requestAnimationFrame(loop);
        };

        loop();
        return () => cancelAnimationFrame(animationId);
    }, []);

    return <canvas ref={canvasRef} width={800} height={400} />;
}