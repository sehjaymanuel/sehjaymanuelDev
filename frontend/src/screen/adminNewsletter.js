import { sendNewsletter } from "../api.js";


const AdminNewsletterScreen = {
  after_render: async () => {
    const form = document.getElementById("adminnewsletter-form");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const subject = document.getElementById("adminnewsletter-subject").value.trim();
      const message = document.getElementById("adminnewsletter-message").value.trim();

      if (!subject || !message) {
        alert("Please fill all fields");
        return;
      }

      const btn = form.querySelector("button");
      btn.disabled = true;
      btn.textContent = "Sending...";

      try {
        const res = await sendNewsletter(subject, message);
        alert(`✅ ${res.message}`);
        form.reset();
      } catch (err) {
        alert(`❌ ${err.message}`);
      } finally {
        btn.disabled = false;
        btn.textContent = "Send";
      }
    });
  },

  render: () => {
    return `
      <section class="adminnewsletter-section adminnewsletter-p1">
        <h1 class="adminnewsletter-title">Send Newsletter</h1>
        <form id="adminnewsletter-form" class="adminnewsletter-form">
          <div class="adminnewsletter-field">
            <label for="adminnewsletter-subject">Subject</label>
            <input type="text" id="adminnewsletter-subject" required />
          </div>
          <div class="adminnewsletter-field">
            <label for="adminnewsletter-message">Message</label>
            <textarea id="adminnewsletter-message" rows="6" required></textarea>
          </div>
          <button type="submit" class="adminnewsletter-btn">Send</button>
        </form>
      </section>
    `;
  },
};

export default AdminNewsletterScreen;
