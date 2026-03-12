import express from 'express';
import { getActivityLog } from '../controllers/activityController.js';
import auth from '../middleware/auth.js';
import checkRole from '../middleware/role.js';

const router = express.Router();

router.get('/', auth, checkRole('Administrator'), getActivityLog);

export default router;
