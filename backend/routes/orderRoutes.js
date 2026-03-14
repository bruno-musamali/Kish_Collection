import express from 'express';
import {
  confirmOrder,
  createCheckoutSession,
  getAllOrders,
  getMyOrders,
} from '../controllers/orderController.js';
import { adminOnly, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/checkout-session', protect, createCheckoutSession);
router.post('/confirm', protect, confirmOrder);
router.get('/my-orders', protect, getMyOrders);
router.get('/', protect, adminOnly, getAllOrders);

export default router;