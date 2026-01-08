import { getAllProducts, updateProductStock } from "../api.js";


const AdminProductsScreen = {
  
 
  after_render: async () => {
    document.querySelectorAll(".restock-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const productId = btn.dataset.id;  // ✅
        console.log("Restocking product:", productId);

        const restockQty = prompt(
          "Enter stock change (e.g., 100 to restock, -2 to reduce):",
          "100"
        );

        if (restockQty && !isNaN(restockQty)) {
          const result = await updateProductStock(productId, Number(restockQty));

          if (result.error) {
            alert("❌ Failed to update stock: " + result.error);
          } else {
            alert("✅ Stock updated successfully!");
            document.location.reload();
          }
        }
      });
    });
  },


  render: async () => {
    const { products, categories, error } = await getAllProducts();
   console.log("✅ products from API:", products);
   console.log("✅ categories from API:", categories);
    if (error) {
      return `<div class="error">${error}</div>`;
    }


    // 🔹 Group stock count per category
    const categoryStock = categories.map((c) => {
      const stock = products
        .filter((p) => String(p.category?._id) === String(c._id))
        .reduce((acc, p) => acc + p.countInStock, 0);

      return { name: c.name, stock };
    });

    return `
      <div class="admin-products">
        <h2>All Products</h2>

        <!-- Stock Breakdown Per Category -->
        <div class="category-stock">
          <h3>Stock by Category</h3>
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>Total Stock</th>
              </tr>
            </thead>
            <tbody>
              ${
                categoryStock.length === 0
                  ? `<tr><td colspan="2">No Categories Found</td></tr>`
                  : categoryStock
                      .map(
                        (c) => `
                          <tr>
                            <td>${c.name}</td>
                            <td>${c.stock}</td>
                          </tr>
                        `
                      )
                      .join("")
              }
            </tbody>
          </table>
        </div>

        <!-- Products Table -->
        <h3>Product List</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th>PRICE</th>
              <th>CATEGORY</th>
              <th>AVAILABLE STOCK</th>
            </tr>
          </thead>
          <tbody>
            ${
              products.length === 0
                ? `<tr><td colspan="5">No Products Found</td></tr>`
                : products
                    .map(
                      (product) => `
                        <tr>
                          <td>${product._id}</td>
                          <td>${product.name}</td>
                          <td>$${product.price.toFixed(2)}</td>
                          <td>${product.category?.name || "Uncategorized"}</td>
                          <td class="stock-cell">
                            ${
                              product.countInStock > 0
                                ? product.countInStock
                                : `<span class="admin-stock-alert">⚠️ Out of Stock</span>`
                            }
                          </td>
                           <td>
                            <button class="restock-btn" data-id="${product._id}">Restock</button>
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

export default AdminProductsScreen;
