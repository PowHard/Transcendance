import type { GameState } from "./types";

export class Renderer {
    ctx: CanvasRenderingContext2D;

    constructor(canvas: HTMLCanvasElement) {
        const ctx = canvas.getContext("2d");
        if (!ctx)
            throw new Error("Canvas not suppoerted");
        this.ctx = ctx;
    }

    private drawRect(rect: any) {
        this.ctx.fillRect(rect.x, rect.y, rect.width, rect.height);
    }

    private drawTable(state: GameState) {
        //Border
        this.ctx.strokeRect(0, 0, state.canvas.width, state.canvas.height);

        //Center dashed line
        this.ctx.beginPath();
        this.ctx.setLineDash([10, 10]);
        this.ctx.moveTo(state.canvas.height, 0);
        this.ctx.lineTo(state.canvas.height, state.canvas.height);
        this.ctx.stroke();
        this.ctx.setLineDash([]);
    }

    render(state: GameState) {
        this.ctx.clearRect(0, 0, state.canvas.width, state.canvas.height);

        //table
        this.drawTable(state);

        //paddles
        this.drawRect(state.leftPaddle);
        this.drawRect(state.rightPaddle);

        //ball
        this.ctx.beginPath();
        this.ctx.arc(
            state.ball.x,
            state.ball.y,
            state.ball.radius,
            0,
            Math.PI * 2
        );
        this.ctx.fill();
    }
}