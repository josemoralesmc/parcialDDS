const express = require('express');
const router = express.Router();
const clientController = require('../controllers/clients.controller');

router.post('/', clientController.createClient)
    .get('/', clientController.getAllClients)
    .get('/:id', clientController.getClientById)
    .put('/:id', clientController.updateClient)
    .delete('/:id', clientController.deleteClient)

module.exports = router;