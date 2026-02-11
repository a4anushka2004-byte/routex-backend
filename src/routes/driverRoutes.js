import express from 'express';
import { getDriverProfile, updateDriverStatus, getWalletBalance } from '../controllers/driverController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/profile', protect, getDriverProfile);
router.put('/status', protect, updateDriverStatus);
router.get('/wallet', protect, getWalletBalance);

export default router;
