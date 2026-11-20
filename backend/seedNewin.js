import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { newInProducts } from './Newin.js';
import Product from './models/ProductModel.js';

dotenv.config();

const importNewIn = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);

    // NO deleteMany() HERE!

    // Insert only the new items
    await Product.insertMany(newInProducts);
      //await Product.deleteMany({ isNewIn: true });

    console.log('New In data imported successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding New In data:', error);
    process.exit(1);
  }
};

importNewIn();