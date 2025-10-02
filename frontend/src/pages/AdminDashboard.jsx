import { useEffect, useState } from "react";
import Card from "../components/AdminCard";
import { AllOrders } from "../services/adminService";

export default function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await AllOrders();
        if (Array.isArray(res.data)) {
          setOrders(res.data);
        } else if (Array.isArray(res.data.orders)) {
          setOrders(res.data.orders);
        } else {
          setOrders([]);
        }
      } catch (error) {
        console.error("Failed to fetch orders:", error);
        setOrders([]);
      }
    };
    fetchOrders();
  }, []);

  const filteredOrders =
    filter === "all" ? orders : orders.filter((o) => o.status === filter);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card
          title="Total Orders"
          value={orders.length}
          active={filter === "all"}
          onClick={() => setFilter("all")}
        />

        <Card
          title="Pending Orders"
          value={orders.filter((o) => o.status === "pending").length}
          active={filter === "pending"}
          onClick={() => setFilter("pending")}
        />

        <Card
          title="Completed Orders"
          value={orders.filter((o) => o.status === "completed").length}
          active={filter === "completed"}
          onClick={() => setFilter("completed")}
        />

        <Card
          title="Processing Orders"
          value={orders.filter((o) => o.status === "processing").length}
          active={filter === "processing"}
          onClick={() => setFilter("processing")}
        />

        <Card
          title="Shipped Orders"
          value={orders.filter((o) => o.status === "shipped").length}
          active={filter === "shipped"}
          onClick={() => setFilter("shipped")}
        />

        <Card
          title="Cancelled Orders"
          value={orders.filter((o) => o.status === "cancelled").length}
          active={filter === "cancelled"}
          onClick={() => setFilter("cancelled")}
        />
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-4 capitalize">
          {filter} Orders ({filteredOrders.length})
        </h2>

        {filteredOrders.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {filteredOrders.map((order) => (
              <li key={order._id} className="py-3 flex justify-between">
                <span>#{order._id.slice(-6)}</span>
                <span className="capitalize">{order.status}</span>
                <span>${order.totalPrice}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500 text-sm">No {filter} orders found.</p>
        )}
      </div>
    </div>
  );
}
