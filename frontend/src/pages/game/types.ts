export type PlayerInput = {
    up: boolean;
    down: boolean;
};

export type Paddle = {
    x: number; //left edge of the paddle
    y: number; //top edge of the paddle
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

export type Table = {
    width: number;
    height: number;
};

export type GamePahse =
    | "IDLE" //the game is not played yet -> when the start button is shown
    | "COUNTDOWN"
    | "RUNNING"
    | "FINISHED";

export type GameMode =
    | "VsAI"
    | "VsGuest";

export type GameState = {
    leftPaddle: Paddle;
    rightPaddle: Paddle;
    ball: Ball;
    table: Table;
    scoreLeft: number;
    scoreRight: number;
    phase: GamePahse;
    countdown: number;
    winner?: "left" | "right";
    mode: GameMode;
    rallyTime: number;       //time since last point
    bestRallyTime: number;   //best exchange of the game
};
