import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    brand: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true },
    originalPrice: Number,
    stock: { type: Number, required: true },
    description: String,
    badge: String,
    exchangeOffer: Number,
    specifications: Object,
    images: [String],
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);
export default Product; // ✅ REQUIRED
