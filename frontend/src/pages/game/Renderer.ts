import type { GameState } from "./toBack/types";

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
        const { width, height } = state.table;
        //Border
        this.ctx.strokeRect(0, 0, width, height);

        //Center dashed line
        this.ctx.beginPath();
        this.ctx.setLineDash([10, 10]);
        this.ctx.moveTo(width / 2, 0);
        this.ctx.lineTo(width / 2, height);
        this.ctx.stroke();
        this.ctx.setLineDash([]);
    }

    private drawBall(state: GameState) {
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

    render(state: GameState) {
        const { width, height } = state.table;

        this.ctx.clearRect(0, 0, width, height);

        //table
        this.drawTable(state);

        //paddles
        this.drawRect(state.leftPaddle);
        this.drawRect(state.rightPaddle);

        //ball
        this.drawBall(state);
    }
}