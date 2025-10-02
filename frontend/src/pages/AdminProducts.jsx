import React, { useEffect, useState } from "react";
import Table from "../components/Table";
import { getAllProducts, updateProduct } from "../services/adminService";
import { Edit2 } from "lucide-react";

function Modal({ isOpen, onClose, onSave, product }) {
  const [formData, setFormData] = useState(product || {});

  useEffect(() => {
    if (product) setFormData(product);
  }, [product]);

  if (!isOpen) return null;

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    await onSave(formData);
    onClose();
  };

  const handleBackdropClick = (e) => {
    if (e.target.id === "modal-backdrop") {
      handleSubmit();
    }
  };

  return (
    <div
      id="modal-backdrop"
      onClick={handleBackdropClick}
      className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
    >
      <div
        className="bg-white rounded-lg p-6 w-[500px] shadow-lg max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-semibold mb-4">Edit Product</h2>

        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              className="w-full border px-2 py-1 rounded"
              value={formData.name || ""}
              onChange={(e) => handleChange("name", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Brand</label>
            <input
              className="w-full border px-2 py-1 rounded"
              value={formData.brand || ""}
              onChange={(e) => handleChange("brand", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <input
              className="w-full border px-2 py-1 rounded"
              value={formData.category || ""}
              onChange={(e) => handleChange("category", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Price</label>
            <input
              type="number"
              className="w-full border px-2 py-1 rounded"
              value={formData.price || ""}
              onChange={(e) => handleChange("price", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              Discount (%)
            </label>
            <input
              type="number"
              className="w-full border px-2 py-1 rounded"
              value={formData.discount || ""}
              onChange={(e) => handleChange("discount", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Stock</label>
            <input
              type="number"
              className="w-full border px-2 py-1 rounded"
              value={formData.countInStock || ""}
              onChange={(e) => handleChange("countInStock", e.target.value)}
            />
          </div>
          =
          <div>
            <label className="block text-sm font-medium mb-1">Rating</label>
            <input
              type="number"
              step="0.1"
              className="w-full border px-2 py-1 rounded"
              value={formData.rating || ""}
              onChange={(e) => handleChange("rating", e.target.value)}
            />
          </div>
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.isFeatured || false}
              onChange={(e) => handleChange("isFeatured", e.target.checked)}
            />
            <span>Featured</span>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Image URL</label>
            <input
              className="w-full border px-2 py-1 rounded"
              value={formData.images?.[0] || ""}
              onChange={(e) => handleChange("images", [e.target.value])}
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end space-x-2">
          <button
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            onClick={handleSubmit}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await getAllProducts();
        setData(res.data.products || []);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <p>Loading...</p>;

  const handleSave = async (updated) => {
    try {
      await updateProduct(updated._id, updated);
      setData((prev) => prev.map((p) => (p._id === updated._id ? updated : p)));
    } catch (err) {
      console.error("Update failed:", err);
      alert("Failed to update product");
    }
  };

  const columns = [
    "Images",
    "Name",
    "Brand",
    "Category",
    "Price",
    "Discount",
    "Stock",
    "Rating",
    "Featured",
    "Created At",
    "Updated At",
    "Actions",
  ];

  const rows = data.map((p) => ({
    images: p.images[0],
    name: p.name,
    brand: p.brand,
    category: p.category,
    price: `Rs. ${p.price}`,
    discount: `${p.discount}%`,
    stock: p.countInStock,
    rating: p.rating,
    featured: p.isFeatured ? "Yes" : "No",
    createdAt: new Date(p.createdAt).toLocaleDateString(),
    updatedAt: new Date(p.updatedAt).toLocaleDateString(),
    actions: (
      <button
        onClick={() => {
          setSelectedProduct(p);
          setModalOpen(true);
        }}
        className="text-blue-600 hover:text-blue-800"
      >
        <Edit2 size={16} />
      </button>
    ),
  }));

  return (
    <>
      <Table columns={columns} data={rows} />
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        product={selectedProduct}
      />
    </>
  );
}
