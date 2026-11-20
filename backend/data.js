import mongoose from "mongoose";


const categoryMap = {

 "Shirts" : "6a555a749a087b12a6a7b5e6",         
 "Trousers" : "6a555a749a087b12a6a7b5e7",
 "Shoes" : "6a555a749a087b12a6a7b5e8",
     
 };

 
      
  export  const rawData  = [
            { 
        
    
    id:"111111111111111111111111",
    name:"Loose-Fitting Denim Pants",
    slug: "black thickjeans",
    price: 20000,
    desc:  "American-Style Loose-Fitting Denim Pants, Featuring a Vintage Distressed Wash, Fashionable And Versatile Black Wide-Leg Trousers, Suitable for Both Men And Women (Belt And Additions Not Included)",
    rating: 4.0,
    numReviews: 6,
    mainImageCount: 2, // Added this to be safe
    countInStock: 20,
    sizes: ["S", "M", "L", "XL"], 
    category: new mongoose.Types.ObjectId(categoryMap["Trousers"]),
    
},
{
    id:"222222222222222222222222",
    name:"T-Shirt",
    slug: "crew neck tshirt1",
    price:13000,
    desc: "Men'S New T-Shirt, Loose Drop-Shoulder Short-Sleeve Style, Pure White Base with Black-And-White Grainy Portrait Pattern Decorated with MUTED Lettering. The Eye-Covered Design Has a Street-Style Cool Vibe",
    rating: 4.1,
    numReviews: 11,
    mainImageCount: 1,
    imageCount: 4, // This product has 3 thumbnails
    countInStock: 10,
    sizes: ["S", "M", "L", "XL"], 
     colors:[ "red",  "blue",  "black",  "green", ],
    category: new mongoose.Types.ObjectId(categoryMap["Shirts"]),
},
{
    id:"333333333333333333333333",
        name:"crew neck tshirt",
        slug: "crew neck tshirt",
        price:30000,
        desc: "New Slim-Fit Stretch Breathable Quick- Versatile American Trendy Casual Sports T-Shirt for Men",
        rating: 2.5,
        numReviews: 130,
        mainImageCount: 1,
        imageCount: 3, // This product has 3 thumbnails
        countInStock:7 ,
        sizes: ["S", "M", "L", "XL"], 
        colors:[ "red",  "blue",  "black",  "green", ],
       category: new mongoose.Types.ObjectId(categoryMap["Shirts"]),
},
  
{
    id:"333333333333333333333331",
    name:"cropped longsleeve buttonup",
    slug: "cropped longsleeve buttonup",
    price:26000,
    desc: "INCERUN Men Classic Shirt Solid Turndown Collar Long Sleeve Single Breasted Pockets Thin Work Shirt Without Tied",
    rating: 1.5,
    numReviews: 24,
    mainImageCount: 1,
    imageCount: 3, // This product has 3 thumbnails
    countInStock: 0,
    sizes: ["S", "M", "L", "XL"], 
     colors:[ "red",  "blue",  "black",  "green", ],
    category: new mongoose.Types.ObjectId(categoryMap["Shirts"]),

},
{
    id:"333333333333333333333332",
        name:"cropped stripped longsleeve buttonup",
        slug: "cropped stripped longsleeve buttonup",
        price:64000,
        desc: "Summer Top Featuring an Oversized Drop Shoulder Design with Vertical Stripes, Perfect for Layering And Streetwear",
        rating: 3.5,
        numReviews: 18,
        mainImageCount: 1,
        countInStock: 3,
        sizes: ["S", "M", "L", "XL"], 
         colors:[ "red",  "blue",  "black",  "green", ],
        category: new mongoose.Types.ObjectId(categoryMap["Shirts"]),
},

{
    id:"333333333333333333333334",
    name:"gray trouser",
    slug: "gray trouser",
    price:10000,
    desc: "Straight-Leg Casual Trousers - Classic-fit Trousers in Textured Fabric with Back Pocket Detailing ",
    rating: 2.0,
    numReviews: 7,
    mainImageCount: 1,
    countInStock: 2,
    sizes: ["S", "M", "L", "XL"], 
     colors:[ "red",  "blue",  "black",  "green", ],
    category: new mongoose.Types.ObjectId(categoryMap["Trousers"]),
},
{
    id:"333333333333333333333335",
        name:"Jeans",
        slug: "light colour softjeans",
        price:75000,
        desc: "Jeans Unisex Individual Fashion Hot Drill Craft Same-Tone Waist Rope Accessory Street Fashion Light Luxury Premium Feel Y2K",
        rating: 5.0,
        numReviews: 12,
        mainImageCount: 2,
        countInStock: 7,
        sizes: ["S", "M", "L", "XL"], 
         colors:[ "red",  "blue",  "black",  "green", ],
        category: new mongoose.Types.ObjectId(categoryMap["Trousers"]),
},

{
    id:"333333333333333333333336",
    name:"longsleeve buttonup",
    slug: "longsleeve buttonup",
    price:45000,
    desc: "Stylish Solid Lapel Long Sleeve Front Buttons Loose Thin Simple Formal Work Leisure Crop Shirt",  
    rating: 4.0,
    numReviews: 3,
    mainImageCount: 1,
    imageCount: 3, // This product has 3 thumbnails
    countInStock: 10,
    sizes: ["S", "M", "L", "XL"], 
    colors:[ "red",  "blue",  "black",  "green", ],
    category: new mongoose.Types.ObjectId(categoryMap["Shirts"]),
},
{
        id:"333333333333333333333337",
        name:"High Top Super Chunky Sole High Top",
        slug:"multicolor hightops",
        price:35000,
        desc: "High Top Super Chunky Sole High Top Sneakers Black And White Lace Up Shoes Men'S Fashion Couple Casual Shoes",
        rating: 3.0,
        numReviews: 8,
        mainImageCount: 1,
        imageCount: 3, // This product has 3 thumbnails
        countInStock: 11,
        sizes: ["S", "M", "L", "XL"], 
        colors:[ "red",  "blue",  "black",  "green", ],
        category: new mongoose.Types.ObjectId(categoryMap["Shoes"]),
},

{
    id:"333333333333333333333338",
    name:"Fashionable Trouser",
    slug: "plain black trouser",
    price:95000,
    desc: "Design Fashionable New Loose Straight Casual Long Trousers",
    rating: 3.5,
    numReviews: 15,
    mainImageCount: 1,
    imageCount: 2, // This product has 3 thumbnails
    sizes: ["S", "M", "L", "XL"], 
    colors:[ "gray",  "black", ],
    category: new mongoose.Types.ObjectId(categoryMap["Trousers"]),
},
{
    id:"333333333333333333333339",
        name:"New Trendy Fashion Men'S Knit Short Sleeve",
         slug: "short hand polo shirt3",
        price:85000,
        desc: "New Trendy Fashion Men'S Knit Short Sleeve, Business Style Summer Clothing Button-Up Polo Collar Striped Contrast Men'S Pullover Sweater, Back to School Office Commute Vacation Travel Outfit",
        rating: 2.5,
        mainImageCount: 1,
        imageCount: 3, // This product has 3 thumbnails
        numReviews: 17,
        countInStock: 6,
        sizes: ["S", "M", "L", "XL"], 
        colors:[ "red",  "blue",  "black",  "green", ],
        category: new mongoose.Types.ObjectId(categoryMap["Shirts"]),
},

{
    id:"333333333333333333333313",
    name:"casual shirt",
     slug: "shorthand polo shirt",
    price:55000,
    desc: "Knit Short Sleeve Polo Shirt Men'S Summer New Solid Color Lapel Outer Short Sleeve Sweater Men'S Clothing",
    rating: 4.0,
    numReviews: 12,
    mainImageCount: 1,
    imageCount: 4, // This product has 3 thumbnails
    countInStock: 6,
    sizes: ["S", "M", "L", "XL"],
     colors:[ "red",  "blue",  "black",  "green", ], 
    category: new mongoose.Types.ObjectId(categoryMap["Shirts"]),
},
{
    id:"333333333333333333333323",
        name:"Men'S Striped Shirt",
         slug: "shorthand polo shirt1",
        price:15900,
        desc: "Men'S Striped Short-Sleeve Polo Knit Sweater",
        rating: 2.5,
        numReviews: 19,
        mainImageCount: 1,
        imageCount: 3, // This product has 3 thumbnails
        countInStock: 6,
        sizes: ["S", "M", "L", "XL"], 
         colors:[ "red",  "blue",  "black",  "green", ],
       category: new mongoose.Types.ObjectId(categoryMap["Shirts"]),
},

{
    id:"333333333333333333333343",
    name:"casual shirt",
     slug: "shorthand polo shirt2",
    price:30000,
    desc: "Stylish Retro Classic, Versatile Polo Short-Sleeve Punk Style Printed T-Shirt, Men'S Polo",
    rating: 1.5,
    numReviews: 14,
    mainImageCount: 1,
    imageCount: 2, // This product has 2 thumbnails
    countInStock: 6,
    sizes: ["S", "M", "L", "XL"], 
     colors:[ "red",  "blue",  "black",  "green", ],
    category: new mongoose.Types.ObjectId(categoryMap["Shirts"]),
},
{
    id:"333333333333333333333353",
        name:"Patchwork Denim Trousers",
         slug: "soft jeans",
        price:20000,
        desc: "Patchwork Denim Trousers, Double-stitched Design Pants",
        rating: 4.5,
        numReviews: 13,
        mainImageCount: 1,
        imageCount: 2, // This product has 3 thumbnails
        countInStock: 6,
        sizes: ["S", "M", "L", "XL"], 
         colors:[ "blue",  "black",  ],
        category: new mongoose.Types.ObjectId(categoryMap["Pants"]),
},

{
    id:"333333333333333333333363",
    name:"Knit Regular Fit Casualshirt",
     slug: "Thick cotton screwneck shirt",
    price: 25000,
    desc: "New Pullover Short Sleeve Men's Fabric Knit Regular Fit Casual T-Shirt Solid Color Light Mature Base Round Neck Knit Sweater",
    rating: 3.5,
    numReviews: 15,
    mainImageCount: 1,
    imageCount: 3, // This product has 3 thumbnails
    countInStock: 6,
    sizes: ["S", "M", "L", "XL"], 
     colors:[ "black",  "white",  "gray", ],
   category: new mongoose.Types.ObjectId(categoryMap["Pants"]),
},
{
    id:"333333333333333333333373",
        name:"shoe",
         slug: "Thicksole coperate blackshoe",
        price:50000,
        desc: "Business Casual Dress Shoes",
        rating: 1.5,
        numReviews: 16,
        mainImageCount: 2,
        countInStock: 6,
        sizes: ["S", "M", "L", "XL"], 
         colors:[ "black",  ],
        category: new mongoose.Types.ObjectId(categoryMap["Shoes"]),
},

{
    id:"333333333333333333333383",
    name:"vans sneakers",
     slug: "vans sneakers",
    price:100000,
    desc: "Vans New Filmore Black Retro Minimalist Casual Men's Skate Shoes Sneakers VN0A3MTJIJU",
    rating: 3.5,
    numReviews: 12,
    mainImageCount: 1,
    countInStock: 6,
    sizes: ["S", "M", "L", "XL"], 
     colors:[ "black",  ],
   category: new mongoose.Types.ObjectId(categoryMap["Shoes"]),
},
{
    id:"333333333333333333333393",
        name:"Striped trouser",
         slug: "white jeans with blue strips", //try and always add - in btw words
        price:45000,
        desc: "Striped Wide-Leg High-Waisted Suit Pants",
        rating: 4.5,
        numReviews: 18,
        mainImageCount: 1,
        imageCount: 3, // This product has 3 thumbnails
        countInStock: 6,
        sizes: ["S", "M", "L", "XL"], 
         colors:[ "red",  "blue",  "black",  "green", ],
        category: new mongoose.Types.ObjectId(categoryMap["Pants"]),
},
{
    id:"333333333333333333333133",
        name:"Thick-Soled Men'S Shoes Casual Height-Increasing Sports Shoes",
         slug: "white sneakers",
        price:46000,
        desc: "Fashion Trendy Perfect Choice Men'S Breathable Lightweight New Thick-Soled Men'S Shoes Casual Height-Increasing Sports Shoes",
        rating: 4.5,
        numReviews: 18,
        mainImageCount: 1,
        imageCount: 2, // This product has 2 thumbnails
        countInStock: 6,
        sizes: ["S", "M", "L", "XL"], 
         colors:[ "red",  "blue",  "black",  "green", ],
        category: new mongoose.Types.ObjectId(categoryMap["Shoes"]),
},
];

