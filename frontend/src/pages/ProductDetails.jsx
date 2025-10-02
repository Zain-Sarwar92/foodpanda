import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useCart } from "../context/CartContext"; // ✅ import from CartContext

export default function ProductDetail() {
  const { id } = useParams(); // product id from URL
  const { getProductById } = useAuth();
  const { addToCart } = useCart(); // ✅ use addToCart from context
  const [qty, setQty] = useState(1);
  const [myproduct, setMyProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const fetchedProduct = await getProductById(id);
        setMyProduct(fetchedProduct);
      } catch (err) {
        console.error("Failed to fetch product:", err);
      }
    };

    fetchProduct();
  }, [id, getProductById]);

  const handleAddToCart = async () => {
    if (!myproduct) return;
    console.log("Adding to cart:", myproduct._id, "Qty:", qty);

    await addToCart(myproduct._id, qty); // ✅ call backend/cartContext
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-4xl mx-auto bg-white shadow rounded-xl overflow-hidden">
        {/* Image */}
        <img
          src={`http://localhost:3001/uploads/${myproduct?.images?.[0]}`}
          alt={myproduct?.name}
          className="w-full h-72 md:h-96 object-cover"
        />

        {/* Details */}
        <div className="p-6 space-y-4">
          <h1 className="text-2xl font-bold text-gray-800">
            {myproduct?.name}
          </h1>
          <p className="text-sm text-gray-500">Brand: {myproduct?.brand}</p>

          {/* Price & Discount */}
          <div className="flex items-center gap-2">
            {myproduct?.discount ? (
              <>
                <span className="text-pink-600 font-bold">
                  Rs.{" "}
                  {myproduct.price -
                    (myproduct.price * myproduct.discount) / 100}
                </span>
                <span className="line-through text-gray-400 text-sm">
                  Rs. {myproduct?.price}
                </span>
                <span className="text-green-600 text-sm font-medium">
                  -{myproduct.discount}%
                </span>
              </>
            ) : (
              <span className="text-pink-600 text-xl font-semibold">
                Rs. {myproduct?.price}
              </span>
            )}
          </div>

          {/* Stock Info */}
          <p
            className={`text-sm font-medium ${
              myproduct?.countInStock > 0 ? "text-green-600" : "text-red-500"
            }`}
          >
            {myproduct?.countInStock > 0
              ? `In Stock (${myproduct.countInStock} left)`
              : "Out of Stock"}
          </p>

          <p className="text-gray-600">{myproduct?.description}</p>

          {/* Quantity */}
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700">
              Quantity
            </label>
            <input
              type="number"
              min="1"
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="mt-1 w-20 text-center border rounded py-1"
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-4 mt-6">
            <button
              onClick={handleAddToCart}
              className="bg-pink-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-pink-700 transition"
            >
              Add to Cart
            </button>

            <Link
              to="/cart"
              className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Order Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
