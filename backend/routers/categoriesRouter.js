import express from 'express'; 
import expressAsyncHandler from 'express-async-handler';
import Category from '../models/categoriesModel.js';


const categoryRouter = express.Router();


//The code you posted (categoryRouter.get('/')) prepares the data. It goes to MongoDB, grabs all the categories, and sends them out as a list.
//Your Header.render uses Axios to go to the kitchen window (http://localhost:3000/api/categories), pick up that list, and show it to the customer on the menu.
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
//This code sits in the Backend, but it serves the Frontend Admin Dashboard.
//The Admin fills out a form on your website: Name: "Hats", Image: "hat.jpg".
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
