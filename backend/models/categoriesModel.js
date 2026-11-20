 import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,// ⚡ Already automatically indexed by MongoDB!
      trim: true
    },
    description: {
      type: String,
      default: ''
    },
    image: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

// ⚡ Add this index to make sorting categories by "Newest First" ultra-fast
categorySchema.index({ createdAt: -1 });

const Category = mongoose.model('Category', categorySchema);

export default Category;
