/*import { hideloading, parseRequestUrl, showloading } from "../utils.js";
import { getProduct } from "../api.js";
import { Rating } from "../components/Rating.js";
import { saveViewedProduct } from "../localStorage.js";
*/

import { getProduct } from "../api";
import { Rating } from "../components/Rating";
import { apiUrl } from "../config";
import { saveViewedProduct } from "../localStorage";
import { hideloading, parseRequestUrl, showloading } from "../util";

const productscreen = {
 after_render: () => {
  const request = parseRequestUrl();
  const addButton = document.querySelector(".add-button");
  const sizeSelect = document.querySelector("select");
  const qtyInput = document.getElementById("qty-select");


  /*// Select elements
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".lightbox .close");

   // When clicking on any main swiper image → open lightbox
    document.querySelectorAll(".mySwiper img").forEach(img => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
  });
   });

  // Close when clicking X
   closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
    });

   // Close when clicking outside image
    lightbox.addEventListener("click", e => {
     if (e.target === lightbox) {
    lightbox.style.display = "none";
     }
    });*/
    let lightboxSwiper;

// Open lightbox and jump to clicked image
document.querySelectorAll(".mySwiper img").forEach((img, index) => {
  img.addEventListener("click", () => {
    document.getElementById("lightbox").style.display = "flex";

    // Initialize or re-init Swiper
    if (!lightboxSwiper) {
      lightboxSwiper = new Swiper(".lightbox-swiper", {
        loop: true,
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
      });
    }

    // Jump to the clicked image in the fullscreen swiper
    lightboxSwiper.slideToLoop(index);
  });
});

// Close button
document.querySelector(".lightbox .close").addEventListener("click", () => {
  document.getElementById("lightbox").style.display = "none";
});




//With the default value, the rest of your "Add to Cart" function can still run smoothly because the variable is already filled with a safe value.
  let selectedColor = "Default"; 

// Grab the first image from the Swiper as the default starting image
const firstSwiperImg = document.querySelector('.mySwiper img');
let selectedImage = firstSwiperImg ? firstSwiperImg.src : "";



  // Initialize Swiper
  const swiper = new Swiper('.mySwiper', {
    direction: 'horizontal',
    loop: true,
    slidesPerView: 1,
    spaceBetween: 10,
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
  });

  const colorOptions = document.querySelectorAll('.color-option');
  const smallImages = document.querySelectorAll('.small-img-col img');

  // Handle color selection
  colorOptions.forEach((option) => {
    option.addEventListener('click', () => {
      colorOptions.forEach(opt => opt.classList.remove('active'));
      option.classList.add('active');

      selectedColor = option.dataset.color;

      // Find matching thumbnail for this color
      const matchThumb = Array.from(smallImages).find(img => 
        img.parentElement.dataset.color === selectedColor
      );
      if (matchThumb) {
        selectedImage = matchThumb.src;
        swiper.slideTo(Array.from(smallImages).indexOf(matchThumb) + 1);
      }

      const selectedColorElement = document.getElementById('selected-color');
      if (selectedColorElement) {
        selectedColorElement.textContent = selectedColor;
      }
    });
  });

  // Handle thumbnail click
  smallImages.forEach((img, index) => {
    img.addEventListener('click', () => {
      smallImages.forEach(img => img.classList.remove('active'));
      img.classList.add('active');

      selectedColor = img.parentElement.dataset.color || selectedColor;
      selectedImage = img.src; // store the clicked image

      const selectedColorElement = document.getElementById('selected-color');
      if (selectedColorElement && selectedColor) {
        selectedColorElement.textContent = selectedColor;
      }

      colorOptions.forEach(opt => {
        opt.classList.toggle('active', opt.dataset.color === selectedColor);
      });

      swiper.slideTo(index + 1);
    });
  });

  // Default selection
    if (colorOptions.length > 0) {
    colorOptions[0].classList.add('active');
    selectedColor = colorOptions[0].dataset.color;
    

    // Match first thumbnail for default
    const defaultThumb = Array.from(smallImages).find(img =>
      img.parentElement.dataset.color === selectedColor
    );
    if (defaultThumb) {
      selectedImage = defaultThumb.src;
    }
  }

  // 1. Only try to select a default color if they exist
/*if (colorOptions.length > 0) {
    colorOptions[0].classList.add('active');
    selectedColor = colorOptions[0].dataset.color;
} else {
    selectedColor = "Default"; // Fallback for products without colors
}

// 2. Only try to set a default image if small images exist
if (smallImages.length > 0) {
    const defaultThumb = Array.from(smallImages).find(img =>
      img.parentElement.dataset.color === selectedColor
    );
    selectedImage = defaultThumb ? defaultThumb.src : product.img[0];
} else {
    selectedImage = product.img[0]; // Just use the main image if no thumbnails
} */

  // Add to Cart..... const qty = parseInt(qtyInput.value);
  addButton.addEventListener('click', () => {
    const size = sizeSelect.value;
    const qty = qtyInput.value;

    if (size === "Select Size") {
      alert("Please select a size");
      return;
    }
    if (!qty || qty < 1) {
      alert("Please enter valid quantity");
      return;
    }

    const notification = document.createElement('div');
    notification.textContent = '✓ Added to cart successfully!';
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.right = '20px';
    notification.style.background = '#4CAF50';
    notification.style.color = 'white';
    notification.style.padding = '15px';
    notification.style.borderRadius = '5px';
    notification.style.zIndex = '1000';
    document.body.appendChild(notification);

    setTimeout(() => {
      notification.remove();
    }, 3000);

    // Pass image & color to cart
    document.location.hash = `/cart/${request._id}?size=${encodeURIComponent(size)}&qty=${qty}&color=${encodeURIComponent(selectedColor)}&image=${encodeURIComponent(selectedImage)}`;
  });
},


  render: async () => {
    const request = parseRequestUrl();
    showloading();
    const product = await getProduct({ _id: request._id });
    if (product.error) {
      return `<div>${product.error}</div>`;
    }
    hideloading();

    saveViewedProduct({
      _id: product._id,
      name: product.name,
      img: product.img
    });

    const featuredProducts = await getProduct({ start: 5, end: 15 });

    const { _id, name, price, rating, numReviews, desc, countInStock, img, images = [], sizes = [], colors = [] } = product;

    // ✅ FORCE SAFE IMAGE ARRAYS (Prevents spread operator & map loop collapse crashes)
    const safeImgArray = Array.isArray(img) ? img : (img ? [img] : []);

    return `
<div id="lightbox" class="lightbox">
  <span class="close">&times;</span>
  <div class="swiper lightbox-swiper">
    <div class="swiper-wrapper">
     ${[...safeImgArray, ...images].map((imgSrc, index) => {
      if (!imgSrc || typeof imgSrc !== 'string') return '';
    const fullPath = imgSrc.startsWith('http') ? imgSrc : `${apiUrl}${imgSrc}`;
    return `
      <div class="swiper-slide">
        <img src="${fullPath}" alt="Full Image ${index + 1}">
      </div>
    `;
     }).join("")}
    </div>

    <!-- Navigation -->
    <div class="swiper-button-next"></div>
    <div class="swiper-button-prev"></div>
    <div class="swiper-pagination"></div>
   </div>
  </div>


   <section class="section-p1">
    
    <div id="prodetails">
    <div class="single-pro-image">
          <div class="swiper mySwiper">
            <div class="swiper-wrapper">
        ${[...safeImgArray, ...images].map((imgSrc, index) => {
          if (!imgSrc || typeof imgSrc !== 'string') return '';
          // 1. Create the full path right here
          const fullPath = imgSrc.startsWith('http') ? imgSrc : `${apiUrl}${imgSrc}`;
          
          // 2. Use fullPath in the <img> tag
          return `
            <div class="swiper-slide">
              <img src="${fullPath}" alt="${name} - ${colors[index] || 'Default'}" loading="lazy">
            </div>
          `;
        }).join("")}
      </div>
            <div class="swiper-button-next"></div>
            <div class="swiper-button-prev"></div>
            <div class="swiper-pagination"></div>
          </div>



    

         

          <div class="small-img-group">
  ${images.map((imgSrc, index) => {
    if (!imgSrc || typeof imgSrc !== 'string') return '';
    // Combine the Backend URL with the image path from your database
    const fullPath = imgSrc.startsWith('http') ? imgSrc : `${apiUrl}${imgSrc}`;
    
    return `
      <div class="small-img-col" data-color="${colors[index] || ''}">
        <img src="${fullPath}" class="small-img" alt="Thumbnail ${index + 1}">
      </div>
    `;
  }).join("")}
</div>
</div>

        <div class="single-pro-details"> 
          <h6>Home / Clothes</h6>
          <h4>${name}</h4>
          <div class="stock">
            ${countInStock > 0
              ? '<span class="succes"> In stock</span>' 
              : '<span class="error">Unavailable</span>'
            }
          </div>
          <div class="star">
            ${Rating.render({value: rating, text: `${numReviews} reviews`})}
          </div>
          <h2>$${price}</h2>
          
          ${colors.length > 0 ? `
            <div class="color-variants">
              <h5>Color: <span id="selected-color">${colors[0]}</span></h5>
              <div class="color-options">
                ${colors.map(color => `
                  <div class="color-option" data-color="${color}" style="background-color: ${getColorHex(color)}" 
                       title="${color}"></div>
                `).join("")}
              </div>
            </div>
          ` : ''}

          
          
          <select required>
            <option>Select Size</option>
            ${sizes.map(size => 
              `<option value="${size}">${size}</option>`
            ).join('')}
          </select>
          
          <label for="qty-input">Qty:</label>
          <select id="qty-select" class="qty-select" data-product="${_id}">
            ${Array.from({ length: countInStock }, (_, i) => {
              const value = i + 1;
              return `<option value="${value}">${value}</option>`;
            }).join("")}
          </select>

          <button class="add-button" ${countInStock === 0 ? 'disabled title="Out of stock"' : ''}>
            ${countInStock === 0 ? 'Out of Stock' : 'Add To Cart'}
          </button>

          <h4 class="product-description-title">Product Details</h4>
          <span class="product-description">${desc}</span>
        </div>
         </div>
      </section>

   ${featuredProducts.length > 0 ? `
        <section id="shop-product1" class="section p1">
          <h2>Featured Products</h2>
          <p>You might also like these items</p>
          <div class="pro-container">
            ${featuredProducts.map(item => {
              // 1. Extract the clean image path string safely if it's an array
              const cleanFeaturedImg = Array.isArray(item.img) ? item.img[0] : item.img;
              let featuredSrc = 'https://via.placeholder.com/300';
              
              if (cleanFeaturedImg && typeof cleanFeaturedImg === 'string') {
                featuredSrc = cleanFeaturedImg.startsWith('http') ? cleanFeaturedImg : `${apiUrl}${cleanFeaturedImg}`;
              }
              return `
              <div class="pro">
                <img src="${featuredSrc}" 
                       alt="${item.name}"
                  onclick="location.hash='/sproduct/${item._id}'">
                <div class="des">
                  <span>${item.brand || 'Palum'}</span>
                  <h5>${item.name}</h5>
                  <div class="star">
                    ${Rating.render({ 
                      value: item.rating, 
                      text: `${item.numReviews} reviews` 
                    })}
                  </div>
                  <h4>$${item.price}</h4>
                </div>
                <a href="#/cart/${item._id}">
                  <i class="fa-solid fa-shopping-cart cart"></i>
                </a>
              </div>
            `}).join("")}
          </div>
        </section>
      ` : ''} 
    `;
  }
};

//Helper function to get hex color values for common color names
function getColorHex(colorName) {
  const colors = {
    'red': '#ff0000',
    'blue': '#0000ff',
    'green': '#008000',
    'black': '#000000',
    'white': '#ffffff',
    'yellow': '#ffff00',
    'pink': '#ffc0cb',
    'purple': '#800080',
    'orange': '#ffa500',
    'gray': '#808080',
    'brown': '#a52a2a',
    'navy': '#000080',
    'beige': '#f5f5dc',
    'maroon': '#800000',
    'teal': '#008080',
    'olive': '#808000'
  };
  return colors[colorName.toLowerCase()] || '#cccccc';
}

export default productscreen;
//Spread Operator (...). It doesn't care if the array has 1 item or 100 items; it treats them exactly the same.
