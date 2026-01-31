import express from "express";
import {
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  createOrder,
} from "../controllers/orderController.js";

const router = express.Router();

// GET routes (testing mode – no auth)
router.get("/", getAllOrders);
router.get("/:id", getOrderById);
router.patch("/:id/status", updateOrderStatus);

// POST order
router.post("/", createOrder);

export default router;
