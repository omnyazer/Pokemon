const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../db/sequelize');
const { privateKey } = require('../auth/private_key');

const userLogin = (app) => {
  app.post('/api/login', (req, res) => {
    User.findOne({ where: { username: req.body.username } })
      .then((user) => {
        if (!user) {
          const message = "L'utilisateur demande n'existe pas.";
          return res.status(404).json({ message });
        }

        return bcrypt.compare(req.body.password, user.password).then((isPasswordValid) => {
          if (!isPasswordValid) {
            const message = "Le mot de passe saisi n'est pas correct.";
            return res.status(401).json({ message, data: user });
          }

          const token = jwt.sign({ userId: user.id }, privateKey, { expiresIn: '24h' });
          const message = "L'utilisateur a ete connecte avec succes.";
          return res.json({ message, data: user, token });
        });
      })
      .catch((error) => {
        const message = "L'utilisateur n'a pas pu etre connecte. Reessayez dans quelques instants.";
        return res.status(500).json({ message, data: error.message });
      });
  });
};

module.exports = { userLogin };
