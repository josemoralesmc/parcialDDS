const clientService = require('../services/clients.service');

const createClient = async (req, res) => {
    try {
        const { nombre, email, barrioId } = req.body;
        if (!nombre || !email) {
            return res.status(400).json({ error: true, message: 'Nombre y email son obligatorios' });
        }
        console.log(nombre, email);
        
        const newClient = await clientService.createClient({ nombre, email, barrioId });
        return res.status(201).json({ error: false, data: newClient, message: 'Cliente creado exitosamente' });
    } catch (error) {
        console.error("Error en createClient controller:", error);
        res.status(500).json({ error: true, message: error.message });
    }
};

const getAllClients = async (req, res) => {
    try {
        const clients = await clientService.getAllClients();
        return res.status(200).json({ error: false, data: clients });
    } catch (error) {
        console.error("Error en getAllClients controller:", error);
        return res.status(500).json({ error: true, message: error.message });
    }
};

const getClientById = async (req, res) => {
    try {
        const client = await clientService.getClientById(req.params.id);
        if (!client) {
            return res.status(404).json({ error: true, message: 'Cliente no encontrado' });
        }
        return res.status(200).json({ error: false, data: client });
    } catch (error) {
        console.error("Error en getClientById controller:", error);
        return res.status(500).json({ error: true, message: error.message });
    }
};

const updateClient = async (req, res) => {
    try {
        const updatedClient = await clientService.updateClient(req.params.id, req.body);
        if (!updatedClient) {
            return res.status(404).json({ error: true, message: 'Cliente no encontrado' });
        }
        return res.status(200).json({ error: false, data: updatedClient, message: 'Cliente actualizado' });
    } catch (error) {
        console.error("Error en updateClient controller:", error);
        return res.status(500).json({ error: true, message: error.message });
    }
};

const deleteClient = async (req, res) => {
    try {
        const result = await clientService.deleteClient(req.params.id);
        if (result === 0) {
            return res.status(404).json({ error: true, message: 'Cliente no encontrado' });
        }
        return res.status(204).send();
    } catch (error) {
        console.error("Error en deleteClient controller:", error);
        return res.status(500).json({ error: true, message: error.message });
    }
};

module.exports = {
    createClient,
    getAllClients,
    getClientById,
    updateClient,
    deleteClient
};