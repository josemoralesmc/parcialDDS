const clientService = require('../../services/clients.service');
const { Cliente } = require('../../models');

jest.mock('../../models', () => ({
    Cliente: {
        findAll: jest.fn(),
        findByPk: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
        destroy: jest.fn(),
    }
}));

describe('Client Service', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    it('should get all clients', async () => {
        const mockClients = [{ id: 1, nombre: 'Juan' }];
        Cliente.findAll.mockResolvedValue(mockClients);
        const clients = await clientService.getAllClients();
        expect(Cliente.findAll).toHaveBeenCalledTimes(1);
        expect(clients).toEqual(mockClients);
    });

    it('should create a new client', async () => {
        const clientData = { nombre: 'Ana', email: 'ana@test.com' };
        Cliente.create.mockResolvedValue({ id: 2, ...clientData });
        const client = await clientService.createClient(clientData);
        expect(Cliente.create).toHaveBeenCalledWith(clientData);
        expect(client.nombre).toBe('Ana');
    });
});