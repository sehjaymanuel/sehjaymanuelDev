import CheckoutSteps from "../components/checkoutsteps";
import { getShipping, getUserInfo, setShipping } from "../localStorage";


const ShippingScreen = {
  after_render: () => {
    document.getElementById("shipping-form")
      .addEventListener("submit", async (e) => {
        e.preventDefault();

        const address = document.getElementById('address').value;
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const city = document.getElementById('city').value;
        const postalCode = document.getElementById('postalCode').value;
        const country = document.getElementById('country').value;

        if (!address || !city) {
          alert('Please enter both address and city');
          return;
        }

        setShipping({
          name,
          email,
          phone,
          address,
          city,
          postalCode,
          country,
        });

        document.location.hash = '/payment';
      });
  },

  render: () => {
    const { name, email } = getUserInfo();
    if (!name) {
      document.location.hash = '/';
      return '';
    }

    const {  phone, address, city, postalCode, country } = getShipping();

    return `
      ${CheckoutSteps.render({ step1: true, step2: true })}
      <div class="form-container">
        <form id="shipping-form">
          <ul class="form-items">
            <li><h1>Shipping</h1></li>
            <li>
              <label for="address">Address</label>
              <input type="text" id="address" value="${address || ''}" required />
            </li>
            <li>
              <label for="name">Name</label>
              <input type="text" id="name" value="${name || ''}" required />
            </li>
            <li>
              <label for="email">Email</label>
              <input type="email" id="email" value="${email || ''}" required />
            </li>
            <li>
              <label for="phone">Phone number</label>
              <input type="tel" id="phone" value="${phone || ''}" />
            </li>
            <li>
              <label for="city">City</label>
              <input type="text" id="city" value="${city || ''}" required />
            </li>
            <li>
              <label for="postalCode">Postal Code</label>
              <input type="text" id="postalCode" value="${postalCode || ''}" />
            </li>
            <li>
              <label for="country">Country</label>
              <input type="text" id="country" value="${country || ''}" />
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

export default ShippingScreen;
