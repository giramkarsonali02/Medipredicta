import express from 'express';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';
import {
    createPayment,
    getMyPayments,
    getDoctorPayments,
    getPaymentById,
} from '../controllers/paymentController.js';

const router = express.Router();

// POST /api/payments — Patient creates a payment
router.post('/', protect, authorizeRoles('patient'), createPayment);

// GET /api/payments/mine — Patient views their own payments
router.get('/mine', protect, authorizeRoles('patient'), getMyPayments);

// GET /api/payments/doctor — Doctor/Admin views patient payments
router.get('/doctor', protect, authorizeRoles('doctor', 'admin'), getDoctorPayments);

// GET /api/payments/:id — Single payment by ID
router.get('/:id', protect, getPaymentById);

export default router;
