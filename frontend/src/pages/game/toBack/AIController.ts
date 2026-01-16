import type { GameState, PlayerInput } from "../types";

export class AIController {
    getInput(state: GameState): PlayerInput {
        const paddle = state.rightPaddle;
        const ball = state.ball;
        const center = paddle.y + paddle.height / 2;

        if (ball.y < center) {
            return { up: true, down: false };
        }
        if (ball.y > center) {
            return { up: false, down: true };
        }
        return { up: false, down: false };
    }
}

//AI must be challenging
//make it like human -> needs to make mistakes
//we dont have game customization options, so dont think about it for now
