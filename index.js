require('dotenv').config();

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { initDb } = require('./src/db/sequelize');
const pokemonsRoutes = require('./src/routes/pokemons-routes');
const usersRoutes = require('./src/routes/users-routes');
const auth = require('./src/auth/auth');

const app = express();
const port = process.env.PORT || 3000;
const corsOptions = {
  origin: process.env.CORS_ORIGIN || '*',
  allowedHeaders: ['Content-Type', 'Authorization'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(bodyParser.json());
initDb();

usersRoutes.userLogin(app);

app.get('/', (req, res) => {
  res.status(200).end("Bienvenue sur l'API Rest cloud.");
});

app.use('/api', auth);

pokemonsRoutes.pokemonHomePage(app);
pokemonsRoutes.findAllPokemons(app);
pokemonsRoutes.findPokemonByPk(app);
pokemonsRoutes.createPokemon(app);
pokemonsRoutes.updatePokemon(app);
pokemonsRoutes.deletePokemon(app);

app.use((req, res) => {
  const message = 'Impossible de trouver la ressource demandee !';
  res.status(404).json({ message });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
