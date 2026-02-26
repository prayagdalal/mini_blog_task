import express from 'express';
import { getPosts, createPost, deletePost } from '../controllers/postController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes (can be protected later)
router.route('/')
  .get(getPosts)
  .post(createPost); // Add protect middleware when auth is ready: .post(protect, createPost)

router.route('/:id')
  .delete(deletePost); // Add protect middleware when auth is ready: .delete(protect, deletePost)

export default router;
