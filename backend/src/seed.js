const sequelize = require('./config/db');
const Cliente = require('./models/Cliente');
const Producto = require('./models/Producto');
const Pedido = require('./models/Pedido');
const PedidoItem = require('./models/PedidoItem');
const Barrio = require('./models/Barrio');

const seedDatabase = async () => {
  try {
    await sequelize.sync({ force: true });
    console.log('Base de datos sincronizada. Tablas limpias y creadas.');

    

    const productos = await Producto.bulkCreate([
      { nombre: 'Laptop Pro', precio: 1500.99, stock: 50, estado: 'activo' },
      { nombre: 'Teclado Mecánico', precio: 120.50, stock: 100, estado: 'activo' },
      { nombre: 'Mouse Gamer', precio: 75.00, stock: 150, estado: 'activo' },
      { nombre: 'Monitor 27"', precio: 350.00, stock: 80, estado: 'activo' }
    ]);
    console.log('Productos creados.');

    const barrios = await Barrio.bulkCreate([
        { nombre: 'Centro', id: 1 },
        { nombre: 'Nueva Córdoba', id: 2 },
        { nombre: 'Alberdi', id: 3 }
      ]);

    console.log('Barrios creados:', barrios.map(b => b.toJSON()));

    const clientes = await Cliente.bulkCreate([
        { nombre: 'Juan Perez', email: 'juan.perez@example.com', barrioId: barrios[0].id },
        { nombre: 'Ana Gomez', email: 'ana.gomez@example.com', barrioId: barrios[1].id },
      ]);
      console.log('Clientes creados.');


    console.log('Creando pedido de ejemplo...');

    const cliente1 = clientes[0]; 
    const productoLaptop = productos[0];
    const productoMouse = productos[2];

    const nuevoPedido = await Pedido.create({
      clienteId: cliente1.id,
      estado: 'pendiente',
      total: 0, 
      fecha: new Date()
    });

    const itemsData = [
      {
        pedidoId: nuevoPedido.id,
        productoId: productoLaptop.id,
        cantidad: 1,
        precioUnitario: productoLaptop.precio,
        subtotal: productoLaptop.precio * 1
      },
      {
        pedidoId: nuevoPedido.id,
        productoId: productoMouse.id,
        cantidad: 2,
        precioUnitario: productoMouse.precio,
        subtotal: productoMouse.precio * 2
      }
    ];
    const itemsPedido = await PedidoItem.bulkCreate(itemsData);

    // --- 3. ACTUALIZAR EL TOTAL DEL PEDIDO ---
    // Calculamos el total sumando los subtotales de los items
    const totalPedido = itemsPedido.reduce((sum, item) => sum + item.subtotal, 0);

    // Actualizamos el pedido con el total correcto y cambiamos su estado
    await nuevoPedido.update({ 
        total: totalPedido,
        estado: 'completado'
    });
    
    console.log(`Pedido #${nuevoPedido.id} creado para ${cliente1.nombre} con un total de ${totalPedido}.`);
    console.log('--- Proceso de seeding completado ---');

  } catch (error) {
    console.error('Error en el proceso de seeding:', error);
  }
};

seedDatabase();