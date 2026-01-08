// screens/AdminUsersScreen.js

import { getAllUsers } from "../api.js";


const AdminUsersScreen = {
  render: async () => {
    const users = await getAllUsers();

    if (users.error) {
      return `<div class="error">${users.error}</div>`;
    }

    return `
      <div class="admin-users">
        <h2>All Users</h2>
        <table class="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th>EMAIL</th>
              <th>ADMIN</th>
            </tr>
          </thead>
          <tbody>
            ${
              users.length === 0
                ? `<tr><td colspan="4">No Users Found</td></tr>`
                : users
                    .map(
                      (user) => `
                        <tr>
                          <td>${user._id}</td>
                          <td>${user.name}</td>
                          <td>${user.email}</td>
                          <td>${user.isAdmin ? "✅ Yes" : "❌ No"}</td>
                        </tr>
                      `
                    )
                    .join("")
            }
          </tbody>
        </table>
      </div>
    `;
  },
};

export default AdminUsersScreen;
