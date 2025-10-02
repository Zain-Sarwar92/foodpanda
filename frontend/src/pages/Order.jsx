import React, { useState, useEffect, useContext } from "react";
import { useAuth } from "../hooks/UseAuth";
import toast from "react-hot-toast";

export default function Orders() {
  const { getMyOrders } = useAuth();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  console.log("Orders:", orders);

  const statusColors = {
    Delivered: "text-green-600 bg-green-100",
    "On the way": "text-blue-600 bg-blue-100",
    Pending: "text-yellow-600 bg-yellow-100",
    Cancelled: "text-red-600 bg-red-100",
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await getMyOrders();
        //console.log("order", res);
        // call backend API
        setOrders(res || []); // assuming backend returns { orders: [...] }
      } catch (err) {
        console.error("Failed to fetch orders", err);
        toast.error(err.response?.data?.message || "Failed to load orders");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [getMyOrders]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading orders...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">My Orders</h1>

      {orders.length === 0 ? (
        <p className="text-gray-600">You have no past orders.</p>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white shadow rounded-lg p-6 border"
            >
              {/* Order Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                <div>
                  <h2 className="font-semibold text-lg">
                    Order #{order.trackingNumber}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {new Date(order.createdAt).toDateString()}
                  </p>
                </div>
                <span
                  className={`mt-2 sm:mt-0 px-3 py-1 rounded-full text-sm font-medium ${
                    statusColors[order.status] || "text-gray-600 bg-gray-100"
                  }`}
                >
                  {order.status || "Pending"}
                </span>
              </div>

              {/* Items */}
              <div className="divide-y">
                {order.products.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between py-2 text-gray-700"
                  >
                    <span>
                      {item.product.name} (x{item.quantity})
                    </span>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div className="flex justify-between font-semibold text-lg border-t pt-2 mt-4">
                <span>Total</span>
                <span>Rs. {order.totalPrice}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
