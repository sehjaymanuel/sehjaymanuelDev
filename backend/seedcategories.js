import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Category from './models/categoriesModel.js';



dotenv.config();

const categories = [
  {
    name: 'Shirts',
    description: 'Casual and stylish Shits',
    image: '/banners/catshirt.jpg'
  },
  {
    name: 'Trousers',
    description: 'High quality Trousers for all seasons',
    image: '/banners/cattrouser.jpg'
  },
  {
    name: 'Shoes',
    description: 'Comfortable foot wears',
    image: '/banners/catshoe.jpg'
  }
];

const importCategories = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    await Category.deleteMany();
   const insertedCategories = await Category.insertMany(categories); // ✅ Get inserted docs

    insertedCategories.forEach((cat) => {
      console.log(`${cat.name} => ${cat._id}`); // ✅ Show name and ID
    });

    console.log('Categories seeded!');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

importCategories();
