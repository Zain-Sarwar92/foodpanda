import React, { useState, useEffect } from "react";
import Table from "../components/Table";
import { AllOrders, UpdateOrderStatus } from "../services/adminService";

export default function Orders() {
  const [data, setData] = useState({
    orders: [],
    total: 0,
    pending: 0,
    completed: 0,
  });
  //console.log(data);

  const [loading, setLoading] = useState(true);

  const statusOptions = [
    "pending",
    "processing",
    "shipped",
    "delivered",
    "cancelled",
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await AllOrders();
        setData(res.data);
      } catch (err) {
        console.error("Error fetching orders", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await UpdateOrderStatus(orderId, newStatus);

      setData((prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o._id === orderId ? { ...o, status: newStatus } : o
        ),
      }));
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  if (loading) return <p>Loading...</p>;

  const columns = ["Order ID", "User", "Status", "Total", "Tracking No."];

  const rows = data.orders.map((order) => ({
    id: order._id,
    user: order.user?.name,
    total: `Rs. ${order.totalPrice}`,
    tracking: order.trackingNumber,
    status: (
      <select
        value={order.status}
        onChange={(e) => handleStatusChange(order._id, e.target.value)}
        className="border rounded px-2 py-1"
      >
        {statusOptions.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>
    ),
  }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-4 rounded-lg shadow bg-white">
          <h3 className="text-gray-500">Total Orders</h3>
          <p className="text-2xl font-bold">{data.total}</p>
        </div>
        <div className="p-4 rounded-lg shadow bg-white">
          <h3 className="text-gray-500">Pending Orders</h3>
          <p className="text-2xl font-bold text-yellow-600">{data.pending}</p>
        </div>
        <div className="p-4 rounded-lg shadow bg-white">
          <h3 className="text-gray-500">Completed Orders</h3>
          <p className="text-2xl font-bold text-green-600">{data.completed}</p>
        </div>
      </div>

      <Table columns={columns} data={rows} />
    </div>
  );
}
