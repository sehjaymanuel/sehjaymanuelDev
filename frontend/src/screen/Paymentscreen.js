

import CheckoutSteps from "../components/checkoutsteps";
import { getUserInfo, setPayment } from "../localStorage";



const PaymentScreen = {
 after_render: () => {
  document.getElementById("payment-form")
    .addEventListener("submit", (e) => {
      e.preventDefault();

      const selected = document.querySelector('input[name="payment-method"]:checked');
      if (!selected) {
        alert('Please select a payment method');
        return;
      }

      const paymentMethod = selected.value;
      setPayment({ paymentMethod });
      document.location.hash = '/placeorder';
  });
},

      
       
     
    
render: () => {
  const { name } = getUserInfo();
  if (!name) {
    document.location.hash = '/';
    return '';
  }

  return `
    ${CheckoutSteps.render({ step1: true, step2: true, step3: true })}
    <div class="form-container">
      <form id="payment-form">
        <ul class="form-items">
          <li><h1>Payment</h1></li>
          
          <li>
          
            <div>
              <input 
                type="radio"
                name="payment-method"
                id="paypal"
                value="paypal"
                
              />
              <label for="paypal">PayPal</label>
            </div>
            <div>
              <input 
                type="radio"
                name="payment-method"
                id="paystack"
                value="paystack"
                checked
              />
              <label for="paystack">Paystack</label>
            </div>
            <div>
              <input 
                type="radio"
                name="payment-method"
                id="stripe"
                value="stripe"
              />
              <label for="stripe">Stripe</label>
            </div>
          </li>

          <li>
            <button type="submit" class="primary">Continue</button>
          </li>
        </ul>
      </form>
    </div>
  `;
}




    
  
};

export default PaymentScreen;


     
    