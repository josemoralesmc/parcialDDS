# Backend - Mini Ecommerce

## Estructura del Proyecto

```
backend/
├── package.json
├── README.md
├── src/
│   ├── app.js              # Arranque Express
│   ├── config/
│   │   └── db.js           # Conexión Sequelize
│   ├── models/             # Modelos Sequelize
│   │   ├── Cliente.js
│   │   ├── Producto.js
│   │   ├── Pedido.js
│   │   ├── PedidoItem.js
│   │   └── index.js        # Asociaciones
│   ├── routes/             # Definición de rutas
│   │   ├── clients.routes.js
│   │   ├── products.routes.js
│   │   └── orders.routes.js
│   └── data/
│       └── db.sqlite       # Archivo de base de datos
```

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm start
```

## TODO

- [ ] Configurar Sequelize con SQLite
- [ ] Implementar modelos con validaciones
- [ ] Definir asociaciones entre entidades
- [ ] Crear rutas CRUD para clientes
- [ ] Crear rutas CRUD para productos
- [ ] Crear rutas CRUD para pedidos
- [ ] Implementar operación transaccional
- [ ] Agregar middleware de CORS
- [ ] Manejo de errores

## Notas

- El backend se ejecuta en `http://localhost:3000`
- La base de datos se crea automáticamente en `backend/src/data/db.sqlite`