const express = require('express');
const { cadastrar, entrar, verificar } = require('../controllers/authController');
const autenticar = require('../middleware/auth');

const router = express.Router();

router.post('/register', cadastrar);
router.post('/login', entrar);
router.get('/me', autenticar, verificar);

module.exports = router;
