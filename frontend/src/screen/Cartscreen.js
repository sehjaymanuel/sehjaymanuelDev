import { getProduct } from "../api.js";
import { apiUrl } from "../config.js";
import { getCartItems, setCartItems } from "../localStorage.js";
import { notifyCartUpdated, parseRequestUrl, rerender } from "../util.js";

const addToCart = (item, forceUpdate = false) => {
  let cartItems = getCartItems();
  const existItem = cartItems.find(x => x.product === item.product && x.size === item.size && x.color === item.color);
  
  if (existItem) {
    if (forceUpdate) {
      cartItems = cartItems.map(x => 
        x.product === existItem.product && x.size === existItem.size  && 
        x.color === existItem.color ? item : x
      );
    }
  } else {
    cartItems = [...cartItems, item];
  }

  setCartItems(cartItems);
   notifyCartUpdated();

  if (forceUpdate) {
    rerender(Cartscreen);
  }
};


const removeFromCart = (productId, size, color) => {
  setCartItems(getCartItems().filter(x => 
    !(x.product === productId && x.size === size  && x.color === color)
  ));

  const request = parseRequestUrl();
  if (request._id === productId) {
    document.location.hash = '/cart'; // Redirect if viewing the deleted item
  } else {
    rerender(Cartscreen); // Otherwise, re-render
  }
};


const Cartscreen = {
  after_render: () => {
       document.addEventListener("change", (e) => {
      if (e.target.classList.contains("qty-select")) {
        const { product, size, color } = e.target.dataset;
        const item = getCartItems().find(x => 
          x.product === product && x.size === size && x.color === color
        );
        if (item) addToCart({ ...item, qty: Number(e.target.value) }, true);
      }
    });

    document.addEventListener("click", (e) => {
      if (e.target.classList.contains("delete-button")) {
        removeFromCart(e.target.dataset.product, e.target.dataset.size, e.target.dataset.color);
      }
    });
    
     document.getElementById("checkout-button").addEventListener("click", () => {
       document.location.hash = '/signin';
     });


    
  },

  render: async () => {
    const request = parseRequestUrl();
    if (request._id) {
      const product = await getProduct({ _id: request._id });
      if (!product || product.error) {
    return `<div>Product not found.</div>`;
  }
 
  // DETERMINE THE IMAGE PATH
  const rawImage = request.image || (Array.isArray(product.img) ? product.img[0] : product.img);
  const fullImagePath = rawImage.startsWith('http') ? rawImage : `${apiUrl}${rawImage}`;



      addToCart({
        product: product._id,
        name: product.name,
        price: product.price,
        countInStock: product.countInStock,
        qty: request.qty ? Number(request.qty) : 1,
        size: request.size,
        color: request.color || "Default",
        image: fullImagePath // Store the FULL path in the cart

      });
    }

    const cartItems = getCartItems();

   
    
    const cartItemsHtml =  cartItems.length === 0
                ? '<div>Cart is empty. <a href="#/">Go Shopping</a></div>'
                : cartItems.map(
                      (item) => `
                    <li>
                      <div class="cart-image">
                        <img src="${item.image}" alt="${item.name}" />
                      </div>
                      <div class="cart-name">
                        <div>
                          <a href="#/sproduct/${item.product}">
                             ${item.name} (${item.size})${item.color && item.color !== 'Default' ? `- ${item.color}` : ''}
                          </a>
                        </div>
                        <div>
                          Qty:
                         <select class="qty-select" data-product="${item.product}" data-size="${item.size}"data-color="${item.color}">
                           ${Array.from({ length: item.countInStock }, (_, i) => {
                              const value = i + 1;
                             const selected = value === item.qty ? 'selected' : '';
                            return `<option value="${value}" ${selected}>${value}</option>`;
                            }).join("")}
                           </select>
                           <button type="button" class="delete-button" 
                             data-product="${item.product}" 
                             data-size="${item.size}"
                             data-color="${item.color}">
                             Delete
                           </button>
                        </div>
                      </div>
                      <div class="cart-price">
                      $${item.price}
                      </div>
                    </li>
                  `
                    )
                    .join("");
          

        
    return `
      <div class="content cart">
        <div class="cart-list">
          <ul class="cart-list-container">
            <li>
              <h3>Shopping Cart</h3>
              <div>Price</div>
            </li>
            ${cartItemsHtml }
          </ul>
        </div>

        <div class="cart-action">
          <h3>
            Subtotal (${cartItems.reduce((a, c) => a + c.qty, 0)} items):
            $${cartItems.reduce((a, c) => a + c.price * c.qty, 0)}
          </h3>
          <button id="checkout-button" class="primary fw">
            Proceed to Checkout
          </button>
        </div>
      </div>
    `;
 }
};

export default Cartscreen;
