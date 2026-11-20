import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/ProductModel.js';
import { shopItemsData } from './data.js';


dotenv.config();

const importData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    await Product.deleteMany();//fresh restart anytime i seed inorder to avoid duplicates
    await Product.insertMany(shopItemsData);
    console.log('Data imported successfully!');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

importData();
