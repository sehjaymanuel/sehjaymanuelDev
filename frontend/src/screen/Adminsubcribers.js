import { getSubscribers } from "../api.js";


const AdminSubscribersScreen = {
  after_render: async () => {
    // reserved for actions later (unsubscribe etc.)
  },

  render: async () => {
    try {
      const subscribers = await getSubscribers();

      return `
        <section class="adminsubscribers-section adminsubscribers-p1">
          <h1 class="adminsubscribers-title">Newsletter Subscribers</h1>
          <table class="adminsubscribers-table">
            <thead>
              <tr>
                <th>Email</th>
                <th>Subscribed At</th>
              </tr>
            </thead>
            <tbody>
              ${
                subscribers.length > 0
                  ? subscribers
                      .map(
                        (sub) => `
                      <tr>
                        <td class="adminsubscribers-email">${sub.email}</td>
                        <td class="adminsubscribers-date">${new Date(
                          sub.createdAt
                        ).toLocaleString()}</td>
                      </tr>
                    `
                      )
                      .join("")
                  : `<tr><td colspan="2" class="adminsubscribers-empty">No subscribers found</td></tr>`
              }
            </tbody>
          </table>
        </section>
      `;
    } catch (err) {
      return `<div class="adminsubscribers-error">❌ Failed to load subscribers: ${err.message}</div>`;
    }
  },
};

export default AdminSubscribersScreen;
