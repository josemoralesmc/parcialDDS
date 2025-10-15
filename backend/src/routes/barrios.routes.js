const express = require('express');
const router = express.Router();
const barriosController = require('../controllers/barrios.controller');

router.post('/', barriosController.createBarrio)
  .get('/', barriosController.getAllBarrios)
  .delete('/:id', barriosController.deleteBarrio);

module.exports = router;