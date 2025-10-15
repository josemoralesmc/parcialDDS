const sequelize = require('../config/db');
const { Op } = require('sequelize');
const { Pedido, PedidoItem, Producto, Cliente } = require('../models');

const createOrder = async (orderData) => {
    const t = await sequelize.transaction();
    try {
        const { clienteId, items } = orderData;

        const cliente = await Cliente.findByPk(clienteId, { transaction: t });
        if (!cliente) {
            throw new Error('Cliente no encontrado');
        }

        const pedido = await Pedido.create({ clienteId, total: 0, estado: 'pendiente' }, { transaction: t });

        let totalPedido = 0;

        for (const item of items) {
            const producto = await Producto.findByPk(item.productoId, { transaction: t });
            if (!producto) {
                throw new Error(`Producto con ID ${item.productoId} no encontrado.`);
            }
            if (producto.stock < item.cantidad) {
                throw new Error(`Stock insuficiente para el producto: ${producto.nombre}.`);
            }

            const subtotal = producto.precio * item.cantidad;
            await PedidoItem.create({
                pedidoId: pedido.id,
                productoId: item.productoId,
                cantidad: item.cantidad,
                precioUnitario: producto.precio,
                subtotal: subtotal
            }, { transaction: t });

            producto.stock -= item.cantidad;
            await producto.save({ transaction: t });

            totalPedido += subtotal;
        }

        pedido.total = totalPedido;
        await pedido.save({ transaction: t });

        await t.commit();

        return await Pedido.findByPk(pedido.id, { include: ['items'] });

    } catch (error) {
        console.log(error);
        
        await t.rollback();
        throw error; 
    }
};

const getAllOrders = async (filters) => {
    const { cliente, desde, hasta } = filters;
    const whereConditions = { delete: false };
    if (cliente) {
        console.log(cliente);
        
        whereConditions.clienteId = parseInt(cliente, 10);
    }
    if (desde && hasta) {
        whereConditions.fecha = {
            [Op.between]: [new Date(desde), new Date(hasta)]
        };
    }
    return await Pedido.findAll({
        include: [
            { model: Cliente }, 
            { model: PedidoItem, as: 'items', include: [Producto] }
        ],
        where: whereConditions,
        order: [['fecha', 'DESC']]
    });
};

const getOrderById = async (id) => {
    return await Pedido.findByPk(id, {
        include: [{ model: Cliente }, { model: PedidoItem, as: 'items', include: [Producto] }]
    });
};

const updateOrder = async (id, status) => {
    const pedido = await Pedido.findByPk(id);
    if (!pedido) {
        throw new Error('Pedido no encontrado');
    }
    pedido.estado = status;
    await pedido.save();
    return pedido;
};

const deleteOrder = async (id) => {
    return await Pedido.update({ delete: true }, { where: { id: id } });
};

module.exports = {
    createOrder,
    getAllOrders,
    getOrderById,
    updateOrder,
    deleteOrder 
};