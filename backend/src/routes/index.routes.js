const express = require('express');
const router = express.Router();

const clientsRoutes = require('./clients.routes');
const productsRoutes = require('./products.routes');
const ordersRoutes = require('./orders.routes');

router.use('/clientes', clientsRoutes);
router.use('/productos', productsRoutes);
router.use('/pedidos', ordersRoutes);

module.exports = router;