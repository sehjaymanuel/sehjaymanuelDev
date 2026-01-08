import { getAllStockHistory } from "../api.js";



const AdminStockHistoryScreen = {
  render: async () => {
    const result = await getAllStockHistory();

    if (result.error) {
      return `<div class="error">❌ ${result.error}</div>`;
    }

    return `
      <div class="stock-history">
        <h2>📦 All Stock History</h2>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Product</th>
              <th>Changed By</th>
              <th>Change</th>
              <th>Previous</th>
              <th>New</th>
              <th>Note</th>
            </tr>
          </thead>
          <tbody>
            ${result.data
              .map(
                (entry) => `
                <tr>
                  <td>${new Date(entry.createdAt).toLocaleString()}</td>
                  <td>${entry.product?.name || "Unknown"}</td>
                  <td>${entry.changedBy?.name || "Unknown"}</td>
                  <td>${entry.changeType} (${entry.qtyChange})</td>
                  <td>${entry.previousStock}</td>
                  <td>${entry.newStock}</td>
                  <td>${entry.note || "-"}</td>
                </tr>
              `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  },
};

export default AdminStockHistoryScreen;
