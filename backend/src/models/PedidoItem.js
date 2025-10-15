const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/db');

class PedidoItem extends Model {
    static associate(models) {
        this.belongsTo(models.Pedido, { foreignKey: 'pedidoId' });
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
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    subtotal: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
}, {
    sequelize,
    modelName: 'PedidoItem',
    tableName: 'pedido_items',
    timestamps: true,
});

module.exports = PedidoItem;