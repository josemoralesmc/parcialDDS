const orderService = require('../../services/orders.service');
const sequelize = require('../../config/db');
const { Pedido, PedidoItem, Producto, Cliente } = require('../../models');

jest.mock('../../config/db', () => ({
    transaction: jest.fn(),
}));

jest.mock('../../models', () => ({
    Pedido: { create: jest.fn(), findByPk: jest.fn() },
    PedidoItem: { create: jest.fn() },
    Producto: { findByPk: jest.fn() },
    Cliente: { findByPk: jest.fn() },
}));

describe('Order Service', () => {
    const mockTransaction = {
        commit: jest.fn(),
        rollback: jest.fn(),
    };

    beforeEach(() => {
        jest.clearAllMocks();
        sequelize.transaction.mockResolvedValue(mockTransaction);
    });

    it('should create an order successfully', async () => {
        const orderData = {
            clienteId: 1,
            items: [{ productoId: 10, cantidad: 2 }]
        };

        Cliente.findByPk.mockResolvedValue({ id: 1, nombre: 'Cliente Test' });
        const mockProduct = { id: 10, nombre: 'Producto Test', precio: 100, stock: 5, save: jest.fn() };
        Producto.findByPk.mockResolvedValue(mockProduct);

        const mockPedido = { id: 100, total: 0, save: jest.fn() };
        Pedido.create.mockResolvedValue(mockPedido);
        PedidoItem.create.mockResolvedValue({});

        const finalOrder = { ...mockPedido, total: 200, items: [] };
        Pedido.findByPk.mockResolvedValue(finalOrder);

        await orderService.createOrder(orderData);

        // Verificaciones
        expect(sequelize.transaction).toHaveBeenCalledTimes(1);
        expect(mockTransaction.commit).toHaveBeenCalledTimes(1); // Verificamos que se hizo commit
        expect(mockTransaction.rollback).not.toHaveBeenCalled(); // Y que no se hizo rollback
        expect(mockProduct.save).toHaveBeenCalled();
        expect(mockPedido.save).toHaveBeenCalled();
    });

    it('should rollback transaction if stock is insufficient', async () => {
        const orderData = { clienteId: 1, items: [{ productoId: 10, cantidad: 10 }] };
        
        Cliente.findByPk.mockResolvedValue({ id: 1 });
        Producto.findByPk.mockResolvedValue({ id: 10, stock: 5 }); // Stock insuficiente
        Pedido.create.mockResolvedValue({ id: 100 });

        // Esperamos que la función lance un error
        await expect(orderService.createOrder(orderData)).rejects.toThrow('Stock insuficiente');

        // Verificamos que se haya hecho rollback en la instancia correcta
        expect(sequelize.transaction).toHaveBeenCalledTimes(1);
        expect(mockTransaction.rollback).toHaveBeenCalledTimes(1);
        expect(mockTransaction.commit).not.toHaveBeenCalled();
    });
});