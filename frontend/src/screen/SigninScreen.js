import { signin } from "../api";
import { getUserInfo, setUserInfo } from "../localStorage";
import { hideloading, redirectUser, showloading, showMessage } from "../util";

const SigninScreen = {
  after_render: () => {
    document.getElementById("signin-form")
      .addEventListener("submit", async (e) => {
        e.preventDefault();
        showloading();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Basic validation
        if (!email || !password) {
          alert('Please enter both email and password');
          return;
        }

        try {
          
          const data = await signin({
            email,
            password
          });
         hideloading();

          if (data.error) {
            showMessage(data.error);
          } else {
            setUserInfo(data);
            redirectUser();
          }
        } catch (error) {
          console.error('Signin error:', error);
          alert('An error occurred during sign in. Please try again.');
        }
        


      });
      const googleBtn = document.getElementById("google-login");
    if (googleBtn) {
      googleBtn.addEventListener("click", () => {
        // Redirect user to backend Google OAuth route
        window.location.href = "http://localhost:3000/auth/google";
      });
    }
  },
  render: () => {
    if (getUserInfo().name) {
      redirectUser();
    }
    return `
      <div class="form-container">
        <form id="signin-form">
          <ul class="form-items">
            <li>
              <h1>Sign-In</h1>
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
              <button type="submit" class="primary">Signin</button>
            </li>
            <li>
              <div class="google-divider">or</div>
            </li>

            <!-- ✅ Google Sign-In Button -->
            <li>
              <button type="button" id="google-login" class="google-btn">
                <img src="/images/google-logo.png" alt="Google" class="google-icon" />
                Continue with Google
              </button>
            </li>
            <li>
              <div>
                New User?
                <a href="#/register">Create your account</a>
              </div>
            </li>
            <li>
              <div>
                <a href="#/forgotpassword">Forgot Password</a>
              </div>
            </li>
          </ul>
        </form>
      </div>
    `;
  }
};

export default SigninScreen;