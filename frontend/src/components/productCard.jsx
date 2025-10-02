import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function ProductCard({
  _id,
  name,
  brand,
  price,
  discount,
  countInStock,
  image,
}) {
  const navigate = useNavigate();

  const finalPrice = discount ? price - (price * discount) / 100 : price;

  return (
    <div
      className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden cursor-pointer"
      onClick={() => navigate(`/products/${_id}`)}
    >
      <div className="w-full h-48">
        <img
          src={`http://localhost:3001/uploads/${image}`}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4 space-y-2">
        <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
        <p className="text-sm text-gray-500">Brand: {brand}</p>

        <div className="flex items-center gap-2">
          {discount ? (
            <>
              <span className="text-pink-600 font-bold">Rs. {finalPrice}</span>
              <span className="line-through text-gray-400 text-sm">
                Rs. {price}
              </span>
              <span className="text-green-600 text-sm font-medium">
                -{discount}%
              </span>
            </>
          ) : (
            <span className="text-pink-600 font-bold">Rs. {price}</span>
          )}
        </div>

        <p
          className={`text-sm font-medium ${
            countInStock > 0 ? "text-green-600" : "text-red-500"
          }`}
        >
          {countInStock > 0
            ? `In Stock (${countInStock} left)`
            : "Out of Stock"}
        </p>

        <Link
          to="/cart"
          className="mt-3 inline-block bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700"
        >
          Order Now
        </Link>
      </div>
    </div>
  );
}
