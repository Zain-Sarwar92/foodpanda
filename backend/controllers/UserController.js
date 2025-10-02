import bcrypt from "bcrypt";
import User from "../models/UserModel.js";
import Order from "../models/OrderModel.js";
import Product from "../models/ProductModel.js";
import Validator from "../utills/Validator.js";
import ValidateLogIn from "../utills/ValidateLogIn.js";
import generateTokenAndSetCookie from "../utills/GenerateTokenAndSetCookie.js";
import { calculateTotalPrice } from "../utills/CalculateTotalPrice.js";

export const handleUserSignUp = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Please provide username, email, and password" });
    }
    const error = Validator({ name, email, password });
    if (error) return res.status(400).json({ message: error });

    // Check if  exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "User with this email or username already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    let token = generateTokenAndSetCookie(newUser, res);

    const userObj = newUser.toObject();
    delete userObj.password;

    res
      .status(201)
      .json({ message: "User created successfully", userObj, token });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const handleUserLogIn = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Please provide both email or password" });
    }
    const error = ValidateLogIn({ email, password });
    if (error) return res.status(400).json({ message: error });

    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      existingUser.password
    );
    if (!isPasswordCorrect) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    let token = generateTokenAndSetCookie(existingUser, res);

    res.status(200).json({
      message: "Login successful",
      existingUser,
      token,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
export const handleUserLogOut = async (req, res) => {
  res.cookie("token", "", {
    httpOnly: true,
    expires: new Date(0), // Expire cookie immediately
    secure: process.env.NODE_ENV === "production",
    sameSite: "Strict",
    path: "/", // Make sure path matches the cookie path when set
  });

  res.status(200).json({ message: "Logout successful" });
};

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select(
      "-password -cart -role -createdAt -updatedAt -__v"
    );
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const checkout = async (req, res) => {
  try {
    const { products, shippingAddress, paymentMethod } = req.body;

    if (!products || products.length === 0) {
      return res.status(400).json({ message: "No products in order." });
    }

    const totalPrice = await calculateTotalPrice(products);

    // Create order
    const savedOrder = await Order.create({
      user: req.user.userId,
      products,
      shippingAddress,
      paymentMethod,
      totalPrice: totalPrice + 100, // Adding flat shipping fee of 100
      trackingNumber: `TRK-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    });

    for (const item of products) {
      const product = await Product.findById(item.product);
      if (product) {
        if (product.countInStock < item.quantity) {
          return res.status(400).json({
            message: `Not enough stock for ${product.name}`,
          });
        }
        product.countInStock -= item.quantity;
        await product.save();
      }
    }

    // Clear user's cart
    const cartUser = await User.findById(req.user.userId);
    if (cartUser) {
      cartUser.cart = [];
      await cartUser.save();
    }

    res.status(201).json({
      message: "Order placed successfully",
      order: savedOrder,
    });
  } catch (err) {
    res.status(500).json({ message: "Checkout failed", error: err.message });
  }
};

export const trackOrder = async (req, res) => {
  try {
    const { orderId = null, trackingNumber = null } = req.body;

    // console.log("Tracking request:", { orderId, trackingNumber });

    let order;

    // Track by orderId (if valid)
    if (orderId) {
      if (!mongoose.Types.ObjectId.isValid(orderId)) {
        return res.status(400).json({ message: "Invalid order ID format." });
      }

      order = await Order.findById(orderId).populate(
        "products.product",
        "name price"
      );
    }
    // Track by tracking number
    else if (trackingNumber) {
      order = await Order.findOne({ trackingNumber }).populate(
        "products.product",
        "name price"
      );
    } else {
      return res
        .status(400)
        .json({ message: "Please provide either orderId or trackingNumber." });
    }

    if (!order) {
      return res.status(404).json({ message: "Order not found." });
    }

    const orderDate = new Date(order.createdAt);
    const estimatedDeliveryDate = new Date(orderDate);
    estimatedDeliveryDate.setDate(orderDate.getDate() + 5);

    const statusMap = {
      pending: "Pending Confirmation",
      processing: "Processing Order",
      shipped: "Shipped",
      delivered: "Delivered",
      cancelled: "Cancelled",
    };

    const readableStatus = statusMap[order.status] || "Pending Confirmation";

    res.status(200).json({
      status: readableStatus,
      trackingNumber: order.trackingNumber,
      estimatedDelivery: estimatedDeliveryDate.toDateString(),

      products: order.products.map((item) => ({
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
      })),

      totalPrice: order.totalPrice,
    });
  } catch (err) {
    res.status(500).json({ message: "Tracking failed", error: err.message });
  }
};

export const handleAddToCart = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    const user = await User.findById(userId).populate("cart.product");
    if (!user) return res.status(404).json({ message: "User not found" });

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    if (quantity > product.countInStock) {
      return res.status(400).json({ message: "Not enough stock available" });
    }

    const cartItem = user.cart.find(
      (item) => item?.product?._id?.toString() === productId
    );

    if (cartItem) {
      cartItem.quantity += quantity;
    } else {
      user.cart.push({ product: productId, quantity });
    }

    await user.save();

    await user.populate("cart.product");

    res.json({
      message: "Product added to cart successfully",
      cart: user.cart,
    });
  } catch (err) {
    console.error("Add to cart error:", err);
    res.status(500).json({ message: err.message });
  }
};

export const handleGetCartItems = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).populate(
      "cart.product"
    );
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user.cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const handleRemoveCart = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.cart = user.cart.filter(
      (item) => item.product.toString() !== productId
    );

    await user.save();
    res.json({ message: "Item removed", cart: user.cart });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const handleGetAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json({ success: true, products });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const handleGetProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }
    res.status(200).json({ success: true, product });
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const handleGetProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const products = await Product.find({ category });

    if (!products || products.length === 0) {
      return res
        .status(404)
        .json({ message: "No products found for this category" });
    }

    res.json(products);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching category products", error });
  }
};

export const handleGetFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.find({ isFeatured: true });

    if (!products || products.length === 0) {
      return res.status(404).json({ message: "No featured products found" });
    }

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const userId = req.user.userId;
    const orders = await Order.find({ user: userId })
      .sort({ createdAt: -1 })
      .populate("products.product", "name price");

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch orders",
      error: err.message,
    });
  }
};

export const clearCart = async (req, res) => {
  try {
    const { userId } = req.params;
    const userCart = await Cart.findOneAndUpdate(
      { user: userId },
      { $set: { items: [] } }, // assuming cart has "items" array
      { new: true }
    );
    res.json({ cart: userCart?.items || [] });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to clear cart", error: err.message });
  }
};
