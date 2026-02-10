import type { GameState, PlayerInput } from "./types";

/**
 * AI controller is responsible for computing AI paddle movement.
*
* The AI progressively loses precision as the rally continues.
* Fatigue is reset every time a point is scored.
*
* The AI only reacts when the ball is inside a limited horizontal
* zone to mimic human reaction behavior.
*/
export class AIController
{
	private reactionCooldown = 0; // cooldown before recalculating target
	private targetY: number = 0;   // vertical position the paddle tries to reach
	private fatigue = 0;           // fatigue level affecting precision
	private distanceToBall: number | null = null; // anticipation bias
	private isFirstReturn = false; // true for first return after scoring
	private lastBallVX = 0;        // tracks ball horizontal direction between frames
	private cornerMargin: number = 0;
	private	paddleCenterMin: number = 0;
	private	paddleCenterMax: number = 0;
	private	PlayerMarginSide: number = 0;
	private	AiMarginSide: number = 0;
	
	/**
	 * Computes AI paddle movement for the current frame.
	 *
	 * @param state Current game state
	 * @returns Paddle movement input
	 */
	getInput(state: GameState): PlayerInput
	{
		// Reset AI state if the point ended
		if (state.phase !== "RUNNING")
		{
			this.fatigue = 0;
			this.reactionCooldown = 0;
			this.distanceToBall = null;
			this.targetY = state.table.height / 2;
			return { up: false, down: false };
		}
		const paddle = state.rightPaddle;
		const ball = state.ball;

		// -----------------------------
		// Ball detection zone
		// -----------------------------
		if (!this.PlayerMarginSide)
		{
			this.PlayerMarginSide = state.table.width / 2 - state.table.width / 15;	// player side - 1/15
			this.AiMarginSide = state.table.width - state.table.width / 5;			// AI side - 1/5
		}
		if (!(this.PlayerMarginSide < ball.x && ball.x <= this.AiMarginSide))
		{
			// Ball far away: reset anticipation
			if (ball.vx < 0)
				this.distanceToBall = null;
			return { up: false, down: false };
		}

		// -----------------------------
		// First return detection
		// -----------------------------
		if (this.lastBallVX === 0 && state.ball.vx > 0)
		{
			// New point starts
			this.isFirstReturn = true;
			this.fatigue = 0;
			this.distanceToBall = null;
		}
		else if (this.isFirstReturn && ball.vx < 0)
		{
			// Ball going away: end first return
			this.isFirstReturn = false;
			this.distanceToBall = null;
		}
		this.lastBallVX = state.ball.vx;

		// -----------------------------
		// Fatigue update
		// -----------------------------
		this.fatigue += 0.05 / 60; // fatigue per FPS (60)
		this.fatigue = Math.min(this.fatigue, 7);
		
		// -----------------------------
		// Dynamic parameters
		// -----------------------------
		const difficulty = Math.min(state.bestRallyTime / 12, 1);
		const reactionTime = 0.12 + this.fatigue * 0.25 - difficulty * 0.05;
		const errorMargin = 6 + this.fatigue * 25 - difficulty * 4;
		const deadZone = 6 + this.fatigue * 8;
		
		// -----------------------------
		// Reaction logic
		// -----------------------------
		const paddleCenter = paddle.y + paddle.height / 2;
		this.reactionCooldown -= 1 / 60;
		if (this.reactionCooldown <= 0)
		{
			this.reactionCooldown = reactionTime;
			// First return: align perfectly with the ball
			if (this.isFirstReturn)
				this.targetY = ball.y;
			// Ball moving away: return to center
			else if (ball.vx < 0)
				this.targetY = state.table.height / 2;
			else
			{
				// Predict where the ball will intersect paddle X
				const timeToPaddle = ball.y + ball.vy * ((paddle.x - ball.x) / ball.vx);
				let predictedY = timeToPaddle;
				// Wall bounce correction
				const h = state.table.height;
				while (predictedY < 0 || predictedY > h)
					predictedY = predictedY < 0 ? -predictedY : h * 2 - predictedY;
				// Apply safety offset based on initial distance
				if (this.distanceToBall === null)
					this.distanceToBall = (timeToPaddle) - paddleCenter;
				predictedY += -Math.sign(this.distanceToBall) * Math.min(Math.abs(this.distanceToBall) * 0.5, paddle.height * 0.5);

				// Corner handling
				if (!this.cornerMargin)
				{
					this.cornerMargin = paddle.height * 0.75;
					this.paddleCenterMin = paddle.height / 4;
					this.paddleCenterMax = state.table.height - this.paddleCenterMin;
				}
				if (predictedY <= this.cornerMargin)
					this.targetY = this.paddleCenterMin;
				else if (predictedY >= state.table.height - this.cornerMargin)
					this.targetY = this.paddleCenterMax;
				else
					this.targetY = predictedY + (Math.random() * 2 - 1) * errorMargin;
			}
		}

		// -----------------------------
		// Paddle movement
		// -----------------------------
		const diff = this.targetY - paddleCenter;
		if (Math.abs(diff) < deadZone)
			return { up: false, down: false };
		return { up: diff < 0, down: diff > 0 };
	}
}