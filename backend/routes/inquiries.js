import express from 'express';
import {
  getAllInquiries,
  getInquiryById,
  createInquiry,
  deleteInquiry,
  updateInquiryStatus,
} from '../controllers/inquiryController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.post('/', createInquiry);

// Protected routes (Admin only)
router.get('/', protect, getAllInquiries);
router.get('/:id', protect, getInquiryById);
router.put('/:id', protect, updateInquiryStatus);
router.delete('/:id', protect, deleteInquiry);

export default router;
