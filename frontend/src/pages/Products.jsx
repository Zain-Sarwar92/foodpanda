import React, { useEffect, useState } from "react";
import ProductCard from "../components/productCard";
import { useAuth } from "../hooks/UseAuth";

export default function Products() {
  const { getProducts } = useAuth();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProducts();
      setProducts(data);
    };
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-8 py-8">
      {/* Heading */}
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Our Popular Products
      </h1>

      {/* Grid */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            _id={product._id}
            name={product.name}
            price={product.price}
            image={product.images[0]}
            brand={product.brand}
            discount={product.discount}
            countInStock={product.countInStock}
          />
        ))}
      </div>
    </div>
  );
}
