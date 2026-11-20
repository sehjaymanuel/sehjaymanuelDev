import { getNewInProducts } from "../api.js";
import { Rating } from "../components/Rating.js";
import { apiUrl } from "../config.js";

/**
 * Helper function to extract and format image paths safely.
 */
const getFormattedImageUrl = (rawImg) => {
  const fallback = 'https://via.placeholder.com/300';
  if (!rawImg || typeof rawImg !== 'string') return fallback;

  if (rawImg.startsWith('http://') || rawImg.startsWith('https://')) {
    return rawImg;
  }
  if (rawImg.startsWith('/banners') || rawImg.startsWith('banners')) {
    return rawImg.startsWith('/') ? rawImg : `/${rawImg}`;
  }
  const formattedPath = rawImg.startsWith('/') ? rawImg : `/${rawImg}`;
  return `${apiUrl}${formattedPath}`;
};

export const NewArrivalsScreen = {
  render: async () => {
    const products = await getNewInProducts().catch(() => []);
    const safeProducts = Array.isArray(products) ? products.slice(0, 3) : [];

    return `
      <section id="shop-product1">
        <h2> New Arrivals</h2>
        <p>Explore our latest 3 collection additions</p>
        
        <div class="pro-container">
          ${
            safeProducts.length > 0
              ? safeProducts
                  .map((product) => {
                    // Extract image path (supports array or single string key: product.img or product.image)
                    const rawImgSrc = product.img || product.image;
                    const rawProImg = Array.isArray(rawImgSrc) ? rawImgSrc[0] : rawImgSrc;
                    const fullProImgPath = getFormattedImageUrl(rawProImg);

                    return `
                      <div class="pro">
                        <img src="${fullProImgPath}" 
                             alt="${product.name}" 
                             onclick="location.hash='/sproduct/${product._id}'">
                        <div class="des">
                          <span>Palum</span>
                          <h5>${product.name}</h5>
                          <div class="star">
                            ${Rating.render({
                              value: product.rating || 0,
                              text: `${product.numReviews || 0} reviews`,
                            })}
                          </div>
                          <h4>$${product.price}</h4>
                        </div>
                        <a href="#/cart/${product._id}">
                          <i class="fa-solid fa-shopping-cart cart"></i>
                        </a>
                      </div>
                    `;
                  })
                  .join("")
              : '<p>No new arrival items found.</p>'
          }
        </div>
      </section>
    `;
  },
};