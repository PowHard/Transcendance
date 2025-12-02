import Fastify from 'fastify';

const fastify = Fastify({ logger: true });
const PORT = process.env.PORT || 3002;

// "DB" en mémoire pour les games
let games = [];
let nextId = 1;

// POST /games -> crée une game "fake"
fastify.post('/games', async (request, reply) => {
  const { player1Id, player2Id, config } = request.body || {};

  if (!player1Id || !player2Id) {
    return reply.code(400).send({ error: 'Missing players' });
  }

  // Pas de vérif que les players existent vraiment (user-service),
  // tu pourras l’ajouter plus tard en appelant user-service.
  const gameId = `game_${nextId++}`;

  const newGame = {
    id: gameId,
    player1Id,
    player2Id,
    status: 'waiting', // on ne code pas le moteur de jeu pour l’instant
    score: { player1: 0, player2: 0 },
    config: {
      maxScore: config?.maxScore || 10
    },
    createdAt: new Date().toISOString()
  };

  games.push(newGame);
  return reply.code(201).send(newGame);
});

// GET /games/:gameId -> retourne la game stockée en mémoire
fastify.get('/games/:gameId', async (request, reply) => {
  const { gameId } = request.params;
  const game = games.find((g) => g.id === gameId);

  if (!game) {
    return reply.code(404).send({ error: 'Game not found' });
  }

  return reply.code(200).send(game);
});

const start = async () => {
  try {
    await fastify.listen({ port: PORT, host: '0.0.0.0' });
    fastify.log.info(`game-service listening on ${PORT}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
