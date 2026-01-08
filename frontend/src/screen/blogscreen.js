import axios from 'axios';
import { hideloading, showloading } from '../util.js';


export const Blogscreen = {
  render: async () => {
    showloading();

    const response = await axios.get("http://localhost:3000/api/blogItemsData", {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    hideloading();

    if (!response || response.status !== 200) {
      return `<div>Error in getting data</div>`;
    }

    const blogItemsData = response.data;

    return `
      <section id="shop-header">
        <h2>#READMORE</h2>
        <p>Read all case study about our product</p>
      </section>

      <section id="blog">
        ${blogItemsData.map((x) => {
          const { name, desc, img, date } = x; // if 'date' exists in your data
          return `
            <div class="blog-box">
              <div class="blog-img">
                <img src="${img}" alt="${name}" />
              </div>
              <div class="blog-details">
                <h4>${name}</h4>
                <p>${desc}</p>
                <a href="#">CONTINUE READING</a>
              </div>
              <h1>${date}</h1>  <!-- fallback if no date -->
            </div>
          `;
        }).join("")}
      </section>
    `;
  }
};
