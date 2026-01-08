import { getViewedProducts } from "../localStorage.js";


const ViewedScreen = {
  render: () => {
    const viewedProducts = getViewedProducts() || [];

    const viewedHtml = viewedProducts.length
      ? `
        <div class="section-title">Recently Viewed</div>
        <div class="viewed-products-list">
          ${viewedProducts
            .map(p => {
              return `
                <a href="#/sproduct/${p._id}" class="account-item">
                  <img src="${p.img}" alt="${p.name}" class="viewed-thumb"/>
                  <span>${p.name}</span>
                  <span class="arrow">&rsaquo;</span>
                </a>
              `;
            }).join('')}
        </div>
      `
      : `<p class="empty-viewed">No products viewed yet.</p>`;

    return `
      <div class="account-screen">
        ${viewedHtml}
      </div>
    `;
  },

  after_render: () => {
    // No click listener needed if you use <a href="#">
  }
};

export default ViewedScreen;
