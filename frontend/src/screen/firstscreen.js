import {  getNewInProducts, subscribeNewsletter } from "../api.js";
import { Rating } from "../components/Rating.js";
import { apiUrl } from "../config.js";
import { hideloading, showloading } from "../util.js";
import axios from "axios";

export const Firstscreen = {
 

  after_render: async () => {

    // ✅ 1. Populate and Initialize the Hero Swiper Slider
    const heroWrapper = document.getElementById('hero-swiper-wrapper');
    if (heroWrapper) {
      // Local frontend banner assets
      const bannerSlides = [
        { image: 'banners/group.webp', buttonText: 'Shop Now', link: '/shop' },
        { image: 'banners/soft.webp', buttonText: 'Explore More', link: '/shop' },
        { image: 'banners/green.webp', buttonText: 'Grab Deal', link: '/shop' },
        { image: 'banners/boys.webp', buttonText: 'Shop Now', link: '/shop' },
        { image: 'banners/two.webp', buttonText: 'Shop Now', link: '/shop' }
      ];

      // Map and inject the slides into the wrapper
      heroWrapper.innerHTML = bannerSlides.map((slide) => {
        return `
          <div class="swiper-slide hero-slide" style="background-image: url('${slide.image}');">
            <div class="hero-content">
              <button onclick="location.hash = '${slide.link}'">${slide.buttonText}</button>
            </div>
          </div>
        `;
      }).join("");

      // Initialize Swiper specifically for the hero section
      new Swiper("#heroSwiper", {
        loop: true,
        effect: "fade",
        fadeEffect: {
          crossFade: true
        },
        autoplay: {
          delay: 5000,
          disableOnInteraction: false,
        },
        navigation: {
          nextEl: ".hero-swiper-next",
          prevEl: ".hero-swiper-prev",
        },
        pagination: {
          el: ".hero-swiper-pagination",
          clickable: true,
        },
      });
    }


    // ✅ Newsletter form
    const form = document.getElementById("newsletter-form");
    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const emailInput = document.getElementById("newsletter-email");
        const email = emailInput.value.trim();

        if (!email || !email.includes("@")) {
          alert("Please enter a valid email address.");
          return;
        }

        const submitBtn = form.querySelector("button[type='submit']");
        submitBtn.disabled = true;
        submitBtn.textContent = "Submitting...";

        try {
          const res = await subscribeNewsletter(email);
          alert(`✅ ${res.message}`);
          form.reset();
        } catch (err) {
          alert(`❌ ${err.message}`);
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = "Subscribe";
        }
      });
    }
  },

 
  render: async () => {
    showloading();
    try {
      const [categoryRes, productRes, newInProducts] = await Promise.all([
        axios.get(`${apiUrl}/api/categories`).catch(() => ({ data: [] })),
        axios.get(`${apiUrl}/api/products`).catch(() => ({ data: [] })),
        getNewInProducts(),
      ]);

      hideloading();

      const categories = Array.isArray(categoryRes.data) ? categoryRes.data : [];
      const products = Array.isArray(productRes.data) ? productRes.data.slice(0, 10) : [];
      const safeNewInProducts = Array.isArray(newInProducts) ? newInProducts : [];
      /*
      // ✅ Fetch categories
      const categoryRes = await axios.get("http://localhost:3000/api/categories", {
        headers: { "Content-Type": "application/json" },
      });

      // ✅ Fetch products
      const productRes = await axios.get("http://localhost:3000/api/products", {
        headers: { "Content-Type": "application/json" },
      });
 
 
       hideloading();

        const categories = categoryRes.data;
      const products = productRes.data.slice(0, 10);
     */

      
      return `
        <!-- Hero -->
        
      <!-- One Single Unified Slider Section -->
        <section id="hero" class="section-p1" >
          <!-- Unique ID 'heroSwiper' prevents any JavaScript collision -->
          <div class="swiper" id="heroSwiper">
            <div class="swiper-wrapper" id="hero-swiper-wrapper">
              <!-- Dynamic slides inject here -->
            </div>
            
            <!-- Isolated Swiper Navigation Controls -->
            <div class="swiper-button-next hero-swiper-next"></div>
            <div class="swiper-button-prev hero-swiper-prev"></div>
            <div class="swiper-pagination hero-swiper-pagination"></div>
          </div>
        </section>


        <!-- Categories Grid -->
        <section id="categories" class="section p1">
          <h2>Shop by Categories</h2>
          <div class="category-grid">
           ${categories
              .map((cat) => {
                // --- Safe Category Image Parsing ---
                const rawCatImg = Array.isArray(cat.image) ? cat.image[0] : cat.image;
                let fullCatImgPath = 'https://via.placeholder.com/300'; // Default backup
                
                /*if (rawCatImg && typeof rawCatImg === 'string') {
                  fullCatImgPath = rawCatImg.startsWith('http') ? rawCatImg : `${apiUrl}${rawCatImg}`;
                }*/

  

if (rawCatImg && typeof rawCatImg === 'string') {
  // If it starts with 'http', use it directly
  if (rawCatImg.startsWith('http')) {
    fullCatImgPath = rawCatImg;
  } 
  // ⚡ NEW: If it points to your local frontend '/banners' folder, do NOT add backend apiUrl
  else if (rawCatImg.startsWith('/banners') || rawCatImg.startsWith('banners')) {
    fullCatImgPath = rawCatImg; // Keeps it relative to the frontend (e.g., /banners/catshirt.jpg)
  } 
  // Fallback: Append apiUrl for actual backend upload images
  else {
    fullCatImgPath = `${apiUrl}${rawCatImg}`;
  }
}

                return `
                  <div class="category-card" onclick="location.hash='/category/${cat._id}'">
                    <img src="${fullCatImgPath}" alt="${cat.name}">
                    <h4>${cat.name}</h4>
                    <p>${cat.description}</p>
                  </div>
                `;
              })
              .join("")}
          </div>
        </section>


        <!-- Products Grid -->
        <section id="shop-product1" class="section p1">
          <h2>Featured Products</h2>
          <p>Top Collection New Modern Design</p>
          <div class="pro-container">
           ${products
              .map((product) => {
                // --- Safe Product Image Parsing ---
                const rawProImg = Array.isArray(product.img) ? product.img[0] : product.img;
                let fullProImgPath = 'https://via.placeholder.com/300'; // Default backup
                
                if (rawProImg && typeof rawProImg === 'string') {
                  fullProImgPath = rawProImg.startsWith('http://') ? rawProImg : `${apiUrl}${rawProImg}`;
                  
                  console.log("Full Image URL:", fullProImgPath); // 👈 Add this temporarily
                }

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
                          value: product.rating,
                          text: `${product.numReviews} reviews`,
                        })}
                      </div>
                      <h4>$${product.price}</h4>
                    </div>
                    <a href="#/sproduct/${product._id}">
                      <i class="fa-solid fa-shopping-cart cart"></i>
                    </a>
                  </div>
                `;
              })
              .join("")}
          </div>
        </section>

        <!-- New Arrivals Grid -->
