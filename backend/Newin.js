
import mongoose from "mongoose";

const categoryMap = {

 "Shirts" : "6a555a749a087b12a6a7b5e6",         
 "Trousers" : "6a555a749a087b12a6a7b5e7",
 "Shoes" : "6a555a749a087b12a6a7b5e8",
     
 };

export const newInRawData = [
  {
    id: "444444444444444444444401",
    name: "Oversized Vintage Jacket",
    slug: "Newinshirt",
    price: 15000,
    desc: "Heavyweight SPORTY shirt with distressed detailing.",
    rating: 4.8,
    numReviews: 4,
    mainImageCount: 1,
    imageCount: 3,
    countInStock: 15,
    sizes: ["S", "M", "L", "XL"],
    colors: ["black", "blue"],
    category: new mongoose.Types.ObjectId(categoryMap["Shirts"]),
  },
  {
    id: "444444444444444444444402",
    name: "Cargo Track Pants",
    slug: "newinshoe",
    price: 32000,
    desc: "Relaxed fit tactical SNEAKERS with adjustable drawstring hem.",
    rating: 4.2,
    numReviews: 9,
    mainImageCount: 1,
    imageCount: 1,
    countInStock: 8,
    sizes: ["S", "M", "L", "XL"],
    colors: [ "green"],
    category: new mongoose.Types.ObjectId(categoryMap["Shoes"]),
  },
  
   
];

export const newInProducts = newInRawData.map((item) => ({
  ...item,
  img: Array.from(
    { length: item.mainImageCount || 1 },
    (_, i) => `/public/img/products/${item.slug}/main${i + 1}.jpg`
  ),
  images: Array.from(
    { length: item.imageCount || 0 },
    (_, i) => `/public/img/products/${item.slug}/${i + 1}.jpg`
  ),
}));