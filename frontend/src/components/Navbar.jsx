import React from "react";
import { useAdminAuth } from "../context/AdminAuthContext";
import { useNavigate } from "react-router-dom";
export default function Navbar() {
  const { logoutAdmin } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutAdmin();
    navigate("/admin/login");
  };

  return (
    <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold text-gray-700">Admin Dashboard</h1>
      <button
        onClick={handleLogout}
        className="bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700"
      >
        Logout
      </button>
    </header>
  );
}
