const { Producto } = require('../models');

const getAllProducts = async () => {
    return await Producto.findAll({ where: { estado: 'activo' } });
};

const getProductById = async (id) => {
    return await Producto.findByPk(id);
};

const createProduct = async (productData) => {
    console.log(productData);
    
    return await Producto.create(productData);
};

const updateProduct = async (id, productData) => {
    const [updated] = await Producto.update(productData, {
        where: { id: id }
    });
    if (updated) {
        return await Producto.findByPk(id);
    }
    return null;
};

const deleteProduct = async (id) => {
    return await Producto.update({ estado: 'inactivo' }, { where: { id: id } });
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};