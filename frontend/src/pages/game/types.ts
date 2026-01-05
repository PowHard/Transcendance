export type PlayerInput = {
    up: boolean;
    down: boolean;
};

export type Paddle = {
    x: number;
    y: number; //top of the paddle
    width: number;
    height: number;
};

export type Ball = {
    x: number; //center
    y: number; //center
    vx: number; //vector, direction
    vy: number;
    radius: number;
    speed: number;
};

export type Canvas = {
    width: number;
    height: number;
};

export type GamePahse =
    | "IDLE"
    | "COUNTDOWN"
    | "RUNNING";

export type GameState = {
    leftPaddle: Paddle;
    rightPaddle: Paddle;
    ball: Ball;
    canvas: Canvas;
    scoreLeft: number;
    scoreRight: number;
    phase: GamePahse;
    countdown: number;
};