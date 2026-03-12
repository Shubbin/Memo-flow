import express from 'express';
import { getAISuggestions, chatWithAssistant } from '../controllers/aiController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// @route   POST api/ai/suggest
// @desc    Get AI suggestions for memo content
// @access  Private
router.post('/suggest', auth, getAISuggestions);

// @route   POST api/ai/chat
// @desc    Chat with the AI Assistant
// @access  Private
router.post('/chat', auth, chatWithAssistant);

export default router;
