import express from 'express';
import { getAvailableOrders, acceptOrder, completeOrder, createOrder } from '../controllers/orderController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getAvailableOrders);
router.post('/', createOrder); // Open for seeding/testing
router.put('/:id/accept', protect, acceptOrder);
router.put('/:id/complete', protect, completeOrder);

export default router;
