import type { GameState, PlayerInput } from "./types";

export class AIController
{
	private reactionCooldown = 0;
	private targetY: number = 0;
	private fatigue = 0;
	private initialDistanceToBall: number | null = null;
	private isFirstReturn = false;
	private lastBallVX = 0;

	getInput(state: GameState): PlayerInput
	{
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
		// DÉCLENCHEMENT DU MOUVEMENT
		// -----------------------------
		const triggerMarginCenter = state.table.width / 15;  // 1/15 autour du centre
		const triggerMarginSide  = state.table.width / 5;  // 5 de son côté
		const triggerX = state.table.width / 2; // centre du terrain

		if ((ball.x < triggerX - triggerMarginCenter)
			|| (ball.x > triggerX && ball.x > state.table.width - triggerMarginSide))
		{
			if (ball.vx < 0)
				this.initialDistanceToBall = null; // reset
			return { up: false, down: false };
		}

		// Détection du début d’un point : la balle part vers l’IA
		if (this.lastBallVX === 0 && state.ball.vx > 0)
		{
			this.isFirstReturn = true;
			this.fatigue = 0;
			this.initialDistanceToBall = null;
		}
		else if (this.isFirstReturn && ball.vx < 0)
		{
			this.isFirstReturn = false;
			this.initialDistanceToBall = null;
		}

		this.lastBallVX = state.ball.vx;

		// -----------------------------
		// FATIGUE (increase with time)
		// -----------------------------
		const FATIGUE_RATE = 0.05; // fatigue per seconds
		this.fatigue += FATIGUE_RATE / 60; // approx 60 FPS
		this.fatigue = Math.min(this.fatigue, 7); // clamp max à 1

		// -----------------------------------
		// DIFFICULTÉ basée sur le meilleur rally
		// -----------------------------------
		const difficulty = Math.min(state.bestRallyTime / 12, 1);

		// -----------------------------------
		// PARAMÈTRES DYNAMIQUES
		// -----------------------------------
		const reactionTime = 0.12 + this.fatigue * 0.25 - difficulty * 0.05;
		const errorMargin = 6 + this.fatigue * 25 - difficulty * 4;
		const deadZone = 6 + this.fatigue * 8;
		// -----------------------------------
		// RÉACTION TEMPORELLE
		// -----------------------------------
		this.reactionCooldown -= 1 / 60;
		if (this.reactionCooldown <= 0)
		{
			this.reactionCooldown = reactionTime;
			// Si la balle s'éloigne → retour au centre
			if (this.isFirstReturn)
				this.targetY = ball.y;
			else if (ball.vx < 0)
				this.targetY = state.table.height / 2;
			else
			{
				const timeToPaddle = (paddle.x - ball.x) / ball.vx;
				if (this.initialDistanceToBall === null)
				{
					const paddleCenter = paddle.y + paddle.height / 2;
					this.initialDistanceToBall = (ball.y + ball.vy * timeToPaddle) - paddleCenter;
				}
				let predictedY = ball.y + ball.vy * timeToPaddle;
				// rebonds murs
				const h = state.table.height;
				while (predictedY < 0 || predictedY > h)
					predictedY = predictedY < 0 ? -predictedY : h * 2 - predictedY;
				// erreur humaine
				const distanceToBall = this.initialDistanceToBall!;

				// Facteur de sécurité : plus la balle est éloignée, plus l'IA se décale vers l'extrémité opposée
				// On peut limiter ce décalage à 1/2 de la raquette pour ne pas sortir complètement
				const safetyFactor = 0.5; // 50% de la hauteur du paddle max
				const safetyOffset = -Math.sign(distanceToBall) * Math.min(Math.abs(distanceToBall) * 0.5, paddle.height * safetyFactor);

				// On applique le décalage sur le targetY
				predictedY += safetyOffset;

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

		// -----------------------------------
		// DÉPLACEMENT
		// -----------------------------------
		// On laisse l'IA bouger tant que la balle n'est pas couverte par le paddle
		const paddleCenter = paddle.y + paddle.height / 2;
		const diff = this.targetY - paddleCenter;
		if (Math.abs(diff) < deadZone)
			return { up: false, down: false };
		return { up: diff < 0, down: diff > 0 };
	}
}
