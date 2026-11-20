

import { updateActiveNav } from "./activeNavchange";
import { trackVisitor } from "./api";
import AddressScreen from "./components/addresscreen";
import CategorySidebar from "./components/Catsidebar";
import EditScreen from "./components/Editprofile";
import Header from "./components/Header";
import OrderedproductScreen from "./components/orderedproductscreen";
import ThankYouScreen from "./components/thankyouscreen";
import ViewedScreen from "./components/viewedprodscreen";
import { setUserInfo } from "./localStorage";
import AdminOrdersScreen from "./screen/adminallorderscreen";
import AdminCategories from "./screen/admincatscreen";
import AdminNewsletterScreen from "./screen/adminNewsletter";
import AdminProductsScreen from "./screen/Adminproductscreen";
import AdminStockHistoryScreen from "./screen/AdminStockhistoryscreen";
import AdminSubscribersScreen from "./screen/Adminsubcribers";
import AdminUsersScreen from "./screen/Adminusers";
import AdminVisitorsScreen from "./screen/AdminVisitorsscreen";
import { Blogscreen } from "./screen/blogscreen";
import { Homescreen } from "./screen/Bomescreen";
import Cartscreen from "./screen/Cartscreen";
import CategoryScreen from "./screen/CategoryScreen";
import { ChatScreen } from "./screen/chatscreen";
import AdminDashboardScreen from "./screen/Dashboardscreen";
import ResetPasswordScreen from "./screen/EmailResetpasswordscreen";
import { Error404screen } from "./screen/Error404sreen";
import { Firstscreen } from "./screen/firstscreen";
import ForgotPasswordScreen from "./screen/Forgotpasswordscreen";
import { NewArrivalsScreen } from "./screen/NewInscreen";
import OrderScreen from "./screen/OrderScreen";
import PaymentScreen from "./screen/Paymentscreen";
import placedorderedscreen from "./screen/placedorderedscreen";
import profileScreen from "./screen/profilescreen";
import RegisterScreen from "./screen/RegisterScreen";
import SearchScreen from "./screen/searchscreen";
import ShippingScreen from "./screen/ShippingScreen";
import SigninScreen from "./screen/SigninScreen";
import productscreen from "./screen/singlescreen";
import { hideloading, parseRequestUrl, showloading } from "./util";



// ✅ Handle Google OAuth callback if token is in URL
const handleGoogleAuthCallback = () => {
  const hash = window.location.hash;

  // Check if the URL has a token (from Google OAuth redirect)
  if (hash.includes("token=")) {
    const params = new URLSearchParams(hash.split("?")[1]);
    const token = params.get("token");

    if (token) {
      try {
        // Decode JWT payload to get user info
        const user = JSON.parse(atob(token.split(".")[1]));

        // Save to localStorage using your helper
        setUserInfo({
          _id: user._id,
          name: user.name,
          email: user.email,
          isAdmin: user.isAdmin || false,
          token,
        });

        console.log("✅ Google user stored:", user.name);

        // Redirect to homepage
        window.location.href = "#/";
      } catch (err) {
        console.error("❌ Error decoding or storing user:", err);
      }
    }
  }
};

// ✅ CALL IT so it runs immediately when the app loads
handleGoogleAuthCallback();




const routes ={
  '/': Firstscreen,
  '/shop': Homescreen, 
  '/sproduct/:_id': productscreen,  //the sproduct can be any thing e.g x
  '/order/:_id': OrderScreen,
  '/cart/:_id' : Cartscreen,
  '/cart' : Cartscreen,
  '/signin' : SigninScreen,
  '/register' : RegisterScreen,
  '/search/:keyword': SearchScreen,
  '/profile' : profileScreen,
  '/shipping' : ShippingScreen,
  '/payment' : PaymentScreen,
  '/placeorder' : placedorderedscreen,
  '/category/:_id': CategoryScreen,
  '/blog': Blogscreen,
  '/edit': EditScreen,
  '/view' : ViewedScreen,
  '/address' : AddressScreen,
  '/myorder' : OrderedproductScreen,
  '/thankyou' : ThankYouScreen,
  '/dashboard' : AdminDashboardScreen,
  '/orderlist' : AdminOrdersScreen,
  '/dailyvisit' : AdminVisitorsScreen,
  '/productslist' : AdminProductsScreen,
  '/categorieslist' : AdminCategories,
  '/userslist'      : AdminUsersScreen,
  '/stockhistory'  : AdminStockHistoryScreen,
  '/sendnewsletter' : AdminNewsletterScreen,
  '/subscribers'  :  AdminSubscribersScreen,
  '/forgotpassword' : ForgotPasswordScreen,
  '/reset-password/:token' : ResetPasswordScreen, // you can still use  '/reset-password/:_id' 
  '/chat' : ChatScreen,
  '/newin' : NewArrivalsScreen,

};

