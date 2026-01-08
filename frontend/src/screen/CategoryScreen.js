import axios from "axios";
import { parseRequestUrl } from "../util";
import { Rating } from "../components/Rating";


const CategoryScreen = {
  render: async () => {
    try {
      const { _id: categoryId } = parseRequestUrl(); 

      const response = await axios.get("http://localhost:3000/api/products", {
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response || response.status !== 200) {
        return `<div>Error in getting data</div>`;
      }

      const shopItemsData = response.data;
     
      let categoryName = categoryId;
      try {
        const categoryRes = await axios.get(`http://localhost:3000/api/categories/${categoryId}`);
        categoryName = categoryRes.data?.name || categoryId;
      } catch (err) {
        // fallback: use categoryId if fetch fails
        categoryName = categoryId;
      }

      const filteredProducts = shopItemsData.filter(
        item => item.category === categoryId 
      );

      if (!filteredProducts.length) {
        return `<div>No products found in this category.</div>`;
      }

      return `
        <section id="shop-product1">
         <h2>${categoryName.toUpperCase()} Products</h2>
         <div class="pro-container">
            ${filteredProducts.map(x => {
              const { _id, name, price, img, rating, numReviews } = x;
              return `
                <div class="pro">
                  <img src="${img}" alt="${name}" onclick="location.hash='/sproduct/${_id}'" />
                  <div class="des">
                    <span>palum</span>
                    <h5>${name}</h5>
                    <div class="star">
                      ${Rating.render({ value: rating, text: `${numReviews} reviews` })}
                    </div>
                    <h4>$${price}</h4>
                  </div>
                  <a href="#/cart/${_id}">
                    <i class="fa-solid fa-shopping-cart cart"></i>
                  </a>
                </div>
              `;
            }).join("")}
          </div>
        </section>
      `;
    } catch (error) {
      return `<div>Error: ${error.message}</div>`;
    }
  }
};

export default CategoryScreen;
