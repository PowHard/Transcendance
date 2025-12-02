import Fastify from 'fastify';

const fastify = Fastify({ logger: true });
const PORT = process.env.PORT || 3001;

// "DB" en mémoire juste pour tester (tu pourras la remplacer par SQLite plus tard)
let players = [];
let nextId = 1;

// POST /players  -> crée un joueur (simple, presque aucun contrôle)
fastify.post('/players', async (request, reply) => {
  const { alias } = request.body || {};

  if (!alias) {
    return reply.code(400).send({ error: 'Missing alias' });
  }

  // Pour l’instant on ne gère pas les doublons sérieusement
  const newPlayer = { id: nextId++, alias };
  players.push(newPlayer);

  return reply.code(201).send(newPlayer);
});

// GET /players -> retourne la liste des joueurs
fastify.get('/players', async (request, reply) => {
  return reply.code(200).send(players);
});

const start = async () => {
  try {
    await fastify.listen({ port: PORT, host: '0.0.0.0' });
    fastify.log.info(`user-service listening on ${PORT}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
