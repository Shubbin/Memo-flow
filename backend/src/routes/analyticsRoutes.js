import express from 'express';
import { getAnalytics } from '../controllers/analyticsController.js';
import auth from '../middleware/auth.js';

import checkRole from '../middleware/role.js';

const router = express.Router();

router.get('/', auth, checkRole('Administrator', 'ICT', 'Dean', 'HOD'), getAnalytics);

export default router;
