import { getAllOrders } from "../api.js";


const AdminOrdersScreen = {
  render: async () => {
    const { orders, error } = await getAllOrders();
    if (error) {
      return `<div class="error">${error}</div>`;
    }

    return `
      <div class="admin-orders">
        <h2>All Orders (Admin)</h2>
        <table>
          <thead>
            <tr>
              <th>ORDER ID</th>
              <th>USER</th>
              <th>DATE</th>
              <th>TOTAL</th>
              <th>PAID</th>
              <th>DELIVERED</th>
              <th>ADDRESS</th>
              <th>PHONE</th>
              <th>PRODUCTS</th> <!-- ✅ Added column -->
            </tr>
          </thead>
          <tbody>
            ${
              orders.length === 0
                ? `<tr><td colspan="9">No Orders Found</td></tr>` // ✅ updated colspan
                : orders
                    .map(
                      (order) => `
                        <tr>
                          <td>${order._id}</td>
                          <td>
                            '${order.user?.name || "Unknown"}'<br/>
                            ${order.user?.email || ""}
                          </td>
                          <td>${order.createdAt.substring(0, 10)}</td>
                          <td>$${order.totalPrice.toFixed(2)}</td>
                          <td>${order.paidAt ? order.paidAt.substring(0, 10) : "No"}</td>
                          <td>${order.deliveredAt ? order.deliveredAt.substring(0, 10) : "No"}</td>
                          <td>
                            ${order.shipping?.address || ""}, 
                            ${order.shipping?.city || ""}, 
                            ${order.shipping?.postalCode || ""}, 
                            ${order.shipping?.country || ""}
                          </td>
                          <td>${order.shipping?.phone || "N/A"}</td>
                          <td>
                            ${
                              order.orderItems
                                .map(
                                  (item) => `
                                    <div class="order-item">
                                      <img src="${item.image}" alt="${item.product?.name}" width="40" />
                                      ${item.name || "Unnamed"} (x${item.qty}) - $${item.price}<br/>
                                       <strong>Size:</strong> ${item.size} | 
                                       <strong>Color:</strong> ${item.color}
                                    </div>
                                  `
                                )
                                .join("")
                            }
                          </td>
                        </tr>
                      `
                    )
                    .join("")
            }
          </tbody>
        </table>
      </div>
    `;
  },
};

export default AdminOrdersScreen;
