import { GameEngine } from "./game-engine";
import { AIController } from "./ai.controller";
import type { PlayerInput, GameMode } from "./types";
import { GameService } from "../game.service";

export class PongRoom {
    engine: GameEngine;
    ai?: AIController;
    interval: NodeJS.Timeout | null = null;

    private resultSaved = false;

    inputs = {
        left: { up: false, down: false },
        right: { up: false, down: false },
    };

    private static readonly TICK_MS = 1000 / 60;
    private static readonly EMIT_EVERY_N_TICK = 2

    constructor(
        private readonly gameService: GameService,
        private readonly userId: string,
        private readonly mode: GameMode
    ) {
        this.engine = new GameEngine(mode);
        if (mode === "VsAI")
            this.ai = new AIController();
    }

    resetResultFlag() {
        this.resultSaved = false;
    }


    start(io: any, roomId: string) {
        if (this.interval)
            return;

        let last = Date.now();
        let tickCount = 0;

        this.interval = setInterval(() => {
            const now = Date.now();
            let dt = (now - last) / 1000;
            last = now;

            if (dt > 0.05) dt = 0.05;

            this.engine.applyInput("left", this.inputs.left);

            if (this.mode === "VsAI" && this.ai) {
                this.engine.applyInput("right", this.ai.getInput(this.engine.state));
            } else {
                this.engine.applyInput("right", this.inputs.right);
            }

            this.engine.tick(dt);

            tickCount++;
            if (tickCount % PongRoom.EMIT_EVERY_N_TICK === 0) {
                io.to(roomId).emit("game_state", this.engine.state);
            }

            if (this.engine.state.phase === "FINISHED" && !this.resultSaved) {
                this.resultSaved = true;
                void this.saveResult().finally (() =>this.stop());
            }
        }, PongRoom.TICK_MS);
    }

    updateInput(player: "left" | "right", input: PlayerInput) {
        this.inputs[player] = input;
    }

    stop() {
        if (this.interval) clearInterval(this.interval);
        this.interval = null;
    }

    private async saveResult() {
        await this.gameService.saveGameResult(this.userId, {
            player2Name: this.mode === "VsAI" ? "AI" : "Guest",
            player1Score: this.engine.state.scoreLeft,
            player2Score: this.engine.state.scoreRight,
        });
    }
}
// import { GameEngine } from "./game-engine";
// import { AIController } from "./ai.controller";
// import type { PlayerInput, GameMode } from "./types";
// import { GameService } from "../game.service";

// export class PongRoom {
//     engine: GameEngine;
//     ai?: AIController;
//     interval: NodeJS.Timeout | null = null;

//     private resultSaved = false;

//     inputs = {
//         left: { up: false, down: false },
//         right: { up: false, down: false },
//     };

//     constructor(
//         private readonly gameService: GameService,
//         private readonly userId: string,
//         private readonly mode: GameMode
//     ) {
//         this.engine = new GameEngine(mode);
//         if (mode === "VsAI")
//             this.ai = new AIController();
//     }

//     resetResultFlag() {
//         this.resultSaved = false;
//     }


//     start(io: any, roomId: string) {
//         if (this.interval)
//             return;

//         let last = Date.now();

//         this.interval = setInterval(async () => {
//             const now = Date.now();
//             const dt = (now - last) / 1000;
//             last = now;

//             this.engine.applyInput("left", this.inputs.left);

//             if (this.mode === "VsAI" && this.ai) {
//                 this.engine.applyInput("right", this.ai.getInput(this.engine.state));
//             } else {
//                 this.engine.applyInput("right", this.inputs.right);
//             }

//             this.engine.tick(dt);

//             io.to(roomId).emit("game_state", this.engine.state);

//             if (this.engine.state.phase === "FINISHED" && !this.resultSaved) {
//                 this.resultSaved = true;
//                 await this.saveResult();
//                 this.stop();
//             }
//         }, 1000 / 60);
//     }

//     updateInput(player: "left" | "right", input: PlayerInput) {
//         this.inputs[player] = input;
//     }

//     stop() {
//         if (this.interval) clearInterval(this.interval);
//         this.interval = null;
//     }

//     private async saveResult() {
//         await this.gameService.saveGameResult(this.userId, {
//             player2Name: this.mode === "VsAI" ? "AI" : "Guest",
//             player1Score: this.engine.state.scoreLeft,
//             player2Score: this.engine.state.scoreRight,
//         });
//     }
// }
