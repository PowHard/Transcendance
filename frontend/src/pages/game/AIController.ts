import type { GameState, PlayerInput } from "./types";

export class AIController
{
	private reactionCooldown = 0;
	private targetY: number = 0;
	private fatigue = 0;
	private initialDistanceToBall: number | null = null;


	getInput(state: GameState): PlayerInput
	{
		if (state.phase !== "RUNNING")
			return { up: false, down: false };
		const paddle = state.rightPaddle;
		const ball = state.ball;

		// -----------------------------
		// DÉCLENCHEMENT DU MOUVEMENT
		// -----------------------------
		const triggerMarginCenter = state.table.width / 15;  // 1/15 autour du centre
		const triggerMarginSide  = state.table.width / 10;  // 1/10 de son côté
		const triggerX = state.table.width / 2; // centre du terrain

		if ((ball.x < triggerX - triggerMarginCenter)
			|| (ball.x > triggerX && ball.x > state.table.width - triggerMarginSide))
		{
			this.initialDistanceToBall = null; // reset
			return { up: false, down: false };
		}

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
			if (ball.vx < 0)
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

				// Puis l’erreur humaine
				predictedY += (Math.random() * 2 - 1) * errorMargin;
				this.targetY = predictedY;
			}
		}

		// -----------------------------------
		// DÉPLACEMENT
		// -----------------------------------
		// On laisse l'IA bouger tant que la balle n'est pas couverte par le paddle
		const upperBound = paddle.y;                    // bord haut
		const lowerBound = paddle.y + paddle.height;   // bord bas
		// diff entre la position de la balle et le paddle de l'ai
		const upperDiff = this.targetY - upperBound;
		const lowerDiff = this.targetY - lowerBound;
		return { up: upperDiff < 0, down: lowerDiff > 0 };
	}
}
