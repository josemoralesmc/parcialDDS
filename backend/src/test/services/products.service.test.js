const productService = require('../../services/products.service');
const { Producto } = require('../../models');

// Simular el modelo Producto para no interactuar con la base de datos real
jest.mock('../../models', () => ({
    Producto: {
        findAll: jest.fn(),
        findByPk: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
        destroy: jest.fn(),
    }
}));

describe('Product Service', () => {
    afterEach(() => {
        jest.clearAllMocks(); // Limpiar mocks después de cada test
    });

    it('should get all products', async () => {
        const mockProducts = [{ id: 1, nombre: 'Laptop' }];
        Producto.findAll.mockResolvedValue(mockProducts);

        const products = await productService.getAllProducts();

        expect(Producto.findAll).toHaveBeenCalledTimes(1);
        expect(products).toEqual(mockProducts);
    });

    it('should get a product by ID', async () => {
        const mockProduct = { id: 1, nombre: 'Laptop' };
        Producto.findByPk.mockResolvedValue(mockProduct);

        const product = await productService.getProductById(1);

        expect(Producto.findByPk).toHaveBeenCalledWith(1);
        expect(product).toEqual(mockProduct);
    });

    it('should create a new product', async () => {
        const productData = { nombre: 'Teclado', precio: 100 };
        const createdProduct = { id: 2, ...productData };
        Producto.create.mockResolvedValue(createdProduct);

        const product = await productService.createProduct(productData);

        expect(Producto.create).toHaveBeenCalledWith(productData);
        expect(product).toEqual(createdProduct);
    });

    it('should update a product', async () => {
        const updateData = { nombre: 'Laptop Pro' };
        const updatedProduct = { id: 1, nombre: 'Laptop Pro' };
        Producto.update.mockResolvedValue([1]); // Indica que 1 fila fue actualizada
        Producto.findByPk.mockResolvedValue(updatedProduct);

        const product = await productService.updateProduct(1, updateData);

        expect(Producto.update).toHaveBeenCalledWith(updateData, { where: { id: 1 } });
        expect(Producto.findByPk).toHaveBeenCalledWith(1);
        expect(product).toEqual(updatedProduct);
    });

    it('should return null if product to update is not found', async () => {
        Producto.update.mockResolvedValue([0]); // 0 filas actualizadas

        const product = await productService.updateProduct(99, { nombre: 'Inexistente' });

        expect(product).toBeNull();
    });

    it('should delete a product', async () => {
        Producto.destroy.mockResolvedValue(1); // 1 fila eliminada

        const result = await productService.deleteProduct(1);

        expect(Producto.destroy).toHaveBeenCalledWith({ where: { id: 1 } });
        expect(result).toBe(1);
    });
});