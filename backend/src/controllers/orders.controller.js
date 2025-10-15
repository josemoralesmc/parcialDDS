const orderService = require('../services/orders.service');

const createOrder = async (req, res) => {
    try {
        const { clienteId, items } = req.body;
        console.log(clienteId, items);
        
        if (!clienteId || !items || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ error: true, message: 'Datos del pedido inválidos.' });
        }
        const newOrder = await orderService.createOrder({ clienteId, items });
        res.status(201).json({ error: false, data: newOrder, message: 'Pedido creado con éxito.' });
    } catch (error) {
        res.status(500).json({ error: true, message: error.message });
    }
};

const getAllOrders = async (req, res) => {
    try {
        const {cliente, desde, hasta} = req.query;
        if ( !desde || !hasta) {
            return res.status(400).json({ error: true, message: 'Las fechas de busqueda son obligatorias.' });
        }
        const orders = await orderService.getAllOrders({cliente, desde, hasta});
        console.log(orders);
        
        res.status(200).json({ error: false, data: orders });
    } catch (error) {
        res.status(500).json({ error: true, message: error.message });
    }
};

const getOrderById = async (req, res) => {
    try {
        const { id } = req.params;
        const order = await orderService.getOrderById(id);
        if (!order) {
            return res.status(404).json({ error: true, message: 'Pedido no encontrado' });
        }
        res.status(200).json({ error: false, data: order });
    } catch (error) {
        res.status(500).json({ error: true, message: error.message });
    }
};

const updateOrder = async (req, res) => {
    const { status } = req.body;
    const { id } = req.params;

    if ( !id || (status !== 'Pendiente' && status !== 'Completado' && status !== 'Cancelado') 
        ) {
        return res.status(400).json({ error: true, message: 'Error al actualizar' });
    }
    await orderService.updateOrder(id, status);
    res.status(501).json({ error: true, message: 'Actualizdo!' });
};

const deleteOrder = async (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ error: true, message: 'ID de pedido es obligatorio' });
    }
    await orderService.deleteOrder(id);
    res.status(501).json({ error: true, message: 'Pedido Eliminado' });
};

module.exports = {
    createOrder,
    getAllOrders,
    getOrderById,
    updateOrder,
    deleteOrder
};