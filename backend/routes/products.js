
import express from "express";
import multer from "multer";
import cloudinary from "cloudinary";
import fs from "fs";
import path from "path";
import Product from "../models/Product.js";
import { fileURLToPath } from "url";

const router = express.Router();

// __dirname fix for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, "../uploads");
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

// ================= GET ALL PRODUCTS =================
router.get("/", async (req, res) => {
  try {
    const { category } = req.query;
    const query = category ? { category: category.trim() } : {};
    const products = await Product.find(query).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Server error while fetching products" });
  }
});

// ================= GET PRODUCT BY ID =================
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ================= CREATE PRODUCT =================
router.post("/", upload.array("images", 10), async (req, res) => {
  try {
    let imageUrls = [];

    if (req.files?.length) {
      for (const file of req.files) {
        const result = await cloudinary.v2.uploader.upload(file.path, {
          folder: "smarthub/products",
        });
        imageUrls.push(result.secure_url);
        fs.unlinkSync(file.path);
      }
    }

    const specifications = req.body.specifications
      ? JSON.parse(req.body.specifications)
      : {};

    const product = new Product({
      name: req.body.name?.trim(),
      brand: req.body.brand?.trim(),
      category: req.body.category?.trim(),
      price: Number(req.body.price),
      stock: Number(req.body.stock),
      description: req.body.description || "",
      specifications,
      images: imageUrls,
    });

    const saved = await product.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: "Failed to create product" });
  }
});

// ================= UPDATE PRODUCT =================
router.put("/:id", upload.array("images", 10), async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // Existing images
    let images = product.images || [];
    if (req.body.existingImages) {
      try {
        images = JSON.parse(req.body.existingImages);
      } catch (e) {
        console.error('existingImages parse error:', e);
        images = product.images;
      }
    }

    // Upload new images
    if (req.files?.length) {
      for (const file of req.files) {
        const result = await cloudinary.v2.uploader.upload(file.path, {
          folder: "smarthub/products",
        });
        images.push(result.secure_url);
        fs.unlinkSync(file.path);
      }
    }

    // Parse specifications
    let specifications = product.specifications || {};
    if (req.body.specifications) {
      try {
        specifications = JSON.parse(req.body.specifications);
      } catch (e) {
        console.error('specifications parse error:', e);
      }
    }

    // Update product
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name?.trim() || product.name,
        brand: req.body.brand?.trim() || product.brand,
        category: req.body.category?.trim() || product.category,
        price: req.body.price ? Number(req.body.price) : product.price,
        originalPrice: req.body.originalPrice ? Number(req.body.originalPrice) : product.originalPrice,
        stock: req.body.stock ? Number(req.body.stock) : product.stock,
        description: req.body.description?.trim() || product.description,
        badge: req.body.badge?.trim() || product.badge,
        exchangeOffer: req.body.exchangeOffer ? Number(req.body.exchangeOffer) : product.exchangeOffer,
        specifications,
        images,
      },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    console.error('UPDATE product error:', err);
    if (req.files) {
      req.files.forEach(file => {
        if (fs.existsSync(file.path)) fs.unlinkSync(file.path);
      });
    }
    res.status(500).json({ message: "Failed to update product", error: err.message });
  }
});


// ================= DELETE PRODUCT =================
router.delete("/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete product" });
  }
});

export default router;
