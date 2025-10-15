const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/db');

class Producto extends Model {
    static associate(models) {
        this.hasMany(models.PedidoItem, { foreignKey: 'productoId' });
    }
}

Producto.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    precio: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        validate: {
            isDecimal: true,
            min: 0
        },
    },
    stock: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            isInt: true,
            min: 0
        },
    },
    estado: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: 'activo',
    },
}, {
    sequelize,
    modelName: 'Producto',
    tableName: 'productos',
    timestamps: false,
});

module.exports = Producto;