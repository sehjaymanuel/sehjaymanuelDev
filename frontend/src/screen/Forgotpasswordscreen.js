import { requestPasswordReset } from "../api.js";
import { hideloading, showloading, showMessage } from "../util.js";


const ForgotPasswordScreen = {
  after_render: () => {
    document.getElementById("forgot-form")
      .addEventListener("submit", async (e) => {
        e.preventDefault();
        showloading();

        const email = document.getElementById("email").value;

        try {
          const data = await requestPasswordReset(email);
          hideloading();

          if (data.error) {
            showMessage(data.error);
          } else {
            showMessage("✅ Password reset link sent to your email");
          }
        } catch (error) {
          console.error("Forgot password error:", error);
          showMessage("❌ Something went wrong. Try again.");
        }
      });
  },
  render: () => {
    return `
      <div class="form-container">
        <form id="forgot-form">
          <ul class="form-items">
            <li><h1>Forgot Password</h1></li>
            <li>
              <label for="email">Enter your email</label>
              <input type="email" id="email" required />
            </li>
            <li>
              <button type="submit" class="primary">Send Reset Link</button>
            </li>
          </ul>
        </form>
      </div>
    `;
  }
};

export default ForgotPasswordScreen;
