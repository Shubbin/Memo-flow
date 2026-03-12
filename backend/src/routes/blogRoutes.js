import express from 'express';
import { getBlogPosts, getBlogPostById, createBlogPost } from '../controllers/blogController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.get('/', getBlogPosts);
router.get('/:id', getBlogPostById);
router.post('/', auth, createBlogPost);

export default router;
