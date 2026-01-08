import { subscribeNewsletter } from "../api";
import { Rating } from "../components/Rating";
import { hideloading, showloading } from "../util";
import axios from "axios";

export const Firstscreen = {
 

  after_render: async () => {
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

      return `
        <!-- Hero -->
        <section id="hero">
          <h4>Trade in offer</h4>
          <h2>Super value deals</h2>
          <h1>On all products</h1>
          <p>Save more with coupons up to 70% off</p>
          <button onclick="location.hash = '/shop'">Shop Now</button>
        </section>

        <!-- Categories Grid -->
        <section id="categories" class="section p1">
          <h2>Shop by Categories</h2>
          <div class="category-grid">
            ${categories
              .map(
                (cat) => `
              <div class="category-card" onclick="location.hash='/category/${cat._id}'">
                <img src="${cat.image}" alt="${cat.name}">
                <h4>${cat.name}</h4>
                <p>${cat.description}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </section>

        <!-- Products Grid -->
        <section id="shop-product1" class="section p1">
          <h2>New Arrival</h2>
          <p>Top Collection New Modern Design</p>
          <div class="pro-grid">
            ${products
              .map(
                (product) => `
              <div class="pro">
                <img src="${product.img}" alt="${product.name}" onclick="location.hash='/sproduct/${product._id}'">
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
                <a href="#/cart/${product._id}">
                  <i class="fa-solid fa-shopping-cart cart"></i>
                </a>
              </div>
            `
              )
              .join("")}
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
