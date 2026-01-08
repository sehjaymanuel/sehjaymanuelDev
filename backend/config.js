/*const response = await axios.post(`${apiUrl}/api/users/signin`, {
  email,
  password
}, {   this is from api frontend
  headers: {
    'Content-Type': 'application/json'
  }
}); 
*/
import dotenv from 'dotenv'

 dotenv.config();

 export default {
    MONGODB_URL: process.env.MONGODB_URL || 'mongodb://localhost:27017/website2db',
    PORT: process.env.PORT || 3000,
    JWT_SECRET: process.env.JWT_SECRET,
    PAYSTACK_SECRET_KEY: process.env.PAYSTACK_SECRET_KEY,
    PAYSTACK_PUBLIC_KEY: process.env.PAYSTACK_PUBLIC_KEY,
    EMAIL_USER: process.env.EMAIL_USER,
    EMAIL_PASS: process.env.EMAIL_PASS,
    GOOGLE_CLIENT_SECRET:process.env.GOOGLE_CLIENT_SECRET,
    GOOGLE_CLIENT_ID:process.env.GOOGLE_CLIENT_ID,
    SESSION_SECRET:process.env.SESSION_SECRET,


};