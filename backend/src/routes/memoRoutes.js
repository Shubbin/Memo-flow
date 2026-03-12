import express from 'express';
import { getMemos, getMemoById, createMemo, updateMemo, deleteMemo, requestDeletion } from '../controllers/memoController.js';
import auth from '../middleware/auth.js';
import upload from '../middleware/upload.js';
import checkRole from '../middleware/role.js';

const router = express.Router();

// Public route to get public memos
router.get('/', (req, res, next) => {
  if (req.query.visibility === 'Public') {
    return getMemos(req, res);
  }
  // If not explicitly Public, require auth
  auth(req, res, next);
}, getMemos);

router.get('/:id', getMemoById);
router.post('/', auth, upload.array('attachments'), createMemo);
router.put('/:id', auth, upload.array('attachments'), updateMemo);
router.delete('/:id', auth, deleteMemo);
router.post('/:id/request-deletion', auth, checkRole('Administrator', 'Dean', 'HOD'), requestDeletion);

export default router;
