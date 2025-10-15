const UI = {
    renderProductsForOrder(products) {
        const productListDiv = document.getElementById('productList');
        productListDiv.innerHTML = '';
        if (!products || products.length === 0) {
            productListDiv.innerHTML = '<p>No hay productos disponibles.</p>';
            return;
        }
        products.forEach(product => {
            const productItem = document.createElement('div');
            productItem.className = 'product-item';
            productItem.dataset.productId = product.id;
            productItem.innerHTML = `
                <input type="checkbox" id="product-${product.id}" name="product" value="${product.id}">
                <label for="product-${product.id}">${product.nombre} - $${parseFloat(product.precio).toFixed(2)} (Stock: ${product.stock})</label>
                <input type="number" class="quantity-input" min="1" max="${product.stock}" value="1" disabled>
            `;
            const checkbox = productItem.querySelector('input[type="checkbox"]');
            const quantityInput = productItem.querySelector('.quantity-input');
            checkbox.addEventListener('change', () => {
                quantityInput.disabled = !checkbox.checked;
            });
            productListDiv.appendChild(productItem);
        });
    },

    renderManageableProducts(products) {
        const listDiv = document.getElementById('manageableProductList');
        listDiv.innerHTML = '';
        if (!products || products.length === 0) {
            listDiv.innerHTML = '<p>No hay productos para mostrar.</p>';
            return;
        }
        const table = document.createElement('table');
        table.className = 'product-table';
        table.innerHTML = `<thead>...</thead><tbody></tbody>`;
        const tbody = table.querySelector('tbody');
        products.forEach(product => {
            const tr = document.createElement('tr');
            tr.dataset.product = JSON.stringify(product);
            tr.innerHTML = `
                <td>${product.id}</td>
                <td>${product.nombre}</td>
                <td>$${parseFloat(product.precio).toFixed(2)}</td>
                <td>${product.stock}</td>
                <td class="product-actions">
                    <button class="icon-btn edit-btn" title="Editar">✏️</button>
                    <button class="icon-btn delete-btn" title="Eliminar">❌</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
        listDiv.appendChild(table);
    },

    renderClients(clients) {
        const clientListDiv = document.getElementById('clientList');
        clientListDiv.innerHTML = '';
        if (clients.length === 0) {
            clientListDiv.innerHTML = '<p>No hay clientes registrados.</p>';
            return;
        }
        const ul = document.createElement('ul');
        ul.className = 'client-list';
        clients.forEach(client => {
            const li = document.createElement('li');
            li.dataset.client = JSON.stringify(client);
            li.innerHTML = `
                <div class="client-info">
                    <strong>ID: ${client.id}</strong> - ${client.nombre} <span>(${client.email})</span>
                </div>
                <div class="client-actions">
                    <button class="icon-btn edit-btn" title="Editar">✏️</button>
                    <button class="icon-btn delete-btn" title="Eliminar">❌</button>
                </div>
            `;
            ul.appendChild(li);
        });
        clientListDiv.appendChild(ul);
    },

    renderOrders(orders) {
        const orderList = document.getElementById('orderList');
        orderList.innerHTML = '';

        if (orders.length === 0) {
            orderList.innerHTML = '<p>No hay pedidos para mostrar.</p>';
            return;
        }

        orders.forEach(order => {
            const orderCard = document.createElement('div');
            orderCard.className = 'order-card';
            orderCard.dataset.order = JSON.stringify(order);
            const itemsHtml = order.items.map(item => `
                <li>
                    ${item.cantidad} x ${item.Producto.nombre} - $${parseFloat(item.subtotal).toFixed(2)}
                </li>
            `).join('');

            const statusClass = `status-${order.estado.toLowerCase()}`;
            orderCard.innerHTML = `
                <div class="order-header">
                    <h3>Pedido #${order.id}</h3>
                    <div class="order-status-container">
                        <span class="order-status ${statusClass}">${order.estado}</span>
                        <div class="order-actions">
                            <button class="icon-btn update-status-btn" title="Actualizar Estado">🔄</button>
                            <button class="icon-btn delete-order-btn" title="Eliminar Pedido">❌</button>
                        </div>
                    </div>
                </div>
                <div class="order-body">
                    <p><strong>Cliente:</strong> ${order.Cliente.nombre} (ID: ${order.clienteId})</p>
                    <p><strong>Fecha:</strong> ${order.fecha}</p>
                    <p><strong>Items:</strong></p>
                    <ul>
                        ${itemsHtml}
                    </ul>
                </div>
                <div class="order-footer">
                    <strong>Total: $${parseFloat(order.total).toFixed(2)}</strong>
                </div>
            `;
            orderList.appendChild(orderCard);
        });
    },

    showMessage(text, type = 'error') {
        const messageDiv = document.getElementById('mensaje');
        messageDiv.textContent = text;
        messageDiv.className = `mensaje ${type === 'error' ? 'mensaje-error' : 'mensaje-exito'}`;
        const duration = type === 'success' ? 2000 : 5000;
        setTimeout(() => {
            messageDiv.textContent = '';
            messageDiv.className = 'mensaje';
        }, duration);
    },

    resetProductForm() {
        document.getElementById('productForm').reset();
        document.getElementById('productId').value = '';
        document.getElementById('cancelProductEditBtn').classList.add('hidden');
    },

    showEditForm(client) {
        document.getElementById('editClientForm').classList.remove('hidden');
        document.getElementById('editClientId').value = client.id;
        document.getElementById('editClientName').value = client.nombre;
        document.getElementById('editClientEmail').value = client.email;
    },

    cancelEdit() {
        document.getElementById('editClientForm').classList.add('hidden');
    },

    renderBarriosSelect(barrios) {
        const select = document.getElementById('newClientBarrio');
        select.innerHTML = '<option value="">Sin Barrio</option>';
        
        if (!barrios || barrios.length === 0) {
            return;
        }
        
        barrios.forEach(barrio => {
            const option = document.createElement('option');
            option.value = barrio.id;
            option.textContent = barrio.nombre;
            select.appendChild(option);
        });
    },
};