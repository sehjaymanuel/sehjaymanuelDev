import axios from 'axios';
import { apiUrl } from './config';
import { getUserInfo, setUserInfo } from './localStorage';


export const getProduct = async (options = {}) => {
  try {
    // Destructure options with defaults
    const {
      _id = '',         // For single product fetch
      limit = null,     // For slicing results
      filter = null,    // For filtering results
      sort = null, // For sorting results
      start = null,
      end = null     
    } = options;

    
    const endpoint = _id ? `/api/products/${_id}` : '/api/products';
    const response = await axios.get(`${apiUrl}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response || response.status !== 200) {
      throw new Error('Error fetching products');
    }

    let data = response.data;

    // Apply filtering if provided
    if (filter && typeof filter === 'function') {
      data = data.filter(filter);
    }

    // Apply sorting if provided
    if (sort && typeof sort === 'function') {
      data.sort(sort);
    } else if (sort && typeof sort === 'string') {
      data.sort((a, b) => a[sort] > b[sort] ? 1 : -1);
    }

    // Apply limit if provided
   if (!_id) {
  if (start !== null && end !== null) {
    data = data.slice(start, end);
  } else if (limit) {
    data = data.slice(0, limit);
  }
}


    return _id ? data : data; // Return single product or array as appropriate

  } catch (err) {
    console.error('Error in fetchProducts:', err);
    return { error: err.response?.data?.message || err.message };
  }
};
/*
// Helper functions for common use cases
export const getProduct = async (id) => fetchProducts({ id });
export const getProducts = async (options) => fetchProducts(options);
*/
export const signin = async ({email, password}) => {
  try {
    const response = await axios.post(`${apiUrl}/api/users/signin`, {
      email,
      password
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    if(response.status !== 200) {
      throw new Error(response.data.message || 'Failed to sign in');
    }
    return response.data;
  } catch(err) {
    console.error('Signin error:', err);
    return { error: err.response?.data?.message || 'Failed to sign in' };
  }
}

export const register = async ({name, email, password}) => {
  try {
    const response = await axios.post(`${apiUrl}/api/users/register`, {
      name,
      email,
      password
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    if(response.status !== 200) {
      throw new Error(response.data.message || 'Failed to register');
    }
    return response.data;
  } catch(err) {
    console.error('register error:', err);
    return { error: err.response?.data?.message || 'Failed to register' };
  }
}

export const update = async ({  name, email, password }) => {
  try {
    const { _id, token } = getUserInfo();
    const payload = { name, email };
    if (password) payload.password = password;

    const response = await axios.put(`${apiUrl}/api/users/${_id}`, payload, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.status !== 200) {
      throw new Error(response.data.message || 'Failed to update');
    }

     // ✅ Save the updated user back to localStorage
    setUserInfo(response.data);
    return response.data;
  } catch (err) {
    console.error('Update error:', err); // ✅ Fixed log label
    return {
      error: err.response?.data?.message || 'Failed to update profile',
    };
  }
};


export const createOrder = async (order) => {
  try {
    const { token } = getUserInfo();
    const response = await axios.post(
      `${apiUrl}/api/orders`,
      order,
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.status !== 201) {
      throw new Error(response.data.message);
    }

    return response.data;
  } catch (err) {
    return {
      error: err.response?.data?.message || err.message,
    };
  }
};



export const getOrder = async (_id) => {
  try {
    const { token } = getUserInfo();
    const response = await axios.get(  
       `${apiUrl}/api/orders/${_id}`,
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      }
    );

     if (response.status !== 200) {
      throw new Error(response.data.message);
    }

    return response.data;
  } catch (err) {
    return { error: err.response?.data?.message || err.message };
  }
};


export const getPaystackKey = async () => {
  try {
    const response = await axios.get(`${apiUrl}/api/paystack/publickey`, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.status !== 200) {
      throw new Error(response.data.message || "Failed to fetch Paystack key");
    }

    console.log(response.data)

    return response.data.publicKey; // return the key
  } catch (error) {
    console.error("Error fetching Paystack key:", error.message);
    throw error;
  }
};


export const onPaymentSuccess = async (reference, orderId) => {
  try {
    const { token } = getUserInfo(); // ✅ ensure you attach JWT

    const response = await axios.post(
      `${apiUrl}/api/paystack/verifypay`,
      { reference, orderId },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,  // ✅ add auth
        },
      }
    );

    if (response.data.status === "success") {
      // Return true so caller knows it worked
      return true;
    } else {
      showMessage("⚠️ Payment verification failed");
      return false;
    }
  } catch (error) {
    console.error("Error verifying payment:", error);
    showMessage("❌ Payment verification error");
    return false;
  }
};




export const getMyOrders = async () => {
  try {
    const { token } = getUserInfo();
    
    console.log('Making request to /api/orders/mine');
    console.log('Token exists:', !!token);
    
    const response = await axios.get(`${apiUrl}/api/orders/mine`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    console.log('Response status:', response.status);
    console.log('Response data:', response.data);
    
    return response.data;
  } catch (err) {
    console.error('Error details:', err);
    console.error('Error response:', err.response);
    
    return {
      error: err.response?.data?.message || err.message || "Error retrieving orders",
    };
  }
};



export const getAllOrders = async () => {
  try {
    const { token } = getUserInfo();
    const { data } = await axios.get(`${apiUrl}/api/orders/allmine`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return data;
  } catch (err) {
    return {
      error: err.response ? err.response.data.message : err.message,
    };
  }
};

/*export const onPaymentSucces = async (paymentResult, orderId) => {
  try {
    const { token } = getUserInfo();
    const response = await axios({
      url: `${apiUrl}/api/orders/${orderId}/pay`,
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      data: paymentResult,
    });

    if (response.status !== 200) {
      throw new Error(response.data.message || 'Payment update failed');
    }

    return response.data;
  } catch (err) {
    return { error: err.response ? err.response.data.message : err.message };
  }
};*/

/*
export const getNewArrivals = async () => {
  try {
    const { data } = await axios.get("/api/products/new-arrivals");
    return data;
  } catch (err) {
    console.error("Error fetching new arrivals:", err);
    return [];
  }
};
*/

export const trackVisitor = async () => {
  try {
    await axios.post(`${apiUrl}/api/visitors/track`);
  } catch (err) {
    console.error("Visitor tracking failed", err.message);
  }
};


export const getDailyVisitors = async () => {
  try {
    const { token } = getUserInfo();
    const response = await axios.get(`${apiUrl}/api/visitors/daily`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (err) {
    return { error: err.response ? err.response.data.message : err.message };
  }
};


export const getAllProducts = async () => {
  try {
    const { token } = getUserInfo();
    const { data } = await axios.get(`${apiUrl}/api/products/all`, {
         headers: { Authorization: `Bearer ${token}` },
    });
    return data; // { products, categories }
  } catch (err) {
    return { error: err.message };
  }
};


// ✅ Get all categories
export const getCategories = async () => {
  try {
    const response = await axios.get(`${apiUrl}/api/categories`);
    return response.data;
  } catch (err) {
    return { error: err.message };
  }
};

// ✅ Create a category
export const createCategory = async (categoryData) => {
  try {
    const response = await axios.post(`${apiUrl}/api/categories/add`, categoryData, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (err) {
    return { error: err.message };
  }
};


export const getAllUsers = async () => {
  try {
    const { data } = await axios.get(`${apiUrl}/api/users`);
    return data;
  } catch (err) {
    return { error: err.message };
  }
};



export const getDashboardSummary = async () => {
  try {
    const { data } = await axios.get(`${apiUrl}/api/dashboard/summary`);
    return data;
  } catch (err) {
    return { error: err.response?.data?.message || err.message };
  }
};


// ✅ Update stock

export const updateProductStock = async (_id, qtyChange) => {
  try {
    const { token } = getUserInfo();  // ✅ pull token from stored user
    const { data } = await axios.put(
      `${apiUrl}/api/products/${_id}/stock`,
      { qtyChange },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return data;
  } catch (err) {
    return { error: err.response?.data?.message || err.message };
  }
};


// 📌 Get stock history for a single product
export const getAllStockHistory = async () => {
  try {
    const { token } = getUserInfo();
    const { data } = await axios.get(`${apiUrl}/api/products/stock/history`, {
      headers: {
        Authorization: `Bearer ${token}`, // only admins should access
      },
    });
    return data; // { success, data: [...] }
  } catch (err) {
    console.error("❌ Stock history fetch error:", err);
    return { error: err.response?.data?.message || err.message };
  }
};




// ✅ Subscribe to newsletter
export const subscribeNewsletter = async (email) => {
  try {
    const { data } = await axios.post(`${apiUrl}/api/newsletter`, { email });
    return data; // { message, email }
  } catch (err) {
    // forward server error message if exists
    if (err.response && err.response.data && err.response.data.message) {
      throw new Error(err.response.data.message);
    }
    throw new Error(err.message || "Something went wrong");
  }
};

// ✅ Get all subscribers (admin use)
export const getSubscribers = async () => {
  try {
    const { data } = await axios.get(`${apiUrl}/api/newsletter`);
    return data;
  } catch (err) {
    throw new Error(err.message || "Unable to fetch subscribers");
  }
};

export const sendNewsletter = async (subject, message) => {
  try {
    const res = await axios.post(`${apiUrl}/api/newsletter/sendmessage`, { subject, message });
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message);
  }
};

export const requestPasswordReset = async (email) => {
  try {
    const { data } = await axios.post(`${apiUrl}/api/users/forgot-password`, { email });
    return data;
  } catch (err) {
    return { error: err.response?.data?.message || err.message };
  }
};



// Validate reset token
export const validateResetToken = async (token) => {
  try {
    const response = await axios.get(`${apiUrl}/api/users/reset-password/${token}/validate`);
    return response.data; // Axios automatically parses JSON
  } catch (error) {
    console.error('Token validation error:', error);
    throw new Error(error.response?.data?.message || 'Network error during token validation');
  }
};


// Reset password
export const resetPassword = async (token, passwordData) => {
  try {
    const response = await axios.post(
      `${apiUrl}/api/users/reset-password/${token}`,
      passwordData, // this is the request body
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data; // Axios already parses JSON
  } catch (error) {
    console.error('Reset password error:', error);
    throw new Error(error.response?.data?.message || 'Network error during password reset');
  }
};



export const getNewInProducts = async () => {
  try {
    const response = await axios.get(`${apiUrl}/api/products/newstocks`);
    return response.data;
  } catch (err) {
    console.error('Error fetching new stocks:', err.message);
    // Return an empty array on network failure so Promise.all still resolves
    return []; 
  }
};