import express from 'express';
import { getFaculties } from '../controllers/facultyController.js';

const router = express.Router();

// Public route — no auth needed so public can filter memos by faculty/dept
router.get('/', getFaculties);

export default router;
