import Payment from '../models/Payment.js';
import Appointment from '../models/Appointment.js';

// @desc    Create a new payment (Patient pays for an appointment)
// @route   POST /api/payments
// @access  Private (Patient)
export const createPayment = async (req, res) => {
    try {
        const { appointmentId, amount, method, notes } = req.body;

        if (!appointmentId || !amount) {
            return res.status(400).json({ message: 'Please provide appointment and amount.' });
        }

        // Verify appointment exists and belongs to this patient
        const appointment = await Appointment.findById(appointmentId)
            .populate('doctor', 'name email')
            .populate('patient', 'name email');

        if (!appointment) {
            return res.status(404).json({ message: 'Appointment not found.' });
        }

        if (appointment.patient._id.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to pay for this appointment.' });
        }

        // Check if already paid
        const existingPayment = await Payment.findOne({ appointment: appointmentId, status: 'Paid' });
        if (existingPayment) {
            return res.status(400).json({ message: 'This appointment has already been paid.' });
        }

        const payment = new Payment({
            appointment: appointmentId,
            patient: req.user._id,
            doctor: appointment.doctor._id,
            amount,
            method: method || 'Cash',
            status: 'Paid',
            notes: notes || '',
        });

        const savedPayment = await payment.save();

        await savedPayment.populate('appointment', 'date time type mode status');
        await savedPayment.populate('patient', 'name email');
        await savedPayment.populate('doctor', 'name email');

        res.status(201).json(savedPayment);
    } catch (error) {
        res.status(500).json({ message: 'Server error: ' + error.message });
    }
};

// @desc    Get all payments for the logged-in patient
// @route   GET /api/payments/mine
// @access  Private (Patient)
export const getMyPayments = async (req, res) => {
    try {
        const payments = await Payment.find({ patient: req.user._id })
            .populate('appointment', 'date time type mode status')
            .populate('doctor', 'name email')
            .sort({ createdAt: -1 });

        res.json(payments);
    } catch (error) {
        res.status(500).json({ message: 'Server error: ' + error.message });
    }
};

// @desc    Get all payments visible to a doctor (payments for their appointments)
// @route   GET /api/payments/doctor
// @access  Private (Doctor/Admin)
export const getDoctorPayments = async (req, res) => {
    try {
        let payments = [];

        if (req.user.role === 'admin') {
            // Admin sees all
            payments = await Payment.find({})
                .populate('appointment', 'date time type mode status')
                .populate('patient', 'name email')
                .populate('doctor', 'name email')
                .sort({ createdAt: -1 });
        } else {
            // Doctor sees only their own patients' payments
            payments = await Payment.find({ doctor: req.user._id })
                .populate('appointment', 'date time type mode status')
                .populate('patient', 'name email')
                .populate('doctor', 'name email')
                .sort({ createdAt: -1 });
        }

        res.json(payments);
    } catch (error) {
        res.status(500).json({ message: 'Server error: ' + error.message });
    }
};

// @desc    Get a single payment by ID
// @route   GET /api/payments/:id
// @access  Private
export const getPaymentById = async (req, res) => {
    try {
        const payment = await Payment.findById(req.params.id)
            .populate('appointment', 'date time type mode status')
            .populate('patient', 'name email')
            .populate('doctor', 'name email');

        if (!payment) {
            return res.status(404).json({ message: 'Payment not found.' });
        }

        // Only allow patient, the doctor, or admin
        const isOwner = payment.patient._id.toString() === req.user._id.toString();
        const isDoctor = payment.doctor._id.toString() === req.user._id.toString();
        if (!isOwner && !isDoctor && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized.' });
        }

        res.json(payment);
    } catch (error) {
        res.status(500).json({ message: 'Server error: ' + error.message });
    }
};
