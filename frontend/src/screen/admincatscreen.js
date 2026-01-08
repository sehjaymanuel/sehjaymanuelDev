import { getCategories } from "../api.js";


const AdminCategories = {
  render: async () => {
    const categories = await getCategories();

    return `
      <h1>Categories</h1>
      <ul>
        ${categories.map(cat => `
          <li>${cat.name}</li>
        `).join("")}
      </ul>
    `;
  },

  after_render: () => {
   
}
}

export default AdminCategories;
