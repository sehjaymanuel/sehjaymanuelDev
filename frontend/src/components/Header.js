import { getCartItems, getUserInfo } from "../localStorage";
import { updateCartCount } from "../util";



 const Header = {
      render:() => {
          const {name, isAdmin } = getUserInfo();
          const cartItems = getCartItems();
    const initialCartCount = cartItems.reduce((a, c) => a + c.qty, 0);



         return`  <a href="#"><img src="img/logo.webp" height="60" class="logo" alt=""></a>


        <div>
             <ul id="navbar">
                 <li><a  href="#/">Home</a></li>
                 <li><a  class="active" href="#/shop">Shop</a></li>
                 <li><a href="#/blog">Blog</a></li>
                 <li><a href="#/about">About us</a></li>
                  <li>
                  <form id="search-form">
                <input type="text" id="search-item" placeholder="search-products" aria-label="Search products">
                 <button type="submit"><i class="fa-solid fa-magnifying-glass"></i></button>
               </form>
                  </li>
                 <li>${
                      name
                        ?`<a href="#/profile">${name}</a>`
                        :`<a href="#/signin"><i class="fa-solid fa-user"></i></a>`
                 
                  }</li>
                 <li class="cart"><a href="#/cart">
                 <i class="fa-solid fa-shopping-cart"></i>
                 <div id="cartAmount" class="cartAmount">${initialCartCount}</div>
                 </a></li>
                ${isAdmin? `<a href="#/dashboard">Dashboard</a>`: ''}
             </ul>
        </div>`
      },
      after_render:() =>{

     const form = document.getElementById("search-form");
     const input = document.getElementById("search-item");
     

     document.addEventListener('cartUpdated', updateCartCount);

      updateCartCount();

       form.addEventListener("submit", (e) => {
      e.preventDefault();
      const query = input.value.trim();
      if (query) {
        document.location.hash = `#/search/${query.toLowerCase()}`;
      }
    });
  }

 };

 export default Header;