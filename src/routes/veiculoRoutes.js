const express = require('express');
const router = express.Router();
const VeiculoController = require('../controllers/veiculoController');

router.get('/', VeiculoController.listar);
router.post('/', VeiculoController.cadastrar);
router.put('/:id/status', VeiculoController.alterarStatus);
router.delete('/:id', VeiculoController.deletar);

module.exports = router;
