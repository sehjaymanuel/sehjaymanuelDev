 export const getCartItems = () => {
    const cartItems = localStorage.getItem('cartItems')?
     JSON.parse(localStorage.getItem('cartItems')):
     [];
     return cartItems;

};

export const setCartItems = (cartItems) => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
};

export const setUserInfo = ({
   _id = '',
   name = '',
   email = '',
   token = '',
   isAdmin = false,
}) => {
  localStorage.setItem(
    'userInfo',
    JSON.stringify({ _id, name, email, token, isAdmin })
  );
};

export const logout = () => {
  localStorage.removeItem('userInfo');
  localStorage.removeItem('cartItems');
  localStorage.removeItem('shipping'); // if you're storing shipping info
  localStorage.removeItem('payment');  // if you're storing payment info
  document.location.hash = '/signin';
};


export const getUserInfo = () => {
  return localStorage.getItem('userInfo')
    ? JSON.parse(localStorage.getItem('userInfo'))
    : {_id:'', name: '', email: '', token: '', isAdmin: false };
};

export const getShipping = () => {
  const shipping = localStorage.getItem('shipping')
    ? JSON.parse(localStorage.getItem('shipping'))
    : {
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        postalCode: '',
        country: '',
      };
  return shipping;
};

export const setShipping = ({
  name = '',
  email = '',
  phone = '',
  address = '',
  city = '',
  postalCode = '',
  country = '',
}) => {
  localStorage.setItem(
    'shipping',
    JSON.stringify({
      name,
      email,
      phone,
      address,
      city,
      postalCode,
      country,
    })
  );
};


export const getPayment = () =>{
  const payment = localStorage.getItem('payment')
  ? JSON.parse(localStorage.getItem('payment'))
  : {
     paymentMethod: 'paystack' ,
  };
    return payment;
};

export const setPayment =({ paymentMethod = 'paystack' }) => {
  localStorage.setItem(
    'payment',
    JSON.stringify({paymentMethod})
  );
};

export const cleanCart = () =>{
   localStorage.removeItem('cartItems');
}

/* viewed  history*/
export function saveViewedProduct(product) {
  try {
    if (!product || !product._id) {
      console.error('Invalid product data:', product);
      return;
    }

    let viewed = [];
    try {
      const storedData = localStorage.getItem('viewedProducts');
      viewed = storedData ? JSON.parse(storedData) : [];
      
      // Validate that we got an array
      if (!Array.isArray(viewed)) {
        console.warn('Stored viewedProducts was not an array, resetting');
        viewed = [];
      }
    } catch (e) {
      console.error('Error parsing viewedProducts:', e);
      viewed = [];
    }

    // Avoid duplicates and ensure we only keep valid products
    viewed = viewed.filter(x => x && x._id && x._id !== product._id);
    viewed.unshift(product);

    // Keep last 10 items
    if (viewed.length > 10) {
      viewed = viewed.slice(0, 10);
    }

    localStorage.setItem('viewedProducts', JSON.stringify(viewed));
  } catch (error) {
    console.error('Error saving viewed product:', error);
  }
}

export function getViewedProducts() {
  try {
    const storedData = localStorage.getItem('viewedProducts');
    if (!storedData) return [];

    const parsed = JSON.parse(storedData);
    
    // Ensure we always return an array of valid products
    return Array.isArray(parsed) 
      ? parsed.filter(x => x && x._id && x.name) 
      : [];
  } catch (error) {
    console.error('Error loading viewed products:', error);
    return [];
  }
}