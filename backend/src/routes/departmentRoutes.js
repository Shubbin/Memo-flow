import express from 'express';
import { getDepartments, createDepartment, updateDepartment, deleteDepartment } from '../controllers/departmentController.js';
import auth from '../middleware/auth.js';
import checkRole from '../middleware/role.js';

const router = express.Router();

router.get('/', auth, checkRole('Administrator', 'ICT', 'Dean', 'HOD'), getDepartments);
router.post('/', auth, checkRole('Administrator'), createDepartment);
router.put('/:id', auth, checkRole('Administrator'), updateDepartment);
router.delete('/:id', auth, checkRole('Administrator'), deleteDepartment);

export default router;
