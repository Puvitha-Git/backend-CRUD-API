import express from 'express';
import axios from 'axios';
import Post from '../models/Post.js';

const router = express.Router();
// backend/routes/postRoutes.js
router.get('/init', async (req, res) => {
  try {
    const count = await Post.countDocuments();
    if (count === 0) {
      const { data } = await axios.get('https://jsonplaceholder.typicode.com/posts');
      // ✅ data is an array of 100 objects
      await Post.insertMany(data.slice(0, 10));       // <--- this line is critical
      return res.send('Imported all posts to MongoDB');
    }
    res.send('Data already present');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error importing data');
  }
});

// CRUD
router.get('/', async (_, res) => res.json(await Post.find()));
router.post('/', async (req, res) => res.json(await Post.create(req.body)));
router.put('/:id', async (req, res) =>
  res.json(await Post.findByIdAndUpdate(req.params.id, req.body, { new: true }))
);
router.delete('/:id', async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.sendStatus(204);
});

export default router;



