// screens/AdminDashboardScreen.js

import { getDashboardSummary } from "../api.js";
import DashboardMenu from "../components/Dashboardmenu.js";
import Chart from "chart.js/auto";

const AdminDashboardScreen = {
  after_render: async () => {
    const summary = await getDashboardSummary();

    if (summary.error) {
      console.error("Dashboard Error:", summary.error);
      return;
    }

    // Sales chart
    const ctxSales = document.getElementById("salesChart").getContext("2d");
    new Chart(ctxSales, {
      type: "line",
      data: {
        labels: summary.salesData.map((x) => x._id),
        datasets: [
          {
            label: "Sales",
            data: summary.salesData.map((x) => x.totalSales),
            fill: true,
            borderColor: "darkred",
            backgroundColor: "rgba(220,0,0,0.2)",
            tension: 0.3,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
        },
      },
    });

    // Categories chart
    const ctxCategory = document.getElementById("categoryChart").getContext("2d");
    new Chart(ctxCategory, {
      type: "doughnut",
      data: {
        labels: summary.categoryData.map((c) => c._id),
        datasets: [
          {
            data: summary.categoryData.map((c) => c.count),
            backgroundColor: ["#b30000", "#ff4d4d", "#ff9999", "#660000"],
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: "bottom" },
        },
      },
    });
  },

  render: async () => {
    const summary = await getDashboardSummary();

    if (summary.error) {
      return `<div class="error">⚠️ ${summary.error}</div>`;
    }

    return `
      <div class="dashboard">
        ${DashboardMenu.render({ selected: "dashboard" })}

        <div class="dashboard-content">
          <h1>📊 Admin Dashboard</h1>

          <div class="summary">
            <div class="summary-item users">
              👤 Users <span>${summary.users}</span>
            </div>
            <div class="summary-item orders">
              🛒 Orders <span>${summary.orders}</span>
            </div>
             <div class="summary-item orders">
               Products <span>${summary.products}</span>
            </div>
             <div class="summary-item orders">
              Total-Stock <span>${summary.totalStock}</span>
            </div>
            <div class="summary-item sales">
              💵 Sales <span>$${summary.sales.toFixed(2)}</span>
            </div>
          </div>

          <div class="charts">
            <div class="chart">
              <h3>Sales Over Time</h3>
              <canvas id="salesChart"></canvas>
            </div>
            <div class="chart">
              <h3>Products by Category</h3>
              <canvas id="categoryChart"></canvas>
            </div>
          </div>
        </div>
      </div>
    `;
  },
};

export default AdminDashboardScreen;
