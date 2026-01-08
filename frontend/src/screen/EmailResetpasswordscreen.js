import { resetPassword, validateResetToken } from "../api.js";
import { hideloading, showloading, showMessage } from "../util.js";

const ResetPasswordScreen = {
  after_render: () => {
    document
      .getElementById("reset-form")
      .addEventListener("submit", async (e) => {
        e.preventDefault();
        showloading();

        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const token = document.location.hash.split("/")[2];

        if (password !== confirmPassword) {
          showMessage("Passwords do not match!");
          hideloading();
          return;
        }

        const data = await resetPassword(token, { password, confirmPassword });
        hideloading();

        if (data.error) {
          showMessage(data.error);
        } else {
          showMessage(data.message || "Password reset successful!");
          document.location.hash = "/";
        }
      });
  },

  render: async () => {
    const token = document.location.hash.split("/")[2];
    showloading();
    const validation = await validateResetToken(token);
    hideloading();

    if (validation.error) {
      return `
        <div id="emailreset-password" class="emailreset-password">
          <p>${validation.error}</p>
        </div>
      `;
    }

    return `
      <div id="emailreset-password" class="emailreset-password">
        <form id="reset-form">
          <ul class="form-items">
            <li><h1>Reset Password</h1></li>
            <li>
              <label for="password">New Password</label>
              <input type="password" id="password" required />
            </li>
            <li>
              <label for="confirmPassword">Confirm Password</label>
              <input type="password" id="confirmPassword" required />
            </li>
            <li>
              <button type="submit" class="primary">Reset Password</button>
            </li>
          </ul>
        </form>
      </div>
    `;
  },
};

export default ResetPasswordScreen;
