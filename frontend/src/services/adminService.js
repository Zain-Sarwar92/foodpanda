import axios from "./axios";

export const AdminLogin = (data) => axios.post("/admin/login", data);

export const AllOrders = () => axios.get("/admin/orders");

export const getAdmin = () => axios.get("/admin/me");

export const getAllProducts = () => axios.get("/admin/products");

export const updateProduct = (id, data) =>
  axios.patch(`/admin/products/${id}`, data);

export const UpdateOrderStatus = (orderId, status) =>
  axios.patch(`/admin/orders/${orderId}`, { status });

// ✅ Correct
export const createProduct = (formData) => {
  return axios.post("/admin/create-product", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
    withCredentials: true, // if cookies/session are required
  });
};
