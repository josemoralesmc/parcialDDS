const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const { DateTime } = require('luxon');

class Pedido extends Model {
  // 1. Añadir el método estático para las asociaciones
  static associate(models) {
    // Un pedido pertenece a un cliente
    this.belongsTo(models.Cliente, { foreignKey: 'clienteId' });
    // Un pedido tiene muchos items
    this.hasMany(models.PedidoItem, { as: 'items', foreignKey: 'pedidoId' });
  }
}

Pedido.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  clienteId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'clientes',
      key: 'id',
    },
  },
  estado: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  total: {
    // 2. Usar DECIMAL para consistencia
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  fecha: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  delete: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
}, {
  sequelize,
  modelName: 'Pedido',
  tableName: 'pedidos',
  timestamps: false,
});

module.exports = Pedido;