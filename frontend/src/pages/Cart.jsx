import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const navigate = useNavigate();
  const { state, removeFromCart } = useCart();
  const cartItems = state?.cartItems?.filter(Boolean) || [];

  // Calculate subtotal safely with discount
  const subtotal = cartItems.reduce((sum, item) => {
    const product = item?.product;
    if (!product) return sum;

    const finalPrice =
      product?.price && product?.discount
        ? product.price - (product.price * product.discount) / 100 // % discount
        : product?.price || 0;

    //console.log(finalPrice);

    //console.log("quan", item?.quantity);

    return sum + finalPrice * (item?.quantity || 0);
  }, 0);

  //console.log(subtotal);

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Your Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-gray-600">Your cart is empty.</p>
      ) : (
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item, idx) => {
              const product = item?.product;
              if (!product) return null;

              const finalPrice =
                product?.price && product?.discount
                  ? product.price - (product.price * product.discount) / 100
                  : product?.price || 0;

              return (
                <div
                  key={product._id || idx}
                  className="flex items-center bg-white shadow rounded-lg p-4"
                >
                  {product?.images?.length > 0 ? (
                    <img
                      src={`http://localhost:3001/uploads/${product.images[0]}`}
                      alt={product.name || "Product"}
                      className="h-20 w-20 rounded object-cover"
                    />
                  ) : (
                    <div className="h-20 w-20 flex items-center justify-center bg-gray-200 rounded text-gray-500">
                      No Image
                    </div>
                  )}

                  <div className="ml-4 flex-1">
                    <h3 className="text-lg font-semibold">
                      {product?.name || "Unnamed Product"}
                    </h3>
                    <p className="text-pink-600 font-bold">Rs. {finalPrice}</p>
                    <div className="mt-2">
                      <span className="text-gray-600">
                        Qty: {item?.quantity || 0}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(product._id)}
                    className="text-red-500 hover:text-red-700 font-medium ml-4"
                  >
                    Remove
                  </button>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="bg-white shadow rounded-lg p-6 h-fit">
            <h2 className="text-lg font-bold mb-4">Order Summary</h2>
            <div className="flex justify-between mb-2">
              <span>Subtotal</span>
              <span>Rs. {subtotal}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span>Delivery Fee</span>
              <span>Rs. 100</span>
            </div>
            <div className="flex justify-between font-bold text-lg border-t pt-2">
              <span>Total</span>
              <span>Rs. {subtotal + 100}</span>
            </div>

            <button
              className="w-full mt-6 bg-pink-600 text-white py-2 rounded-lg font-semibold hover:bg-pink-700 transition"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
