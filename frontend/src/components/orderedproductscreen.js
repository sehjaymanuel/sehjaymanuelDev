import { getMyOrders } from "../api";


const OrderedproductScreen = {
  render: async () => {
    const result = await getMyOrders();
    
    if (result.error) {
      return `
        <div class="error-container">
          <div class="error">Error: ${result.error}</div>
          <button onclick="location.reload()">Try Again</button>
        </div>
      `;
    }

    const ordered = result.data || result;

    return `
      <div class="my-ordered">
        <h2>Order History</h2>
        ${ordered.length === 0 ? `
          <div class="no-ordered">
            <p>No orders found</p>
            <a href="/#/" class="btn">Continue Shopping</a>
          </div>
        ` : `
          <div class="ordered-list">
            ${ordered.map(orderedItem => `
              <div class="ordered-card">
                <div class="ordered-header">
                  <div class="ordered-info">
                    <h3>Order #${orderedItem._id.substring(0, 8)}</h3>
                    <p>Date: ${new Date(orderedItem.createdAt).toLocaleDateString()}</p>
                    <p>Total: $${(orderedItem.totalPrice || 0).toFixed(2)}</p>
                  </div>
                  <div class="ordered-status">
                    <span class="status-badge ${orderedItem.paidAt ? 'paid' : 'unpaid'}">
                      ${orderedItem.paidAt ? 'Paid' : 'Unpaid'}
                    </span>
                    <span class="status-badge ${orderedItem.deliveredAt ? 'delivered' : 'pending'}">
                      ${orderedItem.deliveredAt ? 'Delivered' : 'Processing'}
                    </span>
                  </div>
                </div>
                
                <div class="ordered-products">
                  <h4>Ordered Products:</h4>
                  <div class="products-grid">
                    ${orderedItem.orderItems.map(item => `
                      <div class="product-item">
                        <img 
                          src="${item.image || '/images/default-product.png'}" 
                          alt="${item.name}" 
                          class="product-image"
                          onerror="this.src='/images/default-product.png'"
                        />
                        <div class="product-info">
                          <h5>${item.name}</h5>
                          <p>Quantity: ${item.qty}</p>
                          <p>Size: ${item.size}</p>
                          <p>Color: ${item.color}</p>
                          <p>Price: $${(item.price || 0).toFixed(2)} each</p>
                          <p>Subtotal: $${((item.price || 0) * item.qty).toFixed(2)}</p>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                </div>
                
                <div class="ordered-actions">
                  <a href="/#/order/${orderedItem._id}" class="btn-view">View Order Details</a>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;
  },
};

export default OrderedproductScreen;