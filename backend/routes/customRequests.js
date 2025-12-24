import express from 'express';
import {
  getAllCustomRequests,
  getCustomRequestById,
  createCustomRequest,
  updateCustomRequest,
  deleteCustomRequest,
} from '../controllers/customRequestController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.post('/', createCustomRequest);

// Protected routes (Admin only)
router.get('/', protect, getAllCustomRequests);
router.get('/:id', protect, getCustomRequestById);
router.put('/:id', protect, updateCustomRequest);
router.delete('/:id', protect, deleteCustomRequest);

export default router;
