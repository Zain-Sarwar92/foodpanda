import User from "../models/UserModel.js";
import Order from "../models/OrderModel.js";
import Product from "../models/ProductModel.js";
import Validator from "../utills/Validator.js";
import bcrypt from "bcrypt";
import generateTokenAndSetCookie from "../utills/GenerateTokenAndSetCookie.js";
import ValidateLogIn from "../utills/ValidateLogIn.js";
import slugify from "slugify";
import { log } from "console";

export const handleAdminSignUp = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const error = Validator({ name, email, password });
    if (error) return res.status(400).json({ message: error });
    const existingAdmin = await User.findOne({ email });
    if (existingAdmin)
      return res.status(400).json({ message: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 12);

    const newAdmin = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "admin",
    });

    generateTokenAndSetCookie(newAdmin, res);

    const userObj = newAdmin.toObject();
    delete userObj.password;

    res
      .status(201)
      .json({ message: "Admin created successfully", user: userObj });
  } catch (error) {
    console.error("Admin Signup Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const handleAdminLogIn = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Please provide both email or password" });
    }

    const error = ValidateLogIn({ email, password });

    if (error) return res.status(400).json({ message: error });

    const existingAdmin = await User.findOne({ email, role: "admin" });
    if (!existingAdmin) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const isPasswordCorrect = await bcrypt.compare(
      password,
      existingAdmin.password
    );
    if (!isPasswordCorrect) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    let token = generateTokenAndSetCookie(existingAdmin, res);

    const userObj = existingAdmin.toObject();
    delete userObj.password;

    res.status(200).json({
      message: "Login successful",
      userObj,
      token,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getAdminMe = async (req, res) => {
  try {
    // console.log(req.user);

    if (!req.user.role || req.user.role !== "admin") {
      return res.status(401).json({ message: "Admin not found" });
    }

    const admin = await User.findById(req.user.userId).select("-password");
    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    res.status(200).json({
      admin,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const handleCreateProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      brand = "Generic",
      category,
      price,
      rating = 0,
      discount = 0,
      countInStock,
      isFeatured = false,
    } = req.body;

    if (discount < 0 || discount > 100) {
      return res
        .status(400)
        .json({ error: "Discount must be between 0 and 100." });
    }

    //console.log(price);

    const slug = slugify(name, { lower: true, strict: true });

    const existing = await Product.findOne({ slug });
    if (existing) {
      return res
        .status(400)
        .json({ error: "Product with this name already exists." });
    }

    const images = req.files ? req.files.map((file) => file.filename) : [];

    const product = await Product.create({
      name: name.trim(),
      slug,
      description: description.trim(),
      brand: brand.trim(),
      category: category.trim(),
      price,
      rating,
      discount,
      countInStock,
      images,
      isFeatured,
    });

    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (err) {
    res.status(500).json({ error: "Server error: " + err.message });
  }
};

export const handleGetAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email") // if you want to show user info
      .populate("products.product", "name price");

    const pending = await Order.find({ status: "pending" });
    const completed = await Order.find({ status: "delivered" });
    const processing = await Order.find({ status: "processing" });
    const shipped = await Order.find({ status: "shipped" });
    const cancelled = await Order.find({ status: "cancelled" });

    //console.log(pending);

    res.status(200).json({
      total: orders.length,
      pending: pending.length,
      completed: completed.length,
      processing: processing.length,
      shipped: shipped.length,
      cancelled: cancelled.length,
      orders,
    });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to fetch orders", error: err.message });
  }
};

export const handleUpdateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const validStatuses = [
      "pending",
      "processing",
      "shipped",
      "delivered",
      "cancelled",
    ];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value." });
    }

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: "Order not found." });
    }

    order.status = status;
    await order.save();

    res.status(200).json({ message: "Order status updated", order });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to update order", error: err.message });
  }
};

export const handleUpdateProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const updates = { ...req.body };

    if (updates.name) {
      updates.slug = slugify(updates.name, { lower: true, strict: true });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(updatedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find(); // fetch all products
    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
