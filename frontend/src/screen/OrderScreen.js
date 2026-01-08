

import { getOrder, getPaystackKey, onPaymentSuccess } from "../api";
import { hideloading, parseRequestUrl, showloading, showMessage } from "../util";

// Add Paystack SDK script dynamically and trigger payment
let cachedKey = null;
let paystackLoaded = false;

const addPaystackSdk = async (totalPrice, email, orderId) => {
  try {
    // ✅ Cache Paystack public key after first fetch
    if (!cachedKey) {
      cachedKey = await getPaystackKey();
    }
    const publicKey = cachedKey;

    // Show processing message right away
    showloading();

    // ✅ Load SDK only once
    if (!paystackLoaded) {
      const script = document.createElement("script");
      script.src = "https://js.paystack.co/v2/inline.js";
      script.async = true;
      script.onload = () => {
        paystackLoaded = true;
        handlePayment(publicKey, totalPrice, email, orderId);
      };
      script.onerror = () => {
        hideloading();
        showMessage("❌ Failed to load Paystack. Please try again.");
      };
      document.body.appendChild(script);
    } else {
      handlePayment(publicKey, totalPrice, email, orderId);
    }
  } catch (err) {
    console.error("Error loading Paystack SDK:", err);
    hideloading();
    showMessage("❌ Unable to initialize Paystack. Please try again later.");
  }
};

// Handle actual payment
const handlePayment = (publicKey, totalPrice, email, orderId) => {
  const handler = PaystackPop.setup({
    key: publicKey,
    email: email,
    amount: totalPrice * 100, // Paystack expects amount in kobo (₦1000 = 100000)
    currency: "NGN",
    onSuccess: async function (response) {
  try {
    const ok = await onPaymentSuccess(response.reference, orderId);
    hideloading();
    if (ok) {
      // Verified successfully
      window.location.hash = "/thankyou";
    } else {
      // Verification failed but payment went through
      showMessage("Payment processed, but verification failed. Please contact support.");
      window.location.hash = "/thankyou";
    }
  } catch (err) {
    console.error("Error in onSuccess:", err);
    showMessage("Payment recorded but failed to update order. Contact support.");
    // Still redirect to Thank You page so user doesn’t get stuck
    
  }
},
  onClose: function () {
    hideloading();
    showMessage("Payment window closed. Transaction not completed.");
  },
});
  handler.openIframe();
};

const OrderScreen = {
  after_render: async () => {
    const request = parseRequestUrl();
    const orderId = request._id; // make sure your router sets this properly
    const order = await getOrder(orderId);

    if (order && !order.isPaid) {
      document.getElementById("paystack-button").addEventListener("click", () => {
        addPaystackSdk(order.totalPrice, order.shipping.email || order.user.email, order._id);
      });
    }
  },

  render: async () => {
    const request = parseRequestUrl();
    const orderId = request._id;
    if (!orderId) {
      return "<div>Order ID not found</div>";
    }

    const order = await getOrder(orderId);
    if (order.error) {
      return `<div>Error: ${order.error}</div>`;
    }

    const {
      _id,
      shipping,
      user,
      payment,
      orderItems,
      itemsPrice,
      taxPrice,
      itemsCount,
      totalPrice,
      shippingPrice,
      isDelivered,
      DeliveredAt,
      isPaid,
      paidAt,
    } = order;

    return `
      <div>
        <h1>Order ${_id}</h1>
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
              ${isDelivered
                ? `<div class="success">Delivered at ${DeliveredAt}</div>`
                : `<div class="error">Not Delivered</div>`}
            </div>
            <div>
              <h2>Payment</h2>
              <div>Payment Method: ${payment.paymentMethod}</div>
              ${isPaid
                ? `<div class="success">Paid at ${paidAt}</div>`
                : `<div class="error">Not Paid</div>`}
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
                          <img src="${item.image}" alt="${item.name}" />
                        </div>
                        <div class="cart-name">
                          <div>
                            <a href="shop.html#/sproduct/${item.product}">${item.name} (${item.size}) ${item.color ? `- ${item.color}` : ""}</a>
                          </div>
                          <div>Qty: ${item.qty}</div>
                        </div>
                        <div class="cart-price">₦${item.price}</div>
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
              <li><div>Price:</div><div>₦${itemsPrice.toFixed(2)}</div></li>
              <li><div>Shipping:</div><div>₦${shippingPrice.toFixed(2)}</div></li>
              <li><div>Tax:</div><div>₦${taxPrice.toFixed(2)}</div></li>
              <li class="total"><div><strong>Total:</strong></div><div><strong>₦${totalPrice.toFixed(2)}</strong></div></li>
              ${!isPaid ? `<li><button id="paystack-button">Pay with Paystack</button></li>` : ""}
            </ul>
          </div>
        </div>
      </div>
    `;
  },
};

export default OrderScreen;
