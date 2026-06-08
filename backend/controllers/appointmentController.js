import Appointment from '../models/Appointment.js';

// @desc    Create a new appointment
// @route   POST /api/appointments
// @access  Private
export const createAppointment = async (req, res) => {
    try {
        const { doctor, date, time, type, mode } = req.body;

        if (!doctor || !date || !time) {
            return res.status(400).json({ message: 'Please provide doctor, date, and time.' });
        }

        const appointment = new Appointment({
            patient: req.user._id,
            doctor,
            date,
            time,
            type,
            mode
        });

        const createdAppointment = await appointment.save();

        // Populate doctor info for the response
        await createdAppointment.populate('doctor', 'name email role');
        
        res.status(201).json(createdAppointment);
    } catch (error) {
        res.status(500).json({ message: 'Server error: ' + error.message });
    }
};

// @desc    Get appointments for the logged in user
// @route   GET /api/appointments
// @access  Private
export const getAppointments = async (req, res) => {
    try {
        let appointments = [];

        // Patients see only their own appointments
        if (req.user.role === 'patient') {
            appointments = await Appointment.find({ patient: req.user._id })
                .populate('doctor', 'name email')
                .populate('patient', 'name email')
                .sort({ date: 1, time: 1 });
        } 
        // Doctors see only their own appointments
        else if (req.user.role === 'doctor') {
            appointments = await Appointment.find({ doctor: req.user._id })
                .populate('doctor', 'name email')
                .populate('patient', 'name email')
                .sort({ date: 1, time: 1 });
        } 
        // Admins can see all appointments
        else if (req.user.role === 'admin') {
            appointments = await Appointment.find({})
                .populate('doctor', 'name email')
                .populate('patient', 'name email')
                .sort({ date: 1, time: 1 });
        }

        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: 'Server error: ' + error.message });
    }
};

// @desc    Update appointment status
// @route   PUT /api/appointments/:id/status
// @access  Private (Doctor/Admin)
export const updateAppointmentStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        // Only let doctors assigned to the appointment or admins update it
        if (req.user.role === 'doctor' && appointment.doctor.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to update this appointment' });
        }

        appointment.status = status || appointment.status;
        const updatedAppointment = await appointment.save();
        
        // Populate fields
        await updatedAppointment.populate('doctor', 'name email');
        await updatedAppointment.populate('patient', 'name email');

        res.json(updatedAppointment);
    } catch (error) {
        res.status(500).json({ message: 'Server error: ' + error.message });
    }
};
