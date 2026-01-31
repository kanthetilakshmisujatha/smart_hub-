import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    orderId: String,
    customerName: String,
    customerMobile: String,

    items: [
      {
        product: mongoose.Schema.Types.ObjectId,
        name: String,
        price: Number,
        quantity: Number,
        image: String,
      },
    ],

    address: {
      fullName: String,
      mobile: String,
      pincode: String,
      locality: String,
      address: String,
    },

    paymentMethod: String,
    subtotal: Number,
    shippingCharge: Number,
    totalAmount: Number,

    status: {
      type: String,
      default: "Processing",
    },
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);
export default Order;
