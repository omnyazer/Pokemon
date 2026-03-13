const { Sequelize } = require('sequelize');
const bcrypt = require('bcryptjs');
const { pokemons } = require('./mock-pokemon');
const pokemonModel = require('../models/pokemon');
const userModel = require('../models/user');

const isProduction = process.env.NODE_ENV === 'production';
const dbName = process.env.DB_NAME || 'pokedex';
const dbUser = process.env.DB_USER || 'root';
const dbPassword = process.env.DB_PASSWORD || 'root';
const dbHost = process.env.DB_HOST || '127.0.0.1';
const dbPort = Number(process.env.DB_PORT || 8889);
const dbTimezone = process.env.DB_TIMEZONE || 'Etc/GMT-2';
const allowPublicKeyRetrieval = process.env.DB_ALLOW_PUBLIC_KEY_RETRIEVAL !== 'false';

const forceSync = process.env.DB_FORCE_SYNC
  ? process.env.DB_FORCE_SYNC === 'true'
  : !isProduction;

const seedData = process.env.DB_SEED_DATA
  ? process.env.DB_SEED_DATA === 'true'
  : !isProduction;

const defaultUserName = process.env.SEED_USER_NAME || 'pikachu';
const defaultUserPassword = process.env.SEED_USER_PASSWORD || 'pikachu';

const sequelize = new Sequelize(dbName, dbUser, dbPassword, {
  host: dbHost,
  port: dbPort,
  dialect: 'mariadb',
  dialectOptions: {
    timezone: dbTimezone,
    allowPublicKeyRetrieval,
  },
  logging: false,
});

const Pokemon = pokemonModel(sequelize);
const User = userModel(sequelize);

const initDb = async () => {
  try {
    await sequelize.sync({ force: forceSync });
    console.log('La synchronisation de notre modele dans la base de donnees est reussie.');

    if (!seedData) {
      return;
    }

    const pokemonCount = await Pokemon.count();
    if (pokemonCount === 0) {
      await Promise.all(
        pokemons.map((pokemon) =>
          Pokemon.create({
            name: pokemon.name,
            hp: pokemon.hp,
            cp: pokemon.cp,
            picture: pokemon.picture,
            types: pokemon.types,
          })
        )
      );
    }

    const user = await User.findOne({ where: { username: defaultUserName } });
    if (!user) {
      const hash = await bcrypt.hash(defaultUserPassword, 10);
      await User.create({
        username: defaultUserName,
        password: hash,
      });
    }

    console.log('Les donnees initiales Pokemon ont bien ete injectees dans la base de donnees.');
  } catch (error) {
    console.error('Echec de la synchronisation de notre modele', error);
  }
};

module.exports = { initDb, Pokemon, User, sequelize };
