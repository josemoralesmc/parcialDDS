const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/db');

class Cliente extends Model {
  static associate(models) {
    this.hasMany(models.Pedido, { foreignKey: 'clienteId' });
    this.belongsTo(models.Barrio, {
      foreignKey: 'barrioId',
      as: 'barrio' 
    });
  }
}

Cliente.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  barrioId: { 
    type: DataTypes.INTEGER,
    allowNull: true,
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
  timestamps: false,
});

module.exports = Cliente;