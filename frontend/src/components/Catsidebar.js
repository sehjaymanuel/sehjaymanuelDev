import axios from "axios";


const CategorySidebar = {
  render: async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/categories", {
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response || response.status !== 200) {
        return `
          <div class="sidebar-container">
            <button id="toggle-sidebar" class="toggle-sidebar">☰</button>
            <div id="sidebar-content" class="sidebar-content" style="display: none;">
              <div>Error loading categories.</div>
            </div>
          </div>
        `;
      }

      const categories = response.data;
      

      return `
        <div class="sidebar-container">
          <button id="toggle-sidebar" class="toggle-sidebar">☰</button>
          <div id="sidebar-content" class="sidebar-content" style="display: none;">
            <ul class="category-list">
              ${categories
                .map(
                  cat =>
                    `<li><a href="/#/category/${cat._id}">${cat.name}</a></li>`
                )
                .join("")}
            </ul>
          </div>
        </div>
      `;
    } catch (error) {
      return `
        <div class="sidebar-container">
          <button id="toggle-sidebar" class="toggle-sidebar">☰</button>
          <div id="sidebar-content" class="sidebar-content" style="display: none;">
            <div>Error: ${error.message}</div>
          </div>
        </div>
      `;
    }
  },

  after_render: async () => {
    const toggleBtn = document.getElementById("toggle-sidebar");
    const sidebarContent = document.getElementById("sidebar-content");

    if (toggleBtn && sidebarContent) {
      toggleBtn.addEventListener("click", () => {
        sidebarContent.style.display =
          sidebarContent.style.display === "none" ? "block" : "none";
      });
    }
  },
};

export default CategorySidebar;
