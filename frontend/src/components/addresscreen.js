import { getShipping } from "../localStorage.js";


const AddressScreen = {
  render: async () => {
    const addressData = await getShipping();
    if (addressData.error) {
      return `<div class="error">${addressData.error}</div>`;
    }

    return `
      <h1>My Address</h1>
      <p><strong>Address:</strong> ${addressData.address}</p>
      <p><strong>City:</strong> ${addressData.city}</p>
      <p><strong>Postal Code:</strong> ${addressData.postalCode}</p>
      <p><strong>Country:</strong> ${addressData.country}</p>
    `;
  }
};

export default AddressScreen;
