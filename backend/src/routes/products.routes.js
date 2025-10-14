const express = require('express');
const router = express.Router();
const productController = require('../controllers/products.controller');

router.get('/', productController.getAllProducts)
    .get('/:id', productController.getProductById)
    .post('/', productController.createProduct)
    .put('/:id', productController.updateProduct)
    .delete('/:id', productController.deleteProduct);

module.exports = router;