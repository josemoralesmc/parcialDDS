const productService = require('../services/products.service');

const getAllProducts = async (req, res) => {
    try {
        const products = await productService.getAllProducts();
        res.status(200).json({ error: false, data: products });
    } catch (error) {
        res.status(500).json({ error: true, message: error.message });
    }
};

const getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await productService.getProductById(id);
        if (!product) {
            return res.status(404).json({ error: true, message: 'Producto no encontrado' });
        }
        res.status(200).json({ error: false, data: product });
    } catch (error) {
        res.status(500).json({ error: true, message: error.message });
    }
};

const createProduct = async (req, res) => {
    try {
        const { nombre, precio, stock, estado} = req.body;
        if (!nombre || precio == null || stock == null) {
            return res.status(400).json({ error: true, message: 'Nombre, precio y stock son obligatorios' });
        }
        const newProduct = await productService.createProduct({ nombre, precio, stock, estado });
        res.status(201).json({ error: false, data: newProduct, message: 'Producto creado' });
    } catch (error) {
        console.log(error);
        
        res.status(500).json({ error: true, message: error.message });
    }
};

const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedProduct = await productService.updateProduct(id, req.body);
        if (!updatedProduct) {
            return res.status(404).json({ error: true, message: 'Producto no encontrado' });
        }
        res.status(200).json({ error: false, data: updatedProduct, message: 'Producto actualizado' });
    } catch (error) {
        res.status(500).json({ error: true, message: error.message });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const result = await productService.deleteProduct(req.params.id);
        if (result === 0) {
            return res.status(404).json({ error: true, message: 'Producto no encontrado' });
        }
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: true, message: error.message });
    }
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};