document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    loadClients();
    loadBarrios();
    loadClientsForOrders(); // Nueva función para cargar clientes en el select
    document.getElementById('createOrderForm').addEventListener('submit', handleCreateOrder);
    document.getElementById('clientList').addEventListener('click', handleClientActions);
    document.getElementById('editClientForm').addEventListener('submit', handleUpdateClient);
    document.getElementById('cancelEditBtn').addEventListener('click', UI.cancelEdit);
    document.getElementById('productForm').addEventListener('submit', handleSaveProduct);
    document.getElementById('cancelProductEditBtn').addEventListener('click', UI.resetProductForm);
    document.getElementById('manageableProductList').addEventListener('click', handleProductActions);
    document.getElementById('orderList').addEventListener('click', handleOrderActions);
    document.getElementById('createClientForm').addEventListener('submit', handleCreateClient);
    document.getElementById('filterOrdersForm').addEventListener('submit', handleFilterOrders);
    
    setDefaultDates();
    loadOrdersWithCurrentMonth();
});

async function loadProducts() {
    try {
        const products = await fetchProducts();
        UI.renderProductsForOrder(products);
        UI.renderManageableProducts(products);
    } catch (error) {
        console.error('Error al cargar productos:', error);
    }
}

function setDefaultDates() {
    const today = new Date();
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    
    const formatDate = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };
    
    document.getElementById('filterDesde').value = formatDate(firstDayOfMonth);
    document.getElementById('filterHasta').value = formatDate(lastDayOfMonth);
}

async function loadOrdersWithCurrentMonth() {
    const desde = document.getElementById('filterDesde').value;
    const hasta = document.getElementById('filterHasta').value;
    
    if (desde && hasta) {
        await loadOrders({ desde, hasta });
    }
}

async function loadOrders(filters = null) {
    try {
        if (!filters || !filters.desde || !filters.hasta) {
            document.getElementById('orderList').innerHTML = '<p>Selecciona un rango de fechas para ver los pedidos</p>';
            return;
        }
        
        const orders = await fetchOrders(filters);
        UI.renderOrders(orders);
    } catch (error) {
        console.error('Error al cargar pedidos:', error);
        UI.showMessage('No se pudieron cargar los pedidos.');
    }
}

async function loadClients() {
    try {
        const clients = await fetchClients();
        UI.renderClients(clients);
    } catch (error) {
        console.error('Error al cargar los clientes:', error);
    }
}

async function loadBarrios() {
    try {
        const barrios = await fetchBarrios();
        UI.renderBarriosSelect(barrios);
    } catch (error) {
        console.error('Error al cargar barrios:', error);
    }
}

// Agregar esta nueva función después de loadBarrios()
async function loadClientsForOrders() {
    try {
        const clients = await fetchClients();
        const selectElement = document.getElementById('clienteId');
        
        // Limpiar opciones existentes
        selectElement.innerHTML = '<option value="">Seleccione un cliente</option>';
        
        // Agregar cada cliente como opción
        clients.forEach(client => {
            const option = document.createElement('option');
            option.value = client.id;
            option.textContent = `${client.nombre} - ${client.email}`;
            selectElement.appendChild(option);
        });
    } catch (error) {
        console.error('Error al cargar clientes para pedidos:', error);
    }
}

async function handleSaveProduct(event) {
    event.preventDefault();
    const id = document.getElementById('productId').value;
    const productData = {
        nombre: document.getElementById('productName').value,
        precio: parseFloat(document.getElementById('productPrice').value),
        stock: parseInt(document.getElementById('productStock').value, 10),
    };
    try {
        if (id) {
            await updateProduct(id, productData);
        } else {
            await createProduct(productData);
        }
        UI.resetProductForm();
        loadProducts();
    } catch (error) {
        UI.showMessage('No se pudo guardar el producto.');
    }
}

