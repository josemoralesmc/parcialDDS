const { where } = require('sequelize');
const sequelize = require('../config/db');
const { Cliente, Barrio } = require('../models');

const getAllClients = async () => {
    return await Cliente.findAll({
            include: [{
                model: Barrio,
                as: 'barrio',
                attributes: ['nombre']
            }],
            where: { delete: false } 
        });;
};

const getClientById = async (id) => {
    return await Cliente.findByPk(id, {
        include: {
            model: Barrio,
            as: 'barrio',
            attributes: ['nombre']
        },
        where: { delete: false }
    });
};

const createClient = async (clientData) => {
    const t = await sequelize.transaction();
    try {
        const { nombre, email, barrioId } = clientData;
        const dataToCreate = { nombre, email };
        if (barrioId) {
            const barrioNumber = parseInt(barrioId, 10);
            const barrio = await Barrio.findByPk(barrioId, { transaction: t });
            if (!barrio) {
                throw new Error('El barrio especificado no existe.');
            }
            dataToCreate.barrioId = barrioId;
        }
        const newClient = await Cliente.create(dataToCreate, { transaction: t });
         await t.commit(); 
        return await Cliente.findByPk(newClient.id, {
            include: {
                model: Barrio,
                as: 'barrio',
                attributes: ['nombre']
            }
        });

    } catch (error) {
        await t.rollback();
        throw error;
    }
};

const updateClient = async (id, clientData) => {
    const [updated] = await Cliente.update(clientData, {
        where: { id: id }
    });
    if (updated) {
        return await Cliente.findByPk(id);
    }
    return null;
};

const deleteClient = async (id) => {
    return await Cliente.update({ delete: true}, { where: { id: id } });
};

module.exports = {
    getAllClients,
    getClientById,
    createClient,
    updateClient,
    deleteClient
};