 const { Model, DataTypes } = require('sequelize');
 const sequelize = require('../config/db');

class Barrio extends Model {
   static associate(models) {
     this.hasMany(models.Cliente, {
       foreignKey: 'barrioId',
       as: 'clientes' 
     });
   }
 }
 
 Barrio.init({
   id: {
     type: DataTypes.INTEGER,
     autoIncrement: true,
     primaryKey: true,
   },
   nombre: {
     type: DataTypes.STRING,
     allowNull: false,
     unique: true, 
   },
 }, {
   sequelize,
   modelName: 'Barrio',
   tableName: 'barrios',
   timestamps: false
 });
 
 module.exports = Barrio;