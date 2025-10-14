const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/db');

class PedidoItem extends Model {
    // 1. Añadir el método estático para las asociaciones
    static associate(models) {
        // Un item de pedido pertenece a un pedido
        this.belongsTo(models.Pedido, { foreignKey: 'pedidoId' });
        // Un item de pedido se refiere a un producto
        this.belongsTo(models.Producto, { foreignKey: 'productoId' });
    }
}

PedidoItem.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    pedidoId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'pedidos',
            key: 'id',
        },
    },
    productoId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'productos',
            key: 'id',
        },
    },
    cantidad: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: 1,
        },
    },
    precioUnitario: {
        // 2. Usar DECIMAL
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    subtotal: {
        // 2. Usar DECIMAL
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
}, {
    sequelize,
    modelName: 'PedidoItem',
    tableName: 'pedido_items',
    timestamps: false,
});

module.exports = PedidoItem;