import { getNewArrivals } from "../api.js";

 

export const NewArrivalsScreen = {
  render: async () => {
    const products = await getNewArrivals();
    return `
      <h1>🆕 New Arrivals</h1>
      <div class="products">
        ${products
          .map(
            (p) => `
            <div class="product-card">
              <img src="${p.image}" alt="${p.name}" />
              <h3>${p.name}</h3>
              <p>$${p.price}</p>
            </div>
          `
          )
          .join("")}
      </div>
    `;
  },
};
