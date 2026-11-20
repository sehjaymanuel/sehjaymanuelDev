import { Rating } from "../components/Rating.js";
import { apiUrl } from "../config.js";
import { parseRequestUrl } from "../util.js";
import axios from "axios"; 



const SearchScreen = {
  render: async () => {
    let { _id: keyword } = parseRequestUrl();
    if (!keyword) return '<div>No search keyword provided.</div>';
    keyword = keyword.toLowerCase();

    try {
      const response = await axios.get("http://localhost:3000/api/products", {
        headers: { 'Content-Type': 'application/json' },
      });

      const shopItemsData = response.data;  

      const filteredProducts = shopItemsData.filter(item =>
        item.name.toLowerCase().includes(keyword) ||
        item.category.toLowerCase().includes(keyword) ||
        item.desc.toLowerCase().includes(keyword)
      );

      if (!filteredProducts.length) {
        return `<div>No products found for "<strong>${keyword}</strong>".</div>`;
      }

      return `
      <section id="shop-product1">
        <h2>Search Results for "<span style="color:#088178">${keyword}</span>"</h2>
        <div class="pro-container">
            ${filteredProducts.map(x => {
              const { _id, name, price, img, rating, numReviews } = x;
              const rawImg = Array.isArray(img) ? img[0] : img;
              const fullImgPath = rawImg.startsWith('http') ? rawImg : `${apiUrl}${rawImg}`;
              return `
                <div class="pro">
                <img src="${fullImgPath}" 
                  alt="${name}" 
                   onclick="location.hash='/sproduct/${_id}'">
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
  

    
  },

  after_render: async () => {}
   
};

export default SearchScreen;
