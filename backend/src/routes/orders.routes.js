const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orders.controller');

router.post('/', orderController.createOrder)
    .get('/', orderController.getAllOrders)
    .get('/:id', orderController.getOrderById)
    .put('/:id', orderController.updateOrder)
    .delete('/:id', orderController.deleteOrder);

module.exports = router;