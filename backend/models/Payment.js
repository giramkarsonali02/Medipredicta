import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
    appointment: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Appointment',
        required: true,
    },
    patient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    doctor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    amount: {
        type: Number,
        required: true,
        min: 0,
    },
    method: {
        type: String,
        enum: ['Cash', 'Card', 'UPI', 'Net Banking'],
        default: 'Cash',
    },
    status: {
        type: String,
        enum: ['Paid', 'Pending', 'Failed'],
        default: 'Paid',
    },
    billNumber: {
        type: String,
        unique: true,
    },
    notes: {
        type: String,
        default: '',
    },
}, {
    timestamps: true,
});

// Auto-generate bill number before saving
paymentSchema.pre('save', function (next) {
    if (!this.billNumber) {
        const timestamp = Date.now().toString(36).toUpperCase();
        const random = Math.random().toString(36).substring(2, 6).toUpperCase();
        this.billNumber = `BILL-${timestamp}-${random}`;
    }
    next();
});

const Payment = mongoose.model('Payment', paymentSchema);

export default Payment;
