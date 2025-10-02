import React, { createContext, useState, useEffect, useContext } from "react";

import { toast } from "react-hot-toast";

import { AdminLogin, getAdmin } from "../services/adminService";

const AdminAuthContext = createContext();

export const AdminAuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(localStorage.getItem("admin") || null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [loading, setLoading] = useState(true); // 🔑

  useEffect(() => {
    if (token) {
      fetchAdmin();
    } else {
      setLoading(false);
    }
  }, [token]);

  const fetchAdmin = async () => {
    try {
      const res = await getAdmin();
      setAdmin(res.data);
    } catch (err) {
      console.error("Fetch admin failed", err);
      setAdmin(null);
    } finally {
      setLoading(false);
    }
  };

  const loginAdmin = async (data) => {
    try {
      const res = await AdminLogin(data);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("admin", JSON.stringify(res.data.userObj));
      setToken(res.data.token);
      setAdmin(res.data.userObj);
      toast.success("Admin login successful!");
      return res;
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    }
  };

  const logoutAdmin = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");
    setToken(null);
    setAdmin(null);
    toast.success("Logged out successfully");
  };

  return (
    <AdminAuthContext.Provider
      value={{ admin, token, loginAdmin, logoutAdmin, loading }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => useContext(AdminAuthContext);
