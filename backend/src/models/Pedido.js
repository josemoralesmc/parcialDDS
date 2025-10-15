const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/db');

class Pedido extends Model {
  static associate(models) {
    this.belongsTo(models.Cliente, { foreignKey: 'clienteId' });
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
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
    fecha: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    get() {
      const rawValue = this.getDataValue('fecha');
      if (!rawValue) return null;
      
      const date = new Date(rawValue);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      
      return `${year}-${month}-${day}`;
    }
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