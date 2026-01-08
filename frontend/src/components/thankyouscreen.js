 const ThankYouScreen = {
  render: async () => {
    return `
      <div class="thank-you">
        <h1>🎉 Thank You For Your Purchase!</h1>
        <p>Your payment was successful. We’ll send you an email with your order details shortly.</p>
        <a href="#/shop">Back to Home</a>
      </div>
    `;
  },
  
};

export default ThankYouScreen;
