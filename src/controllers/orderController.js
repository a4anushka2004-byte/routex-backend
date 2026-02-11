import Order from '../models/Order.js';
import User from '../models/User.js';

// @desc    Get available orders (pending)
// @route   GET /api/orders
// @access  Private (Driver)
const getAvailableOrders = async (req, res) => {
    try {
        const orders = await Order.find({ status: 'pending' });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Accept an order
// @route   PUT /api/orders/:id/accept
// @access  Private (Driver)
const acceptOrder = async (req, res) => {
    const order = await Order.findById(req.params.id);

    if (order) {
        if (order.status !== 'pending') {
            res.status(400).json({ message: 'Order already accepted or unavailable' });
            return;
        }

        order.assignedDriver = req.user._id;
        order.status = 'accepted';
        
        const updatedOrder = await order.save();
        res.json(updatedOrder);
    } else {
        res.status(404).json({ message: 'Order not found' });
    }
};

// @desc    Complete an order
// @route   PUT /api/orders/:id/complete
// @access  Private (Driver)
const completeOrder = async (req, res) => {
    const order = await Order.findById(req.params.id);

    if (order) {
        if (order.status === 'delivered') {
             res.status(400).json({ message: 'Order already completed' });
             return;
        }

        if (order.assignedDriver.toString() !== req.user._id.toString()) {
            res.status(401).json({ message: 'Not authorized to complete this order' });
            return;
        }

        order.status = 'delivered';
        await order.save();

        // Update Driver Wallet
        const driver = await User.findById(req.user._id);
        driver.walletBalance += order.payout;
        await driver.save();

        res.json({ message: 'Order completed', walletBalance: driver.walletBalance });
    } else {
        res.status(404).json({ message: 'Order not found' });
    }
};

// @desc    Create a new order (for testing/admin)
// @route   POST /api/orders
// @access  Public (or Admin protected in future)
const createOrder = async (req, res) => {
    const { orderId, company, type, payout, pickupAddress, dropoffAddress, distance, duration, weight } = req.body;

    const order = new Order({
        orderId,
        company,
        type,
        payout,
        pickupAddress,
        dropoffAddress,
        distance,
        duration,
        weight
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
};

export { getAvailableOrders, acceptOrder, completeOrder, createOrder };
