const { Pokemon } = require('../db/sequelize');
const { success } = require('../../helper');

const formatValidationError = (error) => {
  if (error && (error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError')) {
    return error.errors.map((e) => e.message);
  }
  return null;
};

const pokemonHomePage = (app) => {
  app.get('/api', (req, res) => {
    const message = 'Bienvenue sur la route pokemon.';
    res.json(success(message, null));
  });
};

const findAllPokemons = (app) => {
  app.get('/api/pokemons', (req, res) => {
    Pokemon.findAll()
      .then((pokemons) => {
        const message = 'La liste des pokemons a bien ete recuperee.';
        res.json(success(message, pokemons));
      })
      .catch((error) => {
        const message = "La liste des pokemons n'a pas pu etre recuperee.";
        res.status(500).json(success(message, formatValidationError(error)));
      });
  });
};

const findPokemonByPk = (app) => {
  app.get('/api/pokemons/:id', (req, res) => {
    Pokemon.findByPk(req.params.id)
      .then((pokemon) => {
        if (pokemon === null) {
          const message = "Aucun pokemon n'a ete trouve.";
          return res.status(404).json(success(message, null));
        }
        const message = 'Un pokemon a bien ete trouve.';
        return res.json(success(message, pokemon));
      })
      .catch((error) => {
        const message = "Le pokemon n'a pas pu etre recupere.";
        res.status(500).json(success(message, formatValidationError(error)));
      });
  });
};

const createPokemon = (app) => {
  app.post('/api/pokemons', (req, res) => {
    Pokemon.create(req.body)
      .then((pokemon) => {
        const message = `Le pokemon ${req.body.name} a bien ete cree.`;
        res.status(201).json(success(message, pokemon));
      })
      .catch((error) => {
        const message = "Le pokemon n'a pas pu etre cree.";
        res.status(500).json(success(message, formatValidationError(error)));
      });
  });
};

const updatePokemon = (app) => {
  app.put('/api/pokemons/:id', (req, res) => {
    const id = req.params.id;
    Pokemon.update(req.body, {
      where: { id: id },
      validate: true,
    })
      .then(() => {
        return Pokemon.findByPk(id).then((pokemon) => {
          if (pokemon === null) {
            const message = "Aucun pokemon n'a ete trouve.";
            return res.status(404).json(success(message, null));
          }
          const message = `Le pokemon ${pokemon.name} a bien ete modifie.`;
          return res.json(success(message, pokemon));
        });
      })
      .catch((error) => {
        const message = "Le pokemon n'a pas pu etre modifie.";
        res.status(500).json(success(message, formatValidationError(error)));
      });
  });
};

const deletePokemon = (app) => {
  app.delete('/api/pokemons/:id', (req, res) => {
    Pokemon.findByPk(req.params.id)
      .then((pokemon) => {
        if (pokemon === null) {
          const message = "Aucun pokemon n'a ete trouve.";
          return res.status(404).json(success(message, null));
        }

        const pokemonDeleted = pokemon;
        return Pokemon.destroy({
          where: { id: pokemon.id },
        }).then(() => {
          const message = `Le pokemon avec l'identifiant n${pokemonDeleted.id} a bien ete supprime.`;
          return res.json(success(message, pokemonDeleted));
        });
      })
      .catch((error) => {
        const message = "Le pokemon n'a pas pu etre supprime.";
        res.status(500).json(success(message, formatValidationError(error)));
      });
  });
};

module.exports = {
  pokemonHomePage,
  findAllPokemons,
  findPokemonByPk,
  createPokemon,
  updatePokemon,
  deletePokemon,
};
