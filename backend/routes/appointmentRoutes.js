import express from 'express';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';
import { 
    createAppointment, 
    getAppointments, 
    updateAppointmentStatus 
} from '../controllers/appointmentController.js';

const router = express.Router();

// GET all appointments for the logged in user, POST create new appointment
router.route('/')
    .get(protect, getAppointments)
    .post(protect, createAppointment);

// PUT update appointment status (only doctors and admins)
router.route('/:id/status')
    .put(protect, authorizeRoles('doctor', 'admin'), updateAppointmentStatus);

export default router;