<section id="shop-product1" >
  <h2>New Arrivals</h2>
  <p>Check out our latest arrivals sorted by release time</p>
  <div class="pro-container">
    ${
      safeNewInProducts.length > 0
      //.slice(0, 1) restricts the initial render on the home screen to strictly 1 products. if u want to display all new products remove .slice(0, 1)
        ? safeNewInProducts.slice(0, 1).map((product) => {
            const rawProImg = Array.isArray(product.img) ? product.img[0] : product.img;
            
            // Helper logic inline for the New Arrivals section
            let fullProImgPath = 'https://via.placeholder.com/300';
            if (rawProImg && typeof rawProImg === 'string') {
              if (rawProImg.startsWith('http://') || rawProImg.startsWith('https://')) {
                fullProImgPath = rawProImg;
              } else if (rawProImg.startsWith('/banners') || rawProImg.startsWith('banners')) {
                fullProImgPath = rawProImg.startsWith('/') ? rawProImg : `/${rawProImg}`;
              } else {
                const formattedPath = rawProImg.startsWith('/') ? rawProImg : `/${rawProImg}`;
                fullProImgPath = `${apiUrl}${formattedPath}`;
              }
            }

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
                <a href="#/sproduct/${product._id}">
                  <i class="fa-solid fa-shopping-cart cart"></i>
                </a>
              </div>
            `;
          }).join("")
        : '<p>No new arrival items found.</p>'
    }
  </div>
  <!-- View All Button -->
          <div style="text-align: center; margin-top: 25px;">
            <button onclick="location.hash='/newin'" class="normal">
              View All New Arrivals
            </button>
          </div>
</section>
        
         <!-- Newsletter -->
        <section id="newsletter" class="section p1">
          <div class="newsletter-container">
            <h2>Subscribe to our Newsletter</h2>
            <p>Be the first to know about new arrivals and exclusive offers.</p>
            <form id="newsletter-form" class="newsletter-form">
              <input 
                type="email" 
                id="newsletter-email" 
                placeholder="Enter your email" 
                required 
              />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </section>
      `;
    } catch (err) {
      hideloading();
      return `<div class="error">Error loading data: ${err.message}</div>`;
    }
  },
};
