import axios from "axios";
import { parseRequestUrl } from "../util";
import { Rating } from "../components/Rating";
import { apiUrl } from "../config";


const CategoryScreen = {
  render: async () => {
    try {
      const { _id: categoryId } = parseRequestUrl(); 

      const response = await axios.get(`http://localhost:3000/api/products?category=${categoryId}`, {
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

      //The "Pro" Way: Later, you should update your backend route (/api/products) to use Product.find({ category: req.query.category }). This way, the database only sends the products that belong to that specific category.
          // i am filtering at the fontend because i didnt do it at product backend route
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
              const rawImg = Array.isArray(img) ? img[0] : img;
                  
                  // 2. Build the full path
                  const fullImgPath = rawImg.startsWith('http') ? rawImg : `${apiUrl}${rawImg}`;
              return `
                <div class="pro">
                  <img src="${fullImgPath}" alt="${name}" onclick="location.hash='/sproduct/${_id}'" />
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