async function handleCreateOrder(event) {
    event.preventDefault();
    const clienteId = document.getElementById('clienteId').value;
    if (!clienteId) {
        UI.showMessage('Por favor, selecciona un cliente.');
        return;
    }
    const items = [];
    document.querySelectorAll('#productList .product-item').forEach(el => {
        const checkbox = el.querySelector('input[type="checkbox"]');
        if (checkbox.checked) {
            items.push({
                productoId: parseInt(el.dataset.productId, 10),
                cantidad: parseInt(el.querySelector('.quantity-input').value, 10)
            });
        }
    });
    if (items.length === 0) {
        UI.showMessage('Debes seleccionar al menos un producto.');
        return;
    }
    const orderData = { clienteId: parseInt(clienteId, 10), items };
    try {
        const newOrder = await createOrder(orderData);
            document.getElementById('createOrderForm').reset();
            loadProducts();
            loadOrders();
    } catch (error) {
        console.error('Error creating order:', error);
        UI.showMessage('No se pudo crear el pedido. Por favor, revise los datos cargados.');
    }
}

async function handleUpdateClient(event) {
    event.preventDefault();
    const id = document.getElementById('editClientId').value;
    const clientData = {
        nombre: document.getElementById('editClientName').value,
        email: document.getElementById('editClientEmail').value,
    };
    try {
        await updateClient(id, clientData);
        UI.cancelEdit();
        loadClients();
    } catch (error) {
        UI.showMessage('No se pudo actualizar el cliente.');
    }
}

async function handleCreateClient(event) {
    event.preventDefault();
    const clientData = {
        nombre: document.getElementById('newClientName').value,
        email: document.getElementById('newClientEmail').value,
        barrioId: document.getElementById('newClientBarrio').value || null
    };
    
    try {
        await createClient(clientData);
        document.getElementById('createClientForm').reset();
        loadClients();
        loadClientsForOrders(); // Recargar también el select de pedidos
        UI.showMessage('Cliente creado exitosamente', 'success');
    } catch (error) {
        console.error('Error al crear cliente:', error);
        UI.showMessage('No se pudo crear el cliente.');
    }
}

async function handleProductActions(event) {
    const target = event.target;
    const tr = target.closest('tr');
    if (!tr) return;

    const product = JSON.parse(tr.dataset.product);
    const actionsCell = tr.querySelector('.product-actions');

    if (target.classList.contains('delete-btn')) {
        tr.classList.add('confirming-delete');
        actionsCell.innerHTML = `
            <span>¿Seguro?</span>
            <button class="icon-btn confirm-delete-btn" title="Confirmar">✔️</button>
            <button class="icon-btn cancel-delete-btn" title="Cancelar">✖️</button>
        `;
    } 
    
    else if (target.classList.contains('confirm-delete-btn')) {
        try {
            await deleteProduct(product.id);
            loadProducts(); 
        } catch (error) {
            UI.showMessage('No se pudo eliminar el producto.');
            tr.classList.remove('confirming-delete');
            actionsCell.innerHTML = `
                <button class="icon-btn edit-btn" title="Editar">✏️</button>
                <button class="icon-btn delete-btn" title="Eliminar">❌</button>
            `;
        }
    } 
    
    else if (target.classList.contains('cancel-delete-btn')) {
        tr.classList.remove('confirming-delete');
        actionsCell.innerHTML = `
            <button class="icon-btn edit-btn" title="Editar">✏️</button>
            <button class="icon-btn delete-btn" title="Eliminar">❌</button>
        `;
    }

    else if (target.classList.contains('edit-btn')) {
        document.getElementById('productId').value = product.id;
        document.getElementById('productName').value = product.nombre;
        document.getElementById('productPrice').value = product.precio;
        document.getElementById('productStock').value = product.stock;
        document.getElementById('cancelProductEditBtn').classList.remove('hidden');
    }
}

