import { useEffect, useRef, useState } from "react";
import "../../css/game/game.css";
import "../../css/game/gameButton.css";
import { Renderer } from "./Renderer";
import type { GameMode, GameState } from "./types";
import { gameSocket } from "./socket";

type Props = { mode: GameMode };

//React component responsible for running and displaying a local Pong game
export default function LocalGame({ mode }: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const rendererRef = useRef<Renderer | null>(null);
    const [state, setState] = useState<GameState | null>(null);

    //Game set up and loop
    useEffect(() => {
        const canvas = canvasRef.current!;
        canvas.width = 800;
        canvas.height = 400;
        rendererRef.current = new Renderer(canvas);

        //connetc to join
        gameSocket.emit("join_game", { mode });

        //receive satate from backend
        gameSocket.on("game_state", (serverState: GameState) => {
            setState(serverState);
            rendererRef.current?.render(serverState);
        });

        return () => {
            gameSocket.off("game_state");
        };
    }, [mode]);

    //new minimal html
    return (
        <div className="game-wrapper">
            <div className="side-score left">{state?.scoreLeft ?? 0}</div>

            <div className="game-container">
                <canvas ref={canvasRef} />
            </div>

            <div className="side-score right">{state?.scoreRight ?? 0}</div>
        </div>
    );
}
    //old html
    // return (
    //     <div className="game-wrapper">
    //         {/* LEFT SCORE */}
    //         <div className="side-score left">
    //             {state?.scoreLeft ?? 0}
    //         </div>

    //         {/* GAME */}
    //         <div className="game-container">
    //             {state?.phase === "IDLE" && (
    //                 <button
    //                     className="game-btn start-btn"
    //                     onClick={() => {
    //                         engineRef.current?.startGame();
    //                         forceRender(v => v + 1);
    //                     }}
    //                 >
    //                     Start
    //                 </button>
    //             )}

    //             <canvas ref={canvasRef} />

    //             {state?.phase === "COUNTDOWN" && (
    //                 <div className="countdown">
    //                     {Math.ceil(state.countdown)}
    //                 </div>
    //             )}

    //             {/* WINNER OVERLAY */}
    //             {state?.phase === "FINISHED" && (
    //                 <div className="winner-overlay">
    //                     <div className="winner-card">
    //                         <h2>
    //                             {state.winner === "left"
    //                                 ? "Player 1 Wins!"
    //                                 : mode === "VsAI"
    //                                     ? "AI Wins!"
    //                                     : "Guest Wins!"}
    //                         </h2>

    //                         <p className="final-score">
    //                             Final Score: {state.scoreLeft} – {state.scoreRight}
    //                         </p>

    //                         <button
    //                             className="game-btn rematch-btn"
    //                             onClick={handleRematch}
    //                         >
    //                             REMATCH
    //                         </button>
    //                     </div>
    //                 </div>
    //             )}
    //         </div>

    //         {/* RIGHT SCORE */}
    //         <div className="side-score right">
    //             {state?.scoreRight ?? 0}
    //         </div>
    //     </div>
    // );
// }
