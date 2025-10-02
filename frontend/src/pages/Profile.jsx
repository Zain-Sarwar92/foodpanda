import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/UseAuth";

export default function Profile() {
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  //console.log(user);

  // Dummy user data (replace with real auth later)
  const user1 = {
    avatar:
      "https://ui-avatars.com/api/?name=Zain+Ali&background=ff0066&color=fff",
  };

  const handleLogout = () => {
    // clear auth token / context here
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-8">
      {/* User Info */}
      <div className="flex flex-col items-center bg-white rounded-xl shadow-md p-6">
        <img
          src={user1.avatar}
          alt={user.name}
          className="w-24 h-24 rounded-full border-4 border-pink-500"
        />
        <h2 className="mt-4 text-xl font-bold text-gray-800">{user.name}</h2>
        <p className="text-gray-500">{user.email}</p>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 space-y-4">
        <button
          onClick={() => navigate("/orders")}
          className="w-full bg-white shadow rounded-lg py-3 px-4 flex justify-between items-center hover:bg-gray-100"
        >
          <span className="font-medium text-gray-700">My Orders</span>
          <span className="text-pink-600">›</span>
        </button>

        <button
          onClick={() => navigate("/cart")}
          className="w-full bg-white shadow rounded-lg py-3 px-4 flex justify-between items-center hover:bg-gray-100"
        >
          <span className="font-medium text-gray-700">My Cart</span>
          <span className="text-pink-600">›</span>
        </button>

        <button
          onClick={() => navigate("/profile/settings")}
          className="w-full bg-white shadow rounded-lg py-3 px-4 flex justify-between items-center hover:bg-gray-100"
        >
          <span className="font-medium text-gray-700">Settings</span>
          <span className="text-pink-600">›</span>
        </button>

        <button
          onClick={handleLogout}
          className="w-full bg-red-500 text-white rounded-lg py-3 font-semibold hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
