import type { GameState, PlayerInput, GameMode } from "./types";

const WIN_SCORE = 5;

export class GameEngine {
    state: GameState;

    constructor(mode: GameMode) {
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
            table: {
                width: 800,
                height: 400
            },
            scoreLeft: 0,
            scoreRight: 0,
            phase: "IDLE",
            countdown: 3,
            rallyTime: 0,
			bestRallyTime: 0,
            mode
        };
    }

    private startCountdonw() {
        this.state.phase = "COUNTDOWN";
        this.state.countdown = 3;
    }

    startGame() {
        if (this.state.phase !== "IDLE")
            return;
        this.startCountdonw();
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
        const maxY = this.state.table.height - paddle.height;
        if (paddle.y < 0) {
            paddle.y = 0;
        } else if (paddle.y > maxY) {
            paddle.y = maxY;
        }
    }

    private checkPaddleCollision(paddle: any) {
        const ball = this.state.ball;

        const hit = ball.x - ball.radius < paddle.x + paddle.width &&
                    ball.x + ball.radius > paddle.x &&
                    ball.y > paddle.y &&
                    ball.y < paddle.y + paddle.height;

        if (!hit)
            return;

        ball.vx *= -1;

        if (ball.vx > 0) {
            ball.x = paddle.x + paddle.width + ball.radius;
        }
        else {
            ball.x = paddle.x - ball.radius;
        }

        if ((ball.vx < 0 && paddle === this.state.rightPaddle) ||
            (ball.vx > 0 && paddle === this.state.leftPaddle))
            return;

        return;
    }

    private resetBall() {
        this.state.ball.x = this.state.table.width / 2;
        this.state.ball.y = this.state.table.height / 2;
        this.state.ball.vx *= -1;
    }

    private finishGame(winner: "left" | "right") {
        this.state.phase = "FINISHED";
        this.state.winner = winner;
    }

    tick(deltaTime: number) {
        if (this.state.phase == "FINISHED")
            return;

        if (this.state.phase === "COUNTDOWN") {
            this.state.countdown -= deltaTime;
            if (this.state.countdown <= 0) {
                this.state.phase = "RUNNING";
                this.resetBall();
            }
            return;
        }

        if (this.state.phase !== "RUNNING")
            return;

        const ball = this.state.ball;

        ball.x += ball.vx;
        ball.y += ball.vy;

        //check wall collision (top and bottom)
        // if (ball.y - ball.radius <= 0 ||
        //     ball.y + ball.radius >= this.state.table.height
        // ) {
        //     ball.vy *= -1;
        // }
        if (ball.y - ball.radius <= 0) {
            ball.y = ball.radius;
            ball.vy *= -1;
        } else if (ball.y + ball.radius >= this.state.table.height) {
            ball.y = this.state.table.height - ball.radius;
            ball.vy *= -1;
        }

        //check paddle collision
        this.checkPaddleCollision(this.state.leftPaddle);
        this.checkPaddleCollision(this.state.rightPaddle);

        //check the collision, and update the score, and finish the game if needed
        if (ball.x + ball.radius < 0) {
            this.state.scoreRight++;
            if (this.state.scoreRight >= WIN_SCORE) {
                this.finishGame("right");
                return;
            }
            this.resetBall();
            this.startCountdonw();
            return;
        }
        if (ball.x - ball.radius > this.state.table.width) {
            this.state.scoreLeft++;
            if (this.state.scoreLeft >= WIN_SCORE) {
                this.finishGame("left");
                return;
            }
            this.resetBall();
            this.startCountdonw();
            return;
        }
    }
}