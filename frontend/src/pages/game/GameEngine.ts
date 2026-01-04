import type { GameState, PlayerInput } from "./types";

export class GameEngine {
    state: GameState;

    constructor() {
        this.state = {
            leftPaddle: {
                x: 20,
                y: 150,
                width: 10,
                height: 100
            },
            rightPaddle: {
                x: 770,
                y: 150,
                width: 10,
                height: 100
            },
            ball: {
                x: 400,
                y: 200,
                vx: 4,
                vy: 3,
                radius: 6,
                speed: 6
            },
            canvas: {
                width: 800,
                height: 400
            },
            scoreLeft: 0,
            scoreRight: 0
        };
    }

    applyInput(player: "left" | "right", input: PlayerInput) {
        const paddle = player === "left" ? this.state.leftPaddle : this.state.rightPaddle;
        const speed = this.state.ball.speed;

        if (input.up) {
            paddle.y -= speed;
        } else if (input.down) {
            paddle.y += speed;
        }

        //check if the paddle doensnt go above the canvas
        const maxY = this.state.canvas.height - paddle.height;
        if (paddle.y < 0) {
            paddle.y = 0;
        } else if (paddle.y > maxY) {
            paddle.y = maxY;
        }
    }

    private checkPaddleCollision(paddle: any) {
        const ball = this.state.ball;

        if (ball.x - ball.radius < paddle.x + paddle.width &&
            ball.x + ball.radius > paddle.x &&
            ball.y > paddle.y &&
            ball.y < paddle.y + paddle.height
        ) {
            ball.vx *= -1;
        }
    }

    private resetBall() {
        this.state.ball.x = this.state.canvas.width / 2;
        this.state.ball.y = this.state.canvas.height / 2;
        this.state.ball.vx *= -1;
    }

    tick() {
        const ball = this.state.ball;

        ball.x += ball.vx;
        ball.y += ball.vy;

        //check wall collision (top and bottom)
        if (ball.y <= 0 || ball.y >= this.state.canvas.height) {
            ball.vy *= -1;
        }

        //check paddle collision
        this.checkPaddleCollision(this.state.leftPaddle);
        this.checkPaddleCollision(this.state.rightPaddle);

        //update the score
        if (ball.x < 0) {
            this.state.scoreRight++;
            this.resetBall();
        }
        if (ball.x > this.state.canvas.width) {
            this.state.scoreLeft++;
            this.resetBall();
        }
    }
}