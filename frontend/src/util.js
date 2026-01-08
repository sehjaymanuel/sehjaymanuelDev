import { getCartItems } from "./localStorage";


export const parseRequestUrl = () => {
    const url = document.location.hash.toLowerCase();
    // Split the URL into path and query parts
    const [path, query] = url.split('?');
    const request = path.slice(1).split("/");
    
    // Parse query parameters
    const params = new URLSearchParams(query);
    const size = params.get('size');
    const qty = params.get('qty');
    const color = params.get('color');
    const image = params.get('image'); 
    
    return {
        resource: request[1],
        _id: request[2],
        action: request[3],
        size: size ? size : null,
        qty: qty ? parseInt(qty) : 1,// Default quantity to 1 if not provided
        color: color ? color : null,
        image: image ? decodeURIComponent(image) : null // Decode the URL-encoded image
    };
};



 
export const rerender = async(component) => {
    document.getElementById("main-container").innerHTML = await component.render();
    await component.after_render();

}

export const showloading = () => {
    document.getElementById('loading-overlay').classList.add('active');
};

export const hideloading = () => {
    document.getElementById('loading-overlay').classList.remove('active');
};

export const showMessage = (message, callback) =>{
    document.getElementById('message-overlay').innerHTML =`
    <div>
    <div id="message-overlay-content">${message}</div>
    <button id="message-overlay-close-button">OK</button>
    </div>
    `;
    document.getElementById('message-overlay').classList.add('active');
    document.getElementById('message-overlay-close-button')
    .addEventListener('click', () =>{
        document.getElementById('message-overlay').classList.remove('active');
        if (callback) {
            callback();
        }


    });
};

export const redirectUser = () =>{
    if (getCartItems().length!==0){
        document.location.hash = '/shipping';
    }else {
        document.location.hash = '/';
    }
};

export const updateCartCount = () => {
  const cartItems = getCartItems();
  const cartCount = cartItems.reduce((total, item) => total + item.qty, 0);
  const cartAmountElement = document.getElementById('cartAmount');
  if (cartAmountElement) {
    cartAmountElement.textContent = cartCount;
  }
};

// Dispatch this event whenever cart changes
export const notifyCartUpdated = () => {
  document.dispatchEvent(new CustomEvent('cartUpdated'));
};



 