const getMatchedRoute = (request) => {
  for (const path in routes) {
    const pathParts = path.split('/');
    const isDynamic = pathParts.some((p) => p.startsWith(':'));

    // Exact static match
    if (
      path === `/${request.resource || ''}` &&
      !request.id &&
      !request.action
    ) {
      return routes[path];
    }

    // Dynamic match like /cart/:id, /search/:keyword, /sproduct/:id
    if (
     isDynamic &&
     pathParts.length === 3 &&
     pathParts[1] === request.resource &&
     pathParts[2].startsWith(':') &&
     request._id
 )   {
  return routes[path];
 }

  

    
  
  }

  // Default to HomeScreen for root
  if (!request.resource) return routes['/'];

  // Else 404
  return Error404screen;
};




   
// Main router function
const router = async () => {
  showloading();
  const request = parseRequestUrl();
  console.log("Parsed request:", request);

  const screen = getMatchedRoute(request);
 console.log("Matched screen:", screen && typeof screen === 'object' ? screen.name : typeof screen);

  // Render header
  document.getElementById('header').innerHTML = await Header.render();
  await Header.after_render();
  
  

  //screen validation
  if (!screen) {
    screen = Error404screen;
  } else if (typeof screen === 'function') {
    screen = {
      render: screen,
      after_render: async () => {}
    };
  }


/*  // Show/hide sidebar
  if (request.resource === "shop") {
    document.getElementById("sidebar").style.display = 'block';
    document.getElementById("sidebar").innerHTML = await CategorySidebar.render();
    await CategorySidebar.after_render();
  } else {
    document.getElementById("sidebar").style.display = 'none';
    document.getElementById("sidebar").innerHTML = '';
  }
*/
  // Render screen
  document.getElementById('main-container').innerHTML = await screen.render();
  if (screen.after_render) await screen.after_render();


 
  updateActiveNav();
  window.scrollTo(0, 0);
  hideloading();
};
window.addEventListener('hashchange', router);
window.addEventListener('load', async () => {
  await 
  trackVisitor();
  router();
});

/*const initHeader = async () => {
  document.getElementById('header').innerHTML =
    await Header.render();

  await Header.after_render();
};



const router = async () => {
 

  const request = parseRequestUrl();
  let screen = getMatchedRoute(request);
 showloading();

 //screen validation
  if (!screen) {
    screen = Error404screen;
  } else if (typeof screen === 'function') {
    screen = {
      render: screen,
      after_render: async () => {}
    };
  }

  // render main screen FIRST
  document.getElementById('main-container').innerHTML =
    await screen.render();

  if (screen.after_render) await screen.after_render();

  // load sidebar async (non blocking)
  if (request.resource === "shop") {
    document.getElementById("sidebar").style.display = 'block';
    CategorySidebar.render().then(html => {
      document.getElementById("sidebar").innerHTML = html;
      CategorySidebar.after_render();
    });
  } else {
    document.getElementById("sidebar").style.display = 'none';
  }

  updateActiveNav();
  window.scrollTo(0, 0);
  hideloading();
};

/*window.addEventListener("load", () => {
  trackVisitor();
   });
*/

// Event listeners
/*window.addEventListener('hashchange', router);
window.addEventListener('load', router);
*/
/*window.addEventListener('hashchange', router);
window.addEventListener('load', async () => {
  await initHeader();
  trackVisitor();
  router();
});

*/