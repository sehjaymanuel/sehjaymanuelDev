

import { createOrder, getOrder } from "../api";
import CheckoutSteps from "../components/checkoutsteps";
import { cleanCart, getCartItems, getPayment, getShipping, getUserInfo } from "../localStorage";
import { hideloading, showloading, showMessage, } from "../util";
import OrderScreen from "./OrderScreen";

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

const PlaceOrderScreen = {
  after_render: async() => {
    document.getElementById("placeorder-button")
    .addEventListener('click', async() =>{
       const order = convertCartToOrder();
    if (!order) {
      return;
    }
    showloading();
    /*const data = await createOrder(order);
    hideloading();
    if(data.error){
      showMessage(data.error);
    }else {
      cleanCart();
      document.location.hash = `/order/${data.order._id}`;

    }
    */
   const data = await createOrder(order);

if (data.error) {
  showMessage(data.error);
} else {
  cleanCart();

  const orderId = data.order._id;

  showloading();

  // hidden backend fetch
  const orderData = await getOrder(orderId);

  hideloading();

  document.getElementById("main-container").innerHTML =
    await OrderScreen.render(orderData);

  await OrderScreen.after_render(orderData);
}

    });
  

  },





  
  render: () => {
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
                          <img src="${item.image}" alt="${item.name}" />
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

export default PlaceOrderScreen;
