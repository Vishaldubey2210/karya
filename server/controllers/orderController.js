import Order from '../models/Order.js';
import { getDbStatus } from '../config/db.js';

export const createOrder = async (req, res, next) => {
  try {
    if (!getDbStatus().connected) {
      return res.status(503).json({
        success: false,
        message: 'Database is not connected. Configure MONGODB_URI to place orders.',
      });
    }

    const { customerName, email, phone, shippingAddress, items } = req.body;

    if (!customerName || !email || !phone || !shippingAddress) {
      return res.status(400).json({
        success: false,
        message: 'Customer name, email, phone, and shipping address are required.',
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Your cart is empty.',
      });
    }

    const sanitizedItems = items.map((item) => ({
      productId: String(item.productId || item._id || ''),
      name: String(item.name || '').trim(),
      price: Math.max(0, Number(item.price) || 0),
      quantity: Math.max(1, parseInt(item.quantity, 10) || 1),
      imageUrl: String(item.imageUrl || ''),
    }));

    const totalAmount = sanitizedItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const order = await Order.create({
      customerName: String(customerName).trim(),
      email: String(email).trim().toLowerCase(),
      phone: String(phone).trim(),
      shippingAddress: String(shippingAddress).trim(),
      items: sanitizedItems,
      totalAmount: Number(totalAmount.toFixed(2)),
    });

    return res.status(201).json({
      success: true,
      message: 'Order placed successfully! We will send confirmation details shortly.',
      data: {
        orderId: order._id,
        totalAmount: order.totalAmount,
        createdAt: order.createdAt,
      },
    });
  } catch (err) {
    return next(err);
  }
};

export const getOrders = async (_req, res, next) => {
  try {
    if (!getDbStatus().connected) {
      return res.status(503).json({
        success: false,
        message: 'Database is not connected.',
        data: [],
      });
    }

    const orders = await Order.find().sort({ createdAt: -1 }).limit(50).lean();
    return res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (err) {
    return next(err);
  }
};