// 2. Export the "mapped" version that automatically generates the image paths
export const shopItemsData = rawData.map((item) => ({
  ...item,
  
  // Main image is always there
 // img: [`/img/products/${item.id}_main.jpg`],
 // 1. Generate an array of Main Images (e.g., p01_main_1.jpg, p01_main_2.jpg)
  img: Array.from({ length: item.mainImageCount || 1 }, (_, i) => 
    `/public/img/products/${item.slug}/main${i + 1}.jpg` 
  ),
  //n the function (_, i), the first part (_) represents the Value of the array item, and the second part (i) represents the Index (0, 1, 2...).
  // Thumbnails are generated based on the imageCount
  images: Array.from({ length: item.imageCount || 0 }, (_, i) => 
    `/public/img/products/${item.slug}/${i + 1}.jpg`
  ),
}));


//the / at the front of main ND $
//Before, your code looked for: /img/crew neck tshirt1main1.jpg (Stuck together)

//With this change, it looks for: /img/crew neck tshirt1/main1.jpg (Navigates cleanly inside the directory)

//For the "casual shirt" (imageCount: 4): It creates an array with _1.jpg, _2.jpg, _3.jpg, and _4.jpg.
//In programming, loops start at 0. Since you probably want your images named _1, _2, _3, we add + 1 to the count.Loop 1: $0 + 1 = \mathbf{1}$Loop 2: $1 + 1 = \mathbf{2}$
// Example check in your HTML template
