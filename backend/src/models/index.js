const sequelize = require('../config/db');

const Cliente = require('./Cliente');
const Producto = require('./Producto');
const Pedido = require('./Pedido');
const PedidoItem = require('./PedidoItem');
const Barrio = require('./Barrio');

const models = {
  Cliente,
  Producto,
  Pedido,
  PedidoItem,
  Barrio
};

Object.keys(models).forEach(modelName => {
  if (models[modelName].associate) {
    models[modelName].associate(models);
  }
});

models.sequelize = sequelize;
module.exports = models;