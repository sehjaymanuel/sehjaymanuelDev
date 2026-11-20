//one form order summary better than the placeorder to order screen technique

import { createOrder, getOrder, getPaystackKey, onPaymentSuccess } from "../api";
import CheckoutSteps from "../components/checkoutsteps";
import { apiUrl } from "../config";
import { cleanCart, getCartItems, getPayment, getShipping, getUserInfo } from "../localStorage";
import { hideloading, showloading, showMessage } from "../util";
import OrderScreen, { addPaystackSdk } from "./OrderScreen";



const convertCartToOrder = () => {
  const orderItems = getCartItems();
  if (!orderItems || orderItems.length === 0) {
    document.location.hash = '/cart';
    return null;
  }
  
  const shipping = getShipping();
  if (!shipping || !shipping.address) {
    document.location.hash = '/shipping';
    return null;
  }
  
  const payment = getPayment();
  if (!payment || !payment.paymentMethod) {
    document.location.hash = '/payment';
    return null;
  }


    
  const itemsCount = orderItems.reduce((a, c) => a + c.qty, 0);
  const itemsPrice = orderItems.reduce((a, c) => a + c.price * c.qty, 0);
  const shippingPrice = itemsPrice > 100 ? 0 : 10;
  const taxPrice = Math.round(0.15 * itemsPrice * 100) / 100;
  const totalPrice = itemsPrice + shippingPrice + taxPrice;

  return {
    orderItems,
    shipping,
    payment,
    itemsCount,
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
  };
};

// --- PAYSTACK UTILITY (Internal) ---
/*let cachedKey = null;
let paystackLoaded = false;

const addPaystackSdk = async (totalPrice, email, orderId) => {
  try {
    if (!cachedKey) cachedKey = await getPaystackKey();
    
    if (!paystackLoaded) {
      const script = document.createElement("script");
      script.src = "https://js.paystack.co/v2/inline.js";
      script.async = true;
      script.onload = () => {
        paystackLoaded = true;
        executePaystack(cachedKey, totalPrice, email, orderId);
      };
      document.body.appendChild(script);
    } else {
      executePaystack(cachedKey, totalPrice, email, orderId);
    }
  } catch (err) {
    hideloading();
    showMessage("Payment initialization failed.");
  }
};

const executePaystack = (publicKey, totalPrice, email, orderId) => {
  const handler = PaystackPop.setup({
    key: publicKey,
    email: email,
    amount: Math.round(totalPrice * 100),
    currency: "NGN",
    onSuccess: async (response) => {
      showloading();
      const ok = await onPaymentSuccess(response.reference, orderId);
      hideloading();
      if (ok) window.location.hash = "/thankyou";
      else showMessage("Verification failed. Please contact support.");
    },
    onClose: () => {
      hideloading();
      showMessage("Payment cancelled.");
    },
  });
  handler.openIframe();
};
*/

// --- SCREEN OBJECT ---
const placedorderedscreen = {
  after_render: async () => {
    const btn = document.getElementById("placeorder-button");
    if (!btn) return;

    btn.addEventListener('click', async () => {
      const order = convertCartToOrder();
      if (!order) return;

      showloading();
      const data = await createOrder(order);

      if (data.error) {
        hideloading();
        showMessage(data.error);
      } else {
        cleanCart();
        const orderId = data.order._id;

        // 1. Fetch the official order data from server
        const orderData = await getOrder(orderId);

        // 2. RE-RENDER: Instantly switch the UI to the Order Screen view
        document.getElementById("main-container").innerHTML = 
          await OrderScreen.render(orderData);
        
        // 3. ATTACH: Run the OrderScreen scripts (so buttons work if payment fails)
        await OrderScreen.after_render(orderData);

        // 4. AUTO-PAY: Launch Paystack immediately
        await addPaystackSdk(
          orderData.totalPrice, 
          orderData.shipping.email || orderData.user.email, 
          orderData._id
        );
      }
    });
  },

  render: () => {
    // Keep your existing render code for the initial checkout summary here...
    const orderItems = getCartItems();
    const user = getUserInfo();
    const shipping = getShipping();
    const payment = getPayment();
    const itemsCount = orderItems.reduce((a, c) => a + c.qty, 0);
    const itemsPrice = orderItems.reduce((a, c) => a + c.price * c.qty, 0);
    const shippingPrice = itemsPrice > 100 ? 0 : 10;
    const taxPrice = Math.round(0.15 * itemsPrice * 100) / 100;
    const totalPrice = itemsPrice + shippingPrice + taxPrice;

    if (!orderItems.length || !shipping.address || !payment.paymentMethod) {
      return '<div>Redirecting...</div>';
    }

    return `
      <div>
        ${CheckoutSteps.render({
          step1: true,
          step2: true,
          step3: true,
          step4: true,
        })}
        <div class="order">
          <div class="order-info">
           <div>
              <h2>Shipping</h2>
              <div>
                <strong>${shipping.name || user.name}</strong><br/>
                Email: ${shipping.email || user.email}<br/>
                Phone: ${shipping.phone}<br/>
                ${shipping.address}, ${shipping.city}, ${shipping.postalCode}, ${shipping.country}
              </div>
            </div>
            <div>
              <h2>Payment</h2>
              <div>Payment Method: ${payment.paymentMethod}</div>
            </div>
            <div>
              <ul class="cart-list-container">
                <li>
                  <h2>Shopping Cart</h2>
                  <div><strong>Price</strong></div>
                </li>
                ${orderItems
                  .map(
                    (item) => `
                      <li>
                        <div class="cart-image">
                         <img src="${item.image.startsWith('http') ? item.image : `${apiUrl}${item.image}`}" alt="${item.name}" />
                        </div>
                        <div class="cart-name">
                          <div>
                            <a href="#/sproduct/${item.product}">${item.name}(${item.size})${item.color ? `- ${item.color}` : ''}</a>
                          </div>
                          
                          <div>Qty: ${item.qty}</div>
                         
                        </div>
                        <div class="cart-price">$${item.price}</div>
                      </li>
                    `
                  )
                  .join("")}
              </ul>
            </div>
          </div>
          <div class="order-action">
            <ul>
              <li><h2>Order Summary</h2></li>
              <li><div>Items:</div><div>${itemsCount}</div></li>
              <li><div>Price:</div><div>$${itemsPrice.toFixed(2)}</div></li>
              <li><div>Shipping:</div><div>$${shippingPrice.toFixed(2)}</div></li>
              <li><div>Tax:</div><div>$${taxPrice.toFixed(2)}</div></li>
              <li class="total"><div><strong>Total:</strong></div><div><strong>$${totalPrice.toFixed(2)}</strong></div></li>
              <li>
                <button id="placeorder-button" class="primary fw">Place Order</button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    `;
  },
};

export default placedorderedscreen;
