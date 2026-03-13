const jwt = require('jsonwebtoken');
const { privateKey } = require('./private_key');

module.exports = (req, res, next) => {
  const authorizationHeader = req.headers.authorization;

  if (!authorizationHeader) {
    const message = "Vous n'avez pas fourni de jeton d'authentification.";
    return res.status(401).json({ message });
  }

  const token = authorizationHeader.split(' ')[1];

  if (!token) {
    const message = "Le format du jeton est invalide. Utilisez: Bearer <token>.";
    return res.status(401).json({ message });
  }

  jwt.verify(token, privateKey, (error, decodedToken) => {

    if (error || !decodedToken) {
      const message = "L'utilisateur n'est pas autorisé à accéder à cette ressource.";
      return res.status(401).json({
        message,
        error: error ? error.message : "Token invalide",
      });
    }

    const userId = decodedToken.userId;

    const bodyUserId = req.body && req.body.userId;
    if (bodyUserId && Number(bodyUserId) !== Number(userId)) {
      const message = "L'identifiant de l'utilisateur est invalide.";
      return res.status(401).json({ message });
    }

    req.auth = { userId };

    next();
  });
};
