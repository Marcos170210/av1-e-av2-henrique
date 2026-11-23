const express = require('express');
const autenticar = require('../middleware/auth');
const {
  listar,
  buscarPorId,
  criar,
  atualizar,
  remover,
} = require('../controllers/dispositivoController');

const router = express.Router();

router.use(autenticar);
router.get('/', listar);
router.get('/:id', buscarPorId);
router.post('/', criar);
router.put('/:id', atualizar);
router.delete('/:id', remover);

module.exports = router;
