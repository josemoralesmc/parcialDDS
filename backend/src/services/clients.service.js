const { Cliente } = require('../models');

const getAllClients = async () => {
    return await Cliente.findAll({ where: { delete: false } });
};

const getClientById = async (id) => {
    return await Cliente.findByPk(id);
};

const createClient = async (clientData) => {
    return await Cliente.create(clientData);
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