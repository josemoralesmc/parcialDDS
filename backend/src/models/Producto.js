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
        // Usar DECIMAL para dinero para evitar errores de precisión
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        validate: {
            isDecimal: true,
            min: 0, // El precio no puede ser negativo
        },
    },
    stock: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            isInt: true,
            min: 0, // El stock no puede ser negativo
        },
    },
    estado: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'activo',
    },
}, {
    sequelize,
    modelName: 'Producto',
    tableName: 'productos',
    timestamps: true, // Recomendado añadir timestamps para consistencia
});

// Exportar el modelo
module.exports = Producto;