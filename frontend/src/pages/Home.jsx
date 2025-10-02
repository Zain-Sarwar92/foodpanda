import React, { useState, useEffect } from "react";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/productCard";
import burger from "../assets/burger.png";
import pizza from "../assets/pizza.png";
import drinks from "../assets/drinks.png";
import deserts from "../assets/deserts.png";
import { useAuth } from "../hooks/UseAuth";

export default function Home() {
  const { getFeaturedProducts } = useAuth();
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      const products = await getFeaturedProducts();
      setFeaturedProducts(products);
    };

    fetchFeaturedProducts();
  }, []);

  const categories = [
    {
      id: 1,
      name: "Burger",
      image: burger,
    },
    {
      id: 2,
      name: "Pizza",
      image: pizza,
    },
    {
      id: 3,
      name: "Dessert",
      image: deserts,
    },
    {
      id: 4,
      name: "Drinks",
      image: drinks,
    },
  ];

  const featured = [
    {
      id: 1,
      name: "Cheese Burger",
      price: "$5.99",
      image:
        "data:image/jpeg;base64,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",
    },
    {
      id: 2,
      name: "Pepperoni Pizza",
      price: "$8.99",
      image: "https://source.unsplash.com/400x300/?pizza,pepperoni",
    },
    {
      id: 3,
      name: "Salmon Sushi",
      price: "$12.99",
      image: "https://source.unsplash.com/400x300/?sushi,salmon",
    },
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="bg-pink-600 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Order your favorite food online
        </h1>
        <p className="text-lg md:text-xl mb-8">
          Delicious meals delivered at your doorstep in minutes
        </p>
        <div className="flex justify-center">
          <input
            type="text"
            placeholder="Search for food or restaurants..."
            className="w-full max-w-lg px-4 py-3 rounded-l-full text-gray-800 focus:outline-none border-2 "
          />
          <button className="bg-black px-6 py-3 rounded-r-full text-white font-semibold hover:bg-gray-800">
            Search
          </button>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-6">
        <h2 className="text-2xl font-bold mb-6">Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} name={cat.name} image={cat.image} />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-6">
        <h2 className="text-2xl font-bold mb-6">Featured Products</h2>
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {featuredProducts.slice(0, 4).map((product) => (
            <ProductCard
              key={product._id}
              _id={product._id}
              name={product.name}
              brand={product.brand}
              price={product.price}
              discount={product.discount}
              countInStock={product.countInStock}
              image={product.images?.[0]}
            />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-100 py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Get the Foodpanda App</h2>
        <p className="mb-6 text-gray-700">
          Order food on the go with our mobile app
        </p>
        <div className="flex justify-center items-center space-x-4 gap-4 flex-wrap">
          <a
            href="#"
            className="bg-black text-white px-6 py-3 rounded-lg hover:opacity-80"
          >
            Download on App Store
          </a>
          <a
            href="#"
            className="bg-black text-white px-6 py-3 rounded-lg hover:opacity-80"
          >
            Get it on Google Play
          </a>
        </div>
      </section>
    </div>
  );
}
