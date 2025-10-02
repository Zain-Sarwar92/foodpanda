import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-pink-600 text-white hidden md:block">
      <div className="p-6 font-bold text-xl">Admin Panel</div>
      <nav className="space-y-2 px-4">
        <Link
          to="/admin/dashboard"
          className="block p-2 rounded hover:bg-pink-700"
        >
          Dashboard
        </Link>
        <Link
          to="/admin/orders"
          className="block p-2 rounded hover:bg-pink-700"
        >
          Orders
        </Link>
        <Link
          to="/admin/products"
          className="block p-2 rounded hover:bg-pink-700"
        >
          Products
        </Link>
        <Link
          to="/admin/products/create"
          className="block p-2 rounded hover:bg-pink-700"
        >
          Add Product
        </Link>
      </nav>
    </aside>
  );
}
