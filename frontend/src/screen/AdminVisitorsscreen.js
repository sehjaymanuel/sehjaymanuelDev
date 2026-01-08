// screens/AdminVisitorsScreen.js

import { getDailyVisitors } from "../api.js";


const AdminVisitorsScreen = {
  render: async () => {
    const visitors = await getDailyVisitors();

    if (visitors.error) {
      return `<div class="error">${visitors.error}</div>`;
    }

    return `
      <div class="admin-visitors">
        <h2>Daily Visitors</h2>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Visitors</th>
            </tr>
          </thead>
          <tbody>
            ${
              visitors.length === 0
                ? `<tr><td colspan="2">No Data</td></tr>`
                : visitors
                    .map(
                      (v) => `
                        <tr>
                          <td>${v.date}</td>
                          <td>${v.count}</td>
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
export default AdminVisitorsScreen;
