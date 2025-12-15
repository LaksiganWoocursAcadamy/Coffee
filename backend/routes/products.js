const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

// Product model
const Product = require("../models/Product");

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // folder to store images
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); // unique filename
  },
});
const upload = multer({ storage });

// ------------------ ROUTES ------------------

// GET all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET single product
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST new product (with image)
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { name, price } = req.body;
    const image = req.file ? "/uploads/" + req.file.filename : "";
    const product = new Product({ name, price, image });
    const saved = await product.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update product (with optional image)
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const { name, price } = req.body;
    const updateData = { name, price };
    if (req.file) updateData.image = "/uploads/" + req.file.filename;

    const updated = await Product.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE product
router.delete("/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