async function handleClientActions(event) {
    const target = event.target;
    const li = target.closest('li');
    if (!li) return;
    const client = JSON.parse(li.dataset.client);
    const actionsCell = li.querySelector('.client-actions');
    if (target.classList.contains('delete-btn')) {
        li.classList.add('confirming-delete'); 
        actionsCell.innerHTML = `
            <span>¿Seguro?</span>
            <button class="icon-btn confirm-delete-btn" title="Confirmar">✔️</button>
            <button class="icon-btn cancel-delete-btn" title="Cancelar">✖️</button>
        `;
    } 
    
    else if (target.classList.contains('confirm-delete-btn')) {
        try {
            await deleteClient(client.id);
            loadClients(); 
        } catch (error) {
            console.log(error);
            
            UI.showMessage('No se pudo eliminar el cliente.');
            li.classList.remove('confirming-delete');
            actionsCell.innerHTML = `
                <button class="icon-btn edit-btn" title="Editar">✏️</button>
                <button class="icon-btn delete-btn" title="Eliminar">❌</button>
            `;
        }
    } 
    else if (target.classList.contains('cancel-delete-btn')) {
        li.classList.remove('confirming-delete');
        actionsCell.innerHTML = `
            <button class="icon-btn edit-btn" title="Editar">Editar</button>
            <button class="icon-btn delete-btn" title="Eliminar">Borrar</button>
        `;
    }
    else if (target.classList.contains('edit-btn')) {
        UI.showEditForm(client);
    }
}

async function handleOrderActions(event) {
    const target = event.target;
    const card = target.closest('.order-card');
    if (!card) return;

    const order = JSON.parse(card.dataset.order);
    const actionsContainer = card.querySelector('.order-actions');

    if (target.classList.contains('update-status-btn')) {
        actionsContainer.innerHTML = `
            <select class="status-select">
                <option value="Completado" ${order.estado === 'Completado' ? 'selected' : ''}>Completado</option>
                <option value="Cancelado" ${order.estado === 'Cancelado' ? 'selected' : ''}>Cancelado</option>
                <option value="Pendiente" ${order.estado === 'Pendiente' ? 'selected' : ''}>Pendiente</option>
            </select>
            <button class="icon-btn save-status-btn" title="Guardar">✔️</button>
            <button class="icon-btn cancel-action-btn" title="Cancelar">✖️</button>
        `;
    } else if (target.classList.contains('save-status-btn')) {
        const select = actionsContainer.querySelector('.status-select');
        const newStatus = select.value;
        try {
            await updateOrderStatus(order.id, newStatus);
            loadOrders();
        } catch (error) {
            UI.showMessage('No se pudo actualizar el estado.');
        }
    } else if (target.classList.contains('delete-order-btn')) {
        actionsContainer.innerHTML = `
            <span>¿Seguro?</span>
            <button class="icon-btn confirm-delete-order-btn" title="Confirmar">✔️</button>
            <button class="icon-btn cancel-action-btn" title="Cancelar">✖️</button>
        `;
    } else if (target.classList.contains('confirm-delete-order-btn')) {
        try {
            await deleteOrder(order.id);
            loadOrders();
        } catch (error) {
            UI.showMessage('No se pudo eliminar el pedido.');
        }
    } else if (target.classList.contains('cancel-action-btn')) {
        actionsContainer.innerHTML = `
            <button class="icon-btn update-status-btn" title="Actualizar Estado">🔄</button>
            <button class="icon-btn delete-order-btn" title="Eliminar Pedido">❌</button>
        `;
    }
}

async function handleFilterOrders(event) {
    event.preventDefault();
    
    const desde = document.getElementById('filterDesde').value;
    const hasta = document.getElementById('filterHasta').value;
    const cliente = document.getElementById('filterCliente').value;
    
    if (!desde || !hasta) {
        UI.showMessage('Las fechas desde y hasta son obligatorias.');
        return;
    }
    
    if (new Date(desde) > new Date(hasta)) {
        UI.showMessage('La fecha "desde" no puede ser mayor que la fecha "hasta".');
        return;
    }
    
    const filters = {
        desde,
        hasta,
        ...(cliente && { cliente })
    };
    
    await loadOrders(filters);
}