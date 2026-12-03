import axios from "axios";
import { getCartItems, getUserInfo } from "../localStorage";
import { updateCartCount } from "../util";
import { apiUrl } from "../config";



 const Header = {
      render:async() => {
          const {name, isAdmin } = getUserInfo();
          const cartItems = getCartItems();
    const initialCartCount = cartItems.reduce((a, c) => a + c.qty, 0);



    let categories = [];
    try {
      const response = await axios.get(`${apiUrl}/api/categories`);
      categories = response.data;
    } catch (error) {
      console.error("Category fetch error:", error);
    }


         return`  

 
      <a href="#"><img src="/banners/logo.webp" height="60" class="logo" alt="Logo"></a>
      
     
  
        <nav>
        
             <ul id="navbar">
             

                 <li><a  href="#/">Home</a></li>
                 <li><a  class="active" href="#/shop">Shop</a></li>
                  <!-- ✅ Categories Dropdown -->
                 <li class="dropdown">
                 <a id="category-toggle" class="dropbtn">
                 Categories 
                 <span id="arrow">></span>
                 </a>
                 <ul id="category-menu" class="dropdown-content hidden">
                 ${categories
                .map(
                  (cat) =>
                    `<li>
                      <a href="#/category/${cat._id}">
                        ${cat.name}
                      </a>
                    </li>`
                 )
                .join("")}
                 </ul>
                 </li>
                 <li><a href="#/blog">Blog</a></li>
                  <li><a href="#/chat">Ai Assistant</a></li>
                 <li><a href="#/about">About us</a></li>
                  <li>
                  <form id="search-form">
                   <!-- mobile Back button -->
                 <button type="button" id="search-back">
                <i class="fa-solid fa-arrow-left"></i>
                   </button>
                <input type="text" id="search-item" placeholder="search-products" aria-label="Search products">
                 <button type="submit"><i class="fa-solid fa-magnifying-glass"></i></button>
               </form>
                  </li>
                 <li>${
                      name
                        ?`<a href="#/profile">${name}</a>`
                        :`<a href="#/signin"><i class="fa-solid fa-user"></i></a>`
                      } _
                        ${isAdmin? `<a href="#/dashboard">Dashboard</a>`: ''}
                  </li>
                 <li class="cart"><a href="#/cart">
                 <i class="fa-solid fa-shopping-cart"></i>
                 <div id="cartAmount" class="cartAmount">${initialCartCount}</div>
                 </a></li>
                 
                 
                 
                 
                  
             </ul>
        </nav>


        <div class="mobile">
                  <!-- Search Icon Trigger -->
            <div class="search-toggle-item">
                <button id="search-toggle" aria-label="Toggle Search">
                  <i class="fa-solid fa-magnifying-glass"></i>
                </button>
          </div>
          
          <div class="cart">
              <a href="#/cart">
                  <i class="fa-solid fa-shopping-cart"></i>
                  <div id="cartAmount" class="cartAmount">${initialCartCount}</div>
              </a>
          </div>
          <div class="menu-toggle-item">
              <button id="menu-toggle" aria-label="Toggle Navigation">
                  <i class="fa-solid fa-bars"></i>
              </button>
          </div>
      </div>
  
       
     `;
  
      },
      after_render:() =>{

     const form = document.getElementById("search-form");
     const input = document.getElementById("search-item");
     const toggleBtn = document.getElementById("category-toggle");
     const menu = document.getElementById("category-menu");
     const arrow = document.getElementById("arrow");
     const menuToggle = document.getElementById("menu-toggle");
     const navbar = document.getElementById("navbar");
     const searchToggle = document.getElementById("search-toggle");
     const searchBack = document.getElementById('search-back');

  console.log("menuToggle element:", menuToggle); // Should NOT be null
  console.log("navbar element:", navbar);         // Should NOT be null
//menu mobile device
  /*if (menuToggle && navbar) {
    menuToggle.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation(); // Prevents document click from instantly closing it
      
      navbar.classList.toggle("active");
      console.log("Navbar classes after click:", navbar.className);
    });
  } else {
    console.error("Menu toggle or navbar element was not found in DOM!");
  }

  // Document listener to close menu on outside click
  document.addEventListener("click", (e) => {
    if (navbar && menuToggle && !navbar.contains(e.target) && !menuToggle.contains(e.target)) {
      navbar.classList.remove("active");
    }
  });
   */

if (searchBack && form) {
    searchBack.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();

        form.classList.remove("active");
    });
}
/*when mobile search icon is clicked this what helps it to display the main search bar*/
// Only bind if both elements exist
  if (searchToggle && form) {
    // Prevent duplicate event listeners if after_render fires multiple times
    searchToggle.replaceWith(searchToggle.cloneNode(true));
    const freshToggle = document.getElementById("search-toggle");
    
    freshToggle.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      console.log("Search icon clicked!"); // 🔍 Log click event

      form.classList.toggle("active");
      console.log("Search form classes after toggle:", form.className); // 🔍 Log current classes
      
      if (form.classList.contains("active") && input) {
        input.focus();
        console.log("Search input focused."); // 🔍 Log focus action
      }
    });
  }


  //this is for clicking the hamburger menu icon
  if (menuToggle && navbar) {
  menuToggle.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation(); // Prevents document click from instantly closing it
    
    navbar.classList.toggle("active");
    console.log("Navbar classes after click:", navbar.className);
    
    // Toggle icon between bars and close cross
    const icon = menuToggle.querySelector("i");
    if (icon) {
      if (navbar.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark"); // Use "fa-times" if using FontAwesome 4/5
      } else {
        icon.classList.remove("fa-xmark", "fa-times");
        icon.classList.add("fa-bars");
      }
    }
  });
} else {
  console.error("Menu toggle or navbar element was not found in DOM!");
}

// Document listener to close menu on outside click
document.addEventListener("click", (e) => {
  if (navbar && menuToggle && !navbar.contains(e.target) && !menuToggle.contains(e.target)) {
    navbar.classList.remove("active");
    
    // Reset icon back to bars when closed by outside click
    const icon = menuToggle.querySelector("i");
    if (icon) {
      icon.classList.remove("fa-xmark", "fa-times");
      icon.classList.add("fa-bars");
    }
  }
}); 
    

     
      
    

//cart  count update

     document.addEventListener('cartUpdated', updateCartCount);

      updateCartCount();
//search bar
       form.addEventListener("submit", (e) => {
      e.preventDefault();
      const query = input.value.trim();
      if (query) {
        document.location.hash = `#/search/${query.toLowerCase()}`;
      }
    });


   








   // ✅ Dropdown toggle for category
if (toggleBtn && menu && arrow) {
  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation(); // prevent document click
    
     //hidden is removed → menu becomes visible
    menu.classList.toggle("hidden");

    arrow.textContent =
      menu.classList.contains("hidden") ? ">" : "v";
  });

  // Close when clicking outside
  document.addEventListener("click", (e) => {
    if (!toggleBtn.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.add("hidden");
      arrow.textContent = ">";
    }
  });
}

   
  },

 };

 export default Header;