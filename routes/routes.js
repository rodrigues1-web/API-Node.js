const { Router } = require('express');
const { listarAlunos } = require('../controller/alunoController.js');

const router = Router();

router.get('/listar', listarAlunos);

module.exports = router;
