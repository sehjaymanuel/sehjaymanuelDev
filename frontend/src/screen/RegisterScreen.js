import { register } from "../api";
import { getUserInfo, setUserInfo } from "../localStorage";
import { hideloading, redirectUser, showloading, showMessage } from "../util";

const RegisterScreen = {
  after_render: () => {
    document.getElementById("register-form")
      .addEventListener("submit", async (e) => {
        e.preventDefault();
        showloading();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const repassword = document.getElementById('repassword').value;

        // Validation
        if (!name || !email || !password || !repassword) {
          showMessage("All fields are required");
          hideloading();
          return;
        }

        if (password !== repassword) {
          showMessage("Passwords do not match");
          hideloading();
          return;
        }

        try {
          const data = await register({ name, email, password });
          hideloading();

          if (data.error) {
            showMessage(data.error);
          } else {
            setUserInfo(data);
            redirectUser();
          }

        } catch (error) {
          console.error('Register error:', error);
          hideloading();
          showMessage('An error occurred. Please try again.');
        }
      });
  },

  render: () => {
    if (getUserInfo().name) {
      redirectUser();
      return '';
    }

    return `
      <div class="form-container">
        <form id="register-form">
          <ul class="form-items">
            <li><h1>Create Account</h1></li>
            <li>
              <label for="name">Name</label>
              <input type="text" name="name" id="name" required />
            </li>
            <li>
              <label for="email">Email</label>
              <input type="email" name="email" id="email" required />
            </li>
            <li>
              <label for="password">Password</label>
              <input type="password" name="password" id="password" required />
            </li>
            <li>
              <label for="repassword">Re-enter Password</label>
              <input type="password" name="repassword" id="repassword" required />
            </li>
            <li>
              <button type="submit" class="primary">Register</button>
            </li>
            <li>
              <div>
                Already have an account?
                <a href="#/signin">Sign in</a>
              </div>
            </li>
          </ul>
        </form>
      </div>
    `;
  }
};

export default RegisterScreen;


     
    