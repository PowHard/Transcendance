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
	private initialDistanceToBall: number | null = null; // anticipation bias
	private isFirstReturn = false; // true for first return after scoring
	private lastBallVX = 0;        // tracks ball horizontal direction between frames
	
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
			this.initialDistanceToBall = null;
			this.targetY = state.table.height / 2;
			return { up: false, down: false };
		}
		const paddle = state.rightPaddle;
		const ball = state.ball;

		// -----------------------------
		// Ball detection zone
		// -----------------------------
		const triggerMarginCenter = state.table.width / 15;  // 1/15 autour du centre
		const triggerMarginSide  = state.table.width / 5;  // 5 de son côté
		const triggerX = state.table.width / 2; // centre du terrain

		if ((ball.x < triggerX - triggerMarginCenter)
			|| (ball.x > triggerX && ball.x > state.table.width - triggerMarginSide))
		{
			// Ball far away: reset anticipation
			if (ball.vx < 0)
				this.initialDistanceToBall = null;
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
			this.initialDistanceToBall = null;
		}
		else if (this.isFirstReturn && ball.vx < 0)
		{
			// Ball going away: end first return
			this.isFirstReturn = false;
			this.initialDistanceToBall = null;
		}
		this.lastBallVX = state.ball.vx;

		// -----------------------------
		// Fatigue update
		// -----------------------------
		const FATIGUE_RATE = 0.05;
		this.fatigue += FATIGUE_RATE / 60; // fatigue per FPS (60)
		this.fatigue = Math.min(this.fatigue, 7);

		// -----------------------------
		// Difficulty adjustment
		// -----------------------------
		const difficulty = Math.min(state.bestRallyTime / 12, 1);

		// -----------------------------
		// Dynamic parameters
		// -----------------------------
		const reactionTime = 0.12 + this.fatigue * 0.25 - difficulty * 0.05;
		const errorMargin = 6 + this.fatigue * 25 - difficulty * 4;
		const deadZone = 6 + this.fatigue * 8;
		
		// -----------------------------
		// Reaction logic
		// -----------------------------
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
				const timeToPaddle = (paddle.x - ball.x) / ball.vx;
				if (this.initialDistanceToBall === null)
				{
					const paddleCenter = paddle.y + paddle.height / 2;
					this.initialDistanceToBall = (ball.y + ball.vy * timeToPaddle) - paddleCenter;
				}
				let predictedY = ball.y + ball.vy * timeToPaddle;
				// Wall bounce correction
				const h = state.table.height;
				while (predictedY < 0 || predictedY > h)
					predictedY = predictedY < 0 ? -predictedY : h * 2 - predictedY;
				// Apply safety offset based on initial distance
				const distanceToBall = this.initialDistanceToBall!;
				predictedY += -Math.sign(distanceToBall) * Math.min(Math.abs(distanceToBall) * 0.5, paddle.height * 0.5);

				// Corner handling
				const cornerMargin = paddle.height * 0.75;
				const paddleCenterMin = paddle.height / 2;
				const paddleCenterMax = state.table.height - paddle.height / 2;
				if (predictedY <= cornerMargin)
					this.targetY = paddleCenterMin;
				else if (predictedY >= state.table.height - cornerMargin)
					this.targetY = paddleCenterMax;
				else
					this.targetY = predictedY + (Math.random() * 2 - 1) * errorMargin;
			}
		}

		// -----------------------------
		// Paddle movement
		// -----------------------------
		const paddleCenter = paddle.y + paddle.height / 2;
		const diff = this.targetY - paddleCenter;
		if (Math.abs(diff) < deadZone)
			return { up: false, down: false };
		return { up: diff < 0, down: diff > 0 };
	}
}
