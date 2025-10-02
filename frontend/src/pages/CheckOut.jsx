import React, { useState } from "react";
import { checkoutService } from "../services/userService";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

export default function Checkout() {
  const { state, clearCart } = useCart();
  const cartItems = state?.cartItems || [];

  const [formData, setFormData] = useState({
    fullName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    payment: "cod",
  });

  const subtotal = cartItems.reduce((acc, item) => {
    if (!item?.product) return acc; // skip if product is null

    const price = item.product.price || 0;
    const discount = item.product.discount || 0;

    // Apply discount if available
    const finalPrice = discount > 0 ? price - (price * discount) / 100 : price;

    return acc + finalPrice * (item.quantity || 0);
  }, 0);

  const deliveryFee = 100;
  const total = subtotal + deliveryFee;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    try {
      const orderData = {
        products: cartItems.filter((item) => item?.product),
        shippingAddress: {
          fullName: formData.fullName,
          address: formData.address,
          city: formData.city,
          postalCode: formData.postalCode,
          country: formData.country,
        },
        paymentMethod: formData.payment,
      };

      const { data } = await checkoutService(orderData);

      toast.success(data.message || "Order placed successfully!");
      // clearCart();
    } catch (err) {
      console.error("Checkout failed", err);
      toast.error(err.response?.data?.message || "Checkout failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Form */}
        <div className="lg:col-span-2 bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-4">Shipping Information</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="mt-1 w-full border rounded-lg p-2"
            />
            <input
              type="text"
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
              required
              className="mt-1 w-full border rounded-lg p-2"
            />
            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              required
              className="mt-1 w-full border rounded-lg p-2"
            />
            <input
              type="text"
              name="postalCode"
              placeholder="Postal Code"
              value={formData.postalCode}
              onChange={handleChange}
              required
              className="mt-1 w-full border rounded-lg p-2"
            />
            <input
              type="text"
              name="country"
              placeholder="Country"
              value={formData.country}
              onChange={handleChange}
              required
              className="mt-1 w-full border rounded-lg p-2"
            />

            <select
              name="payment"
              value={formData.payment}
              onChange={handleChange}
              className="mt-1 w-full border rounded-lg p-2"
            >
              <option value="cod">Cash on Delivery</option>
              <option value="card">Credit/Debit Card</option>
              <option value="easypaisa">Easypaisa / JazzCash</option>
            </select>

            <button
              type="submit"
              className="w-full bg-pink-600 text-white py-2 rounded-lg font-semibold hover:bg-pink-700 transition"
            >
              Place Order
            </button>
          </form>
        </div>

        {/* Right: Order Summary */}
        <div className="bg-white shadow rounded-lg p-6 h-fit">
          <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

          {cartItems.length === 0 ? (
            <p className="text-gray-500">Your cart is empty</p>
          ) : (
            cartItems.map(
              (item) =>
                item?.product && (
                  <div
                    key={item.product._id}
                    className="flex justify-between mb-2 text-gray-700"
                  >
                    <span>
                      {item.product.name} x {item.quantity}
                    </span>
                    <span>
                      Rs.{" "}
                      {(item.product.price -
                        (item.product.price * item.product.discount) / 100) *
                        item.quantity}
                    </span>
                  </div>
                )
            )
          )}

          <div className="flex justify-between mt-4">
            <span>Subtotal</span>
            <span>Rs. {subtotal}</span>
          </div>
          <div className="flex justify-between">
            <span>Delivery Fee</span>
            <span>Rs. {deliveryFee}</span>
          </div>
          <div className="flex justify-between font-bold text-lg border-t pt-2">
            <span>Total</span>
            <span>Rs. {total}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
