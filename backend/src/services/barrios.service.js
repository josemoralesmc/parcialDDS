const sequelize = require('../config/db');
const { Barrio, Cliente } = require('../models');

const createBarrio = async (barrioData) => {
    const t = await sequelize.transaction();
    try {
        const { nombre } = barrioData;
        const existingBarrio = await Barrio.findOne({ 
            where: { nombre }, 
            transaction: t 
        });
        
        if (existingBarrio) {
            throw new Error('Ya existe un barrio con ese nombre');
        }
        
        const newBarrio = await Barrio.create({ nombre }, { transaction: t });
        await t.commit();
        
        return await Barrio.findByPk(newBarrio.id);
    } catch (error) {
        await t.rollback();
        throw error;
    }
};

const getAllBarrios = async () => {
    return await Barrio.findAll({
        order: [['nombre', 'ASC']]
    });
};

const deleteBarrio = async (id) => {
    const barrio = await Barrio.findByPk(id, {
        include: [{
            model: Cliente,
            as: 'clientes'
        }]
    });
    if (!barrio) {
        return false;
    }
    if (barrio.clientes && barrio.clientes.length > 0) {
        throw new Error('No se puede eliminar el barrio porque tiene clientes asociados');
    }
    
    return await Barrio.destroy({ where: { id: id } });
};

module.exports = {
    createBarrio,
    getAllBarrios,
    deleteBarrio
};