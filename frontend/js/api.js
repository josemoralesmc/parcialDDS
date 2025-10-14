const API_URL = 'http://localhost:3000/api';

async function fetchClients() {
    try {
        const response = await fetch(`${API_URL}/clientes`);
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error('Error al obtener los clientes:', error);
        throw error;
    }
}

async function fetchClientById(id) {
    const response = await fetch(`${API_URL}/clientes/${id}`);
    if (!response.ok) {
        throw new Error('Error fetching client');
    }
    return await response.json();
}

async function createClient(clientData) {
    const response = await fetch(`${API_URL}/clientes`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(clientData),
    });
    if (!response.ok) {
        throw new Error('Error creating client');
    }
    return await response.json();
}

async function updateClient(id, clientData) {
    const response = await fetch(`${API_URL}/clientes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(clientData),
    });
    if (!response.ok) throw new Error('Error al actualizar el cliente.');
    const data = await response.json();
    return data.data;
}

async function deleteClient(id) {
    const response = await fetch(`${API_URL}/clientes/${id}`, {
        method: 'DELETE',
    });
    // DELETE exitoso no devuelve contenido (status 204)
    if (!response.ok) throw new Error('Error al eliminar el cliente.');
    return true;
}

async function fetchProducts() {
    const response = await fetch(`${API_URL}/productos`);
    if (!response.ok) {
        throw new Error('Error fetching products');
    }
    const data = await response.json();
    return data.data;
}

async function fetchProductById(id) {
    const response = await fetch(`${API_URL}/productos/${id}`);
    if (!response.ok) {
        throw new Error('Error fetching product');
    }
    return await response.json();
}

async function createProduct(productData) {
    const response = await fetch(`${API_URL}/productos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData),
    });
    if (!response.ok) throw new Error('Error al crear el producto.');
    const data = await response.json();
    return data.data;
}

async function updateProduct(id, productData) {
    const response = await fetch(`${API_URL}/productos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData),
    });
    if (!response.ok) throw new Error('Error al actualizar el producto.');
    const data = await response.json();
    return data.data;
}

async function deleteProduct(id) {
    const response = await fetch(`${API_URL}/productos/${id}`, {
        method: 'DELETE',
    });
    if (response.status !== 204) throw new Error('Error al eliminar el producto.');
}

async function fetchOrders() {
    const response = await fetch(`${API_URL}/pedidos`);
    if (!response.ok) {
        throw new Error('Error fetching orders');
    }
    const data = await response.json();
    return data.data;
}

async function fetchOrderById(id) {
    const response = await fetch(`${API_URL}/pedidos/${id}`);
    if (!response.ok) {
        throw new Error('Error fetching order');
    }
    return await response.json();
}

async function createOrder(orderData) {
    const response = await fetch(`${API_URL}/pedidos`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
    });
    if (!response.ok) {
        throw new Error('Error creating order');
    }
    return await response.json();
}

async function updateOrder(id, orderData) {
    const response = await fetch(`${API_URL}/pedidos/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
    });
    if (!response.ok) {
        throw new Error('Error updating order');
    }
    return await response.json();
}

async function updateOrderStatus(id, status) {
    const response = await fetch(`${API_URL}/pedidos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
    });
    if (!response.ok) throw new Error('Error al actualizar el estado del pedido.');
    const data = await response.json();
    return data.data;
}

async function deleteOrder(id) {
    const response = await fetch(`${API_URL}/pedidos/${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) throw new Error('Error al eliminar el pedido.');
}