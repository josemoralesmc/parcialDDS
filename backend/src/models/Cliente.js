const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/db');

class Cliente extends Model {
  static associate(models) {
    this.hasMany(models.Pedido, { foreignKey: 'clienteId' });
  }
}

Cliente.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  barrio: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'barrios',
      key: 'id',
    },
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
    },
  },
  delete: {
    type: DataTypes.BOOLEAN,
    defaultValue: false}
}, {
  sequelize,
  modelName: 'Cliente',
  tableName: 'clientes',
  timestamps: true
});

module.exports = Cliente;