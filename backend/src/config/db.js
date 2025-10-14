const { Sequelize } = require('sequelize');

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './src/data/db.sqlite',
    logging: false
});

module.exports = sequelize;