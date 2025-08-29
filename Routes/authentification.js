const { LoginClient, verifyed, forgetPass, resetPass, profil } = require("../Controllers/Authentification");
const authentification = require("../Middleware/authentification");
const route = require("express").Router();

route.post('/login', LoginClient);
route.get('/verify/:codeVerification', verifyed);
route.post('/forgetpass', forgetPass);
route.post('/resetpass/:token', resetPass);

// Ajoutez le middleware 'authentification' ici
route.get('/profil', authentification, profil);

module.exports = route;