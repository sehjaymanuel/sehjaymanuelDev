import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Category from './models/categoriesModel.js';



dotenv.config();

const categories = [
  {
    name: 'Clothing',
    description: 'Casual and stylish wear',
    image: '/images/categories/clothing.jpg'
  },
  {
    name: 'Fabrics',
    description: 'High quality fabrics for all seasons',
    image: '/images/categories/fabrics.jpg'
  },
  {
    name: 'Pants',
    description: 'Comfortable pants and trousers',
    image: '/images/categories/pants.jpg'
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
