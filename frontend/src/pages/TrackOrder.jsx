import React, { useState } from "react";
import axios from "../services/axios";
import toast from "react-hot-toast";

export default function TrackOrder() {
  const [formData, setFormData] = useState({
    orderId: "",
    trackingNumber: "",
  });
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOrder(null);

    try {
      const { orderId, trackingNumber } = formData;

      if (!orderId && !trackingNumber) {
        setError("Please enter Order ID or Tracking Number");
        setLoading(false);
        return;
      }

      const res = await axios.post("/user/track", {
        orderId,
        trackingNumber,
      });

      if (!res.data) {
        setError("Order not found.");
      } else {
        setOrder(res.data);
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to track order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Track My Order</h1>
      <p className="text-gray-600 mb-4">
        Enter Order ID or Tracking Number to track your order
      </p>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Track My Order</h1>

      {/* Form */}
      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="orderId"
            placeholder="Order ID"
            value={formData.orderId}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
          <input
            type="text"
            name="trackingNumber"
            placeholder="Tracking Number"
            value={formData.trackingNumber}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
          <button
            type="submit"
            className="w-full bg-pink-600 text-white py-2 rounded-lg font-semibold hover:bg-pink-700 transition"
          >
            {loading ? "Tracking..." : "Track Order"}
          </button>
        </form>
        {error && <p className="text-red-600 mt-2">{error}</p>}
      </div>

      {/* Order Details */}
      {order && (
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-2">
            Order Status: {order.status || "N/A"}
          </h2>
          <p>
            <strong>Tracking Number:</strong> {order.trackingNumber || "-"}
          </p>
          <p>
            <strong>Estimated Delivery:</strong>{" "}
            {order.estimatedDelivery || "-"}
          </p>

          <h3 className="text-md font-semibold mt-4 mb-2">Products</h3>
          {order.products && order.products.length > 0 ? (
            <div className="divide-y">
              {order.products.map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between py-2 text-gray-700"
                >
                  <span>
                    {item.name} (x{item.quantity})
                  </span>
                  <span>Rs. {item.price * item.quantity}</span>
                </div>
              ))}

              {/* Delivery Fee */}
              <div className="flex justify-between py-2 text-gray-700 font-medium">
                <span>Delivery Fee</span>
                <span>Rs. 100</span>
              </div>

              {/* Total */}
              <div className="flex justify-between py-2 text-gray-900 font-bold">
                <span>Total</span>
                <span>Rs. {order.totalPrice}</span>
              </div>
            </div>
          ) : (
            <p className="text-gray-500">No products found in this order.</p>
          )}

          <div className="flex justify-between font-bold text-lg border-t pt-2 mt-4">
            <span>Total</span>
            <span>Rs. {order.totalPrice || 0}</span>
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <p className="text-gray-500 mt-4 text-center">
          Fetching order details...
        </p>
      )}
    </div>
  );
}
