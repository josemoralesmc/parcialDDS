const barrioService = require('../services/barrios.service');

const createBarrio = async (req, res) => {
    try {
        const { nombre } = req.body;
        if (!nombre) {
            return res.status(400).json({ error: true, message: 'El nombre del barrio es obligatorio' });
        }
        
        const newBarrio = await barrioService.createBarrio({ nombre });
        return res.status(201).json({ error: false, data: newBarrio, message: 'Barrio creado exitosamente' });
    } catch (error) {
        console.error("Error en createBarrio controller:", error);
        res.status(500).json({ error: true, message: error.message });
    }
};

const getAllBarrios = async (req, res) => {
    try {
        const barrios = await barrioService.getAllBarrios();
        return res.status(200).json({ error: false, data: barrios });
    } catch (error) {
        console.error("Error en getAllBarrios controller:", error);
        return res.status(500).json({ error: true, message: error.message });
    }
};

const deleteBarrio = async (req, res) => {
    try {
        const deleted = await barrioService.deleteBarrio(req.params.id);
        if (!deleted) {
            return res.status(404).json({ error: true, message: 'Barrio no encontrado' });
        }
        return res.status(200).json({ error: false, message: 'Barrio eliminado exitosamente' });
    } catch (error) {
        console.error("Error en deleteBarrio controller:", error);
        return res.status(500).json({ error: true, message: error.message });
    }
};

module.exports = {
    createBarrio,
    getAllBarrios,
    deleteBarrio
};