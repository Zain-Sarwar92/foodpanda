import React, { createContext, useState, useEffect } from "react";
import {
  loginUser,
  registerUser,
  logoutUser,
  getMe,
  allProducts,
  ProductById,
  ProductsByCategory,
  FeaturedProducts,
  myOrders,
} from "../services/userService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(localStorage.getItem("user") || null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);

  useEffect(() => {
    if (token) {
      fetchUser();
    }
  }, [token]);

  const fetchUser = async () => {
    try {
      const res = await getMe();
      //console.log(res);

      setUser(res.data);
    } catch (err) {
      console.error("Fetch user failed", err);

      setUser(null);
    }
  };

  const login = async (data) => {
    const res = await loginUser(data);
    // console.log(res);

    setToken(res.data.token);
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", res.data.existingUser);
    setUser(res.data.existingUser);
  };

  const register = async (data) => {
    const res = await registerUser(data);
    console.log(res);

    setToken(res.data.token);
    localStorage.setItem("token", res.data.token);
    setUser(res.data.existingUser);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  const getProducts = async () => {
    try {
      const res = await allProducts();
      return res.data.products;
    } catch (err) {
      console.error("Fetch products failed", err);
      return [];
    }
  };

  const getProductById = async (id) => {
    try {
      const res = await ProductById(id);
      return res.data.product;
    } catch (err) {
      console.error("Fetch product failed", err);
      return null;
    }
  };

  const getProductsByCategory = async (category) => {
    try {
      const res = await ProductsByCategory(category);
      return res.data; // ✅ not res.data.product
    } catch (err) {
      console.error("Fetch product failed", err);
      return [];
    }
  };

  const getFeaturedProducts = async () => {
    try {
      const res = await FeaturedProducts();
      return res.data;
    } catch (err) {
      console.error("Fetch featured products failed", err);
      return [];
    }
  };

  const getMyOrders = async () => {
    try {
      const res = await myOrders();
      //console.log(res.data.orders);

      return res.data.orders;
    } catch (err) {
      console.error("Fetch my orders failed", err);
      return [];
    }
  };
  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        register,
        logout,
        getMe,
        getProducts,
        getProductById,
        getProductsByCategory,
        getFeaturedProducts,
        getMyOrders,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
