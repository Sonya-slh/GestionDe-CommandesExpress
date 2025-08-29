const jwt = require("jsonwebtoken");

const authetification = (req, res, next) => {
  // Récupérer le jeton depuis l'en-tête Authorization
  const token = req.headers['authorization'];

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  // Vérifier la validité du jeton
  jwt.verify(token, process.env.accessKey, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "Token is invalid" });
    }

    // Ajouter les informations du client décodé à la requête
    req.Client = decoded;
    // Passer au middleware ou au contrôleur suivant
    next();
  });
};

module.exports = authetification;