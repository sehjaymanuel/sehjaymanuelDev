import express from 'express'; 
import expressAsyncHandler from 'express-async-handler';
import Category from '../models/categoriesModel.js';


const categoryRouter = express.Router();



// GET all categories
categoryRouter.get('/', async (req, res) => {
  try {
    const categories = await Category.find({});
    res.send(categories);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

// GET single category by ID
categoryRouter.get('/:_id', async (req, res) => {
  try {
    const category = await Category.findById(req.params._id);
    if (category) {
      res.send(category);
    } else {
      res.status(404).send({ message: 'Category not found' });
    }
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});


// ✅ Create a new category
categoryRouter.post(
  "/add",
  expressAsyncHandler(async (req, res) => {
    const category = new Category({
      name: req.body.name,
      image: req.body.image, // optional if you want category images
    });
    const createdCategory = await category.save();
    res.status(201).send(createdCategory);
  })
);


export default categoryRouter;
