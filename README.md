# Mini Ecommerce Project

## Overview

This project is a mini-ecommerce application that consists of a backend built with Node.js and Express, and a frontend developed using HTML, CSS, and JavaScript. The backend uses SQLite as the database with Sequelize as the ORM for data management.

## Project Structure

```
mini-ecommerce
├── backend
│   ├── src
│   │   ├── app.js              # Entry point for the backend application
│   │   ├── config
│   │   │   └── db.js           # Database configuration for Sequelize
│   │   ├── models               # Sequelize models
│   │   │   ├── Cliente.js       # Model for clients
│   │   │   ├── Producto.js      # Model for products
│   │   │   ├── Pedido.js        # Model for orders
│   │   │   ├── PedidoItem.js    # Model for order items
│   │   │   └── index.js         # Model associations
│   │   ├── routes               # API routes
│   │   │   ├── clients.routes.js # CRUD routes for clients
│   │   │   ├── products.routes.js # CRUD routes for products
│   │   │   └── orders.routes.js  # CRUD routes for orders
│   │   └── data
│   │       └── db.sqlite       # SQLite database file
│   ├── package.json             # NPM configuration for backend
│   └── README.md                # Documentation for backend
├── frontend
│   ├── index.html               # Main HTML file for frontend
│   ├── css
│   │   └── styles.css           # CSS styles for frontend
│   └── js
│       ├── app.js               # Main logic for frontend
│       ├── api.js               # API communication functions
│       └── ui.js                # UI utility functions
└── README.md                    # Documentation for the entire project
```

## Installation

### Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the backend server:
   ```bash
   npm start
   ```

### Frontend

1. Open `index.html` in a web browser to view the frontend application.

## Features

- **CRUD Operations**: Complete CRUD functionality for clients, products, and orders.
- **Sequelize ORM**: Utilizes Sequelize for database interactions and model validations.
- **Transactional Operations**: Supports transactional operations for creating orders with multiple items.
- **Dynamic UI**: Frontend updates dynamically using JavaScript and Fetch API for API communication.
- **Error Handling**: Implements middleware for error handling and CORS support.

## Notes

- The backend runs on `http://localhost:3000`.
- The SQLite database is created automatically in `backend/src/data/db.sqlite`.
- Ensure to follow the project structure for maintainability and clarity.