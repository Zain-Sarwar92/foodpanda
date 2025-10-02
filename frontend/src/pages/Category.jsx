import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../hooks/UseAuth";
import ProductCard from "../components/productCard";

export default function Category() {
  const { categoryName } = useParams();
  const { getProductsByCategory } = useAuth();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const data = await getProductsByCategory(categoryName);
      setProducts(data || []);
      setLoading(false);
    };
    fetchProducts();
  }, [categoryName, getProductsByCategory]);

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6 capitalize">
        {categoryName} Products
      </h1>

      {loading ? (
        <p className="text-gray-600">Loading...</p>
      ) : products.length === 0 ? (
        <p className="text-gray-600">No products found in this category.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((item) => (
            <ProductCard
              key={item._id}
              _id={item._id}
              name={item.name}
              brand={item.brand}
              price={item.price}
              discount={item.discount}
              countInStock={item.countInStock}
              image={item.images?.[0]}
            />
          ))}
        </div>
      )}
    </div>
  );
}
