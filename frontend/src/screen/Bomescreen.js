import { getProduct } from "../api.js";
import { Rating } from "../components/Rating.js";
import { apiUrl } from "../config.js";
import { hideloading, showloading } from "../util.js";

export const Homescreen = {
  after_render: () => {
    

    // Sorting
    const sortSelect = document.getElementById("price-sort");
    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        const newSort = e.target.value;
        const query = new URLSearchParams(window.location.hash.split("?")[1]);
        if (newSort === "default") {
          query.delete("sort");
        } else {
          query.set("sort", newSort);
        }
        query.set("page", 1); // reset page on sort
        window.location.hash = `#/shop?${query.toString()}`;
      });
    }

    // Pagination
    document.querySelectorAll(".page-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const newPage = Number(btn.dataset.page);
        if (!newPage || btn.disabled) return;

        const query = new URLSearchParams(window.location.hash.split("?")[1]);
        query.set("page", newPage);
        window.location.hash = `#/shop?${query.toString()}`;
      });
    });
  },

  render: async () => {
    showloading();

    try {
      // Read query params
      const query = new URLSearchParams(window.location.hash.split("?")[1]);
      const sortParam = query.get("sort");
      const page = Number(query.get("page")) || 1;
      const perPage = 5;

      // Fetch all products first
      const allProducts = await getProduct();

      if (allProducts.error) {
        return `<div>${allProducts.error}</div>`;
      }

      // Apply sorting
      let sortedProducts = [...allProducts];
      if (sortParam) {
        sortedProducts.sort((a, b) =>
          sortParam === "desc" ? b.price - a.price : a.price - b.price
        );
      }

      // Pagination math
      const totalProducts = sortedProducts.length;
      const totalPages = Math.ceil(totalProducts / perPage);
      const start = (page - 1) * perPage;
      const end = start + perPage;

      // Slice using your getProduct helper
      const paginatedProducts = sortedProducts.slice(start, end);

      hideloading();

      // Render UI
      return `
        <section id="sort-controls" style="margin: 1rem;">
          <label for="price-sort">Sort by Price:</label>
          <select id="price-sort">
            <option value="default" ${!sortParam ? "selected" : ""}>Default Order</option>
            <option value="asc" ${sortParam === "asc" ? "selected" : ""}>Lowest to Highest</option>
            <option value="desc" ${sortParam === "desc" ? "selected" : ""}>Highest to Lowest</option>
          </select>
        </section>

        <section id="shop-product1">
          <h2>Products</h2>
          <p>Top Collection New Modern Design</p>
          <div class="pro-container">
            ${paginatedProducts
              .map((x) => {
                const { _id, name, price, img, rating, numReviews } = x;
                // 1. Determine the raw path
    const rawImg = Array.isArray(img) ? img[0] : img;
    
   // 2. Build the full path safely with fallback defaults
    let fullImgPath = 'https://via.placeholder.com/300'; // Default placeholder if missing
    
    if (rawImg && typeof rawImg === 'string') {
      fullImgPath = rawImg.startsWith('http://') ? rawImg : `${apiUrl}${rawImg}`;
    }
                return `
                  <div class="pro">
                   <img src="${fullImgPath}" alt="${name}" onclick="location.hash='/sproduct/${_id}'">
                    <div class="des">
                      <span>palum</span>
                      <h5>${name}</h5>
                      <div class="star">
                        ${Rating.render({ value: rating, text: `${numReviews} reviews` })}
                      </div>
                      <h4>$${price}</h4>
                    </div>
                    <a href="#/sproduct/${_id}">
                      <i class="fa-solid fa-shopping-cart cart"></i>
                    </a>
                  </div>
                `;
              })
              .join("")}
          </div>

          <!-- Pagination Controls -->
          <div class="pagination">
            <button class="page-btn prev-btn" data-page="${page - 1}" ${page === 1 ? "disabled" : ""}>⬅ Prev</button>
            
            ${Array.from({ length: totalPages }, (_, i) => `
              <button class="page-btn ${page === i + 1 ? "active" : ""}" data-page="${i + 1}">
                ${i + 1}
              </button>
            `).join("")}
            
            <button class="page-btn next-btn" data-page="${page + 1}" ${page === totalPages ? "disabled" : ""}>Next ➡</button>
          </div>
        </section>
      `;
    } catch (error) {
      return `<div>Error: ${error.message}</div>`;
    }
  },
};
