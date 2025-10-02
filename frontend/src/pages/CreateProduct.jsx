import React, { useState } from "react";
import { createProduct } from "../services/adminService";
import toast from "react-hot-toast";

export default function CreateProduct() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    brand: "",
    category: "",
    price: "",
    discount: "",
    countInStock: "",
    isFeatured: false,
    rating: "",
  });
  const [images, setImages] = useState([]);
  const [preview, setPreview] = useState([]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);

    setImages((prev) => [...prev, ...files]);
    setPreview((prev) => [
      ...prev,
      ...files.map((f) => URL.createObjectURL(f)),
    ]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.name.trim().length < 3) {
      return toast.error("Name must be at least 3 characters long");
    }
    if (form.description.trim().length < 10) {
      return toast.error("Description must be at least 10 characters");
    }
    if (!form.brand.trim()) {
      return toast.error("Brand is required");
    }
    if (!form.category.trim()) {
      return toast.error("Category is required");
    }
    if (form.price === "" || Number(form.price) < 0) {
      return toast.error("Price must be a non-negative number");
    }
    if (form.countInStock === "" || Number(form.countInStock) < 0) {
      return toast.error("Stock must be a non-negative integer");
    }
    if (form.rating < 0 || form.rating > 5) {
      return toast.error("Rating must be between 0 and 5");
    }

    try {
      const fd = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        fd.append(key, value);
      });
      images.forEach((img) => fd.append("images", img));

      const data = await createProduct(fd);
      toast.success("✅ Product created successfully!");
      console.log("Created:", data);

      // Reset form
      setForm({
        name: "",
        description: "",
        brand: "",
        category: "",
        price: "",
        discount: "",
        countInStock: "",
        isFeatured: false,
        rating: "",
      });
      setImages([]);
      setPreview([]);
    } catch (err) {
      console.error("❌ Error:", err.response?.data || err.message);
      toast.error(
        err.response?.data?.error ||
          err.response?.data?.errors?.join(", ") ||
          "Product creation failed"
      );
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-pink-50 to-pink-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-2xl space-y-6 border border-gray-100"
      >
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-pink-600">
            Create New Product
          </h2>
          <p className="text-gray-500 mt-1 text-sm">
            Fill in the details to add a new item
          </p>
        </div>

        {/* Grid inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Product Name"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-pink-500"
            required
          />

          <input
            name="brand"
            value={form.brand}
            onChange={handleChange}
            placeholder="Brand"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-pink-500"
            required
          />

          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="Category"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-pink-500"
            required
          />

          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            placeholder="Price"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-pink-500"
            required
          />

          <input
            type="number"
            name="discount"
            value={form.discount}
            onChange={handleChange}
            placeholder="Discount (%)"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-pink-500"
          />

          <input
            type="number"
            name="countInStock"
            value={form.countInStock}
            onChange={handleChange}
            placeholder="Stock Quantity"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-pink-500"
            required
          />

          <input
            type="number"
            name="rating"
            value={form.rating}
            onChange={handleChange}
            placeholder="Rating (0-5)"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-pink-500"
            required
          />
        </div>

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Product Description"
          className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-pink-500 h-24 resize-none"
          required
        />

        {/* Featured */}
        <label className="flex items-center space-x-2 text-gray-600">
          <input
            type="checkbox"
            name="isFeatured"
            checked={form.isFeatured}
            onChange={handleChange}
            className="w-4 h-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded"
          />
          <span>Mark as Featured Product</span>
        </label>

        {/* File Upload */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Upload Images
          </label>
          <input
            type="file"
            multiple
            onChange={handleFileChange}
            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 
              file:rounded-full file:border-0 
              file:text-sm file:font-semibold
              file:bg-pink-50 file:text-pink-600
              hover:file:bg-pink-100 cursor-pointer"
          />

          {/* Image Preview */}
          {preview.length > 0 && (
            <div className="flex gap-2 mt-3 flex-wrap">
              {preview.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt="preview"
                  className="w-20 h-20 object-cover rounded-lg border"
                />
              ))}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-pink-600 text-white py-3 rounded-lg hover:bg-pink-700 
          transition-all duration-200 font-semibold shadow-md"
        >
          Create Product
        </button>
      </form>
    </div>
  );
}
