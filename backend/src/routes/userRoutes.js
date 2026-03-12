import express from 'express';
import { getUsers, createUser, updateUser, deleteUser, updateProfile, changePassword } from '../controllers/userController.js';
import auth from '../middleware/auth.js';
import checkRole from '../middleware/role.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.get('/', auth, checkRole('Administrator', 'HOD', 'Dean', 'ICT'), getUsers);
router.post('/', auth, checkRole('Administrator', 'HOD', 'Dean'), createUser);
router.post('/upload-avatar', auth, checkRole('Administrator', 'HOD', 'Dean'), upload.single('avatar'), (req, res) => {
  if (!req.file) return res.status(400).json({ msg: 'No file uploaded' });
  const url = `/uploads/${req.file.filename}`;
  res.json({ url });
});
router.put('/profile', auth, updateProfile);
router.put('/change-password', auth, changePassword);
router.put('/:id', auth, checkRole('Administrator', 'HOD', 'Dean'), updateUser);
router.delete('/:id', auth, checkRole('Administrator'), deleteUser);

export default router;
