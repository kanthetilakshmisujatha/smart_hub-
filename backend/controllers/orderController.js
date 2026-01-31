// controllers/orderController.js
import Order from "../models/Order.js";

// Helper to generate unique order IDs
const generateOrderId = () => {
  const timestamp = Date.now(); // milliseconds
  const random = Math.floor(1000 + Math.random() * 9000); // 4-digit random
  return `ORD-${timestamp}-${random}`;
};

// GET all orders
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (err) {
    console.error("getAllOrders error:", err);
    res.status(500).json({ message: err.message });
  }
};

// GET order by ID
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.status(200).json(order);
  } catch (err) {
    console.error("getOrderById error:", err);
    res.status(500).json({ message: err.message });
  }
};

// UPDATE order status
export const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = req.body.status || order.status;
    await order.save();
    res.status(200).json(order);
  } catch (err) {
    console.error("updateOrderStatus error:", err);
    res.status(500).json({ message: err.message });
  }
};

// CREATE order
export const createOrder = async (req, res) => {
  try {
    const orderData = req.body;

    // Generate unique orderId
    orderData.orderId = generateOrderId();

    const order = new Order(orderData);
    const savedOrder = await order.save();
    res.status(201).json(savedOrder);
  } catch (err) {
    console.error("createOrder error:", err);
    res.status(500).json({ message: err.message });
  }
};
