import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
    orderId: {
        type: String,
        required: true,
        unique: true
    },
    company: {
        type: String,
        required: true
    },
    type: {
        type: String,
        required: true
    },
    payout: {
        type: Number,
        required: true
    },
    weight: {
        type: String
    },
    pickupAddress: {
        name: String,
        address: String,
        contactName: String,
        contactPhone: String
    },
    dropoffAddress: {
        name: String,
        address: String,
        contactName: String,
        contactPhone: String
    },
    status: {
        type: String,
        enum: ['pending', 'accepted', 'picked_up', 'delivered', 'cancelled'],
        default: 'pending'
    },
    assignedDriver: {
        type: mongoose.Schema.Types.ObjectId,
        required: false,
        ref: 'User'
    },
    distance: {
        type: String
    },
    duration: {
        type: String
    }
}, {
    timestamps: true
});

const Order = mongoose.model('Order', orderSchema);

export default Order;
