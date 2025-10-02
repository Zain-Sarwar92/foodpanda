import axios from "./axios";

export const registerUser = (data) => axios.post("/user/signup", data);

export const loginUser = (data) => axios.post("/user/login", data);

export const logoutUser = () => axios.post("/user/logout");

export const getMe = () => axios.get("/user/me");

export const allProducts = () => axios.get("/user/products");

export const ProductById = (id) => axios.get(`/user/products/${id}`);

export const FeaturedProducts = () => axios.get(`/user/featured`);

export const myOrders = () => axios.get(`/user/my-orders`);

export const clearCartService = (userId) => {
  return axios.delete(`/user/cart/${userId}/clear`);
};

export const checkoutService = (orderData) =>
  axios.post("/user/checkout", orderData);

export const addToCartService = (userId, productId, quantity) =>
  axios.post("/user/add-to-cart", { userId, productId, quantity });

// ✅ Get all items of a specific user
export const getCartService = (userId) => axios.get(`/user/get-cart/${userId}`);

// ✅ Remove product from cart
export const removeFromCartService = (userId, productId) =>
  axios.delete("/user/remove-from-cart", { data: { userId, productId } });

export const ProductsByCategory = (category) =>
  axios.get(`/user/category/${category}`);
