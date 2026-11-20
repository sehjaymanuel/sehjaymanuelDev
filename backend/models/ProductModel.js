 import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { 
      type: String, 
      required: true, 
      unique: true // ⚡ This marks it as required, prevents duplicates, AND indexes it automatically!
    },
    price: { type: Number, required: true },
    desc: { type: String, required: true },
    img: [{ type: String, required: true }],
    images: [String],
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
    countInStock: { type: Number, default: 0 },
    sizes: [String],
    colors: [String],
    category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    index: true // ⚡ 1. Added Index: makes finding products by category ID lightning fast!
    },

  },
  {
    timestamps: true
  }
);
// ⚡ 2. Added Index for Sorting: 
// The { timestamps: true } option creates a 'createdAt' field automatically.
// If you sort items by "Newest" on your frontend, add this index right here:
productSchema.index({ createdAt: -1 });

const Product = mongoose.model('Product', productSchema);

export default Product;
