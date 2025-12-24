import express from 'express';
import {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
  trackOrder,
} from '../controllers/orderController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.post('/', createOrder);
router.get('/track/:trackingNumber', trackOrder);
router.get('/:id', getOrderById);

// Protected routes (Admin only)
router.get('/', protect, getAllOrders);
router.put('/:id', protect, updateOrderStatus);

export default router;
