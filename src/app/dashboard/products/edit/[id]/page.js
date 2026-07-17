"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function EditProductPage() {
  const { id } = useParams();
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
  });

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const response = await fetch(`/api/products/${id}`);

      if (!response.ok) {
        throw new Error("Failed to fetch product");
      }

      const data = await response.json();

      setFormData({
        name: data.name,
        price: data.price,
        category: data.category,
      });
    } catch (error) {
      console.log(error);
      alert("Product not found");
      router.push("/dashboard/products");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setUpdating(true);

      const response = await fetch(`/api/products/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          price: Number(formData.price),
          category: formData.category,
        }),
      });

      if (!response.ok) {
        throw new Error("Update failed");
      }

      alert("Product Updated Successfully");

      router.push("/dashboard/products");
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-semibold text-gray-900">
          Loading...
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">

      <div className="flex justify-between items-center mb-8">

        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Edit Product
          </h1>

          <p className="text-gray-500 mt-2">
            Update product information
          </p>
        </div>

        <Link
          href="/dashboard/products"
          className="border border-gray-300 px-5 py-2 rounded-lg hover:bg-gray-100 text-gray-900"
        >
          Back
        </Link>

      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white border rounded-xl p-8 space-y-6"
      >

        <div>
          <label className="block mb-2 font-medium text-gray-900">
            Product Name
          </label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium text-gray-900">
            Price
          </label>

          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium text-gray-900">
            Category
          </label>

          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex justify-end gap-4 pt-4">

          <Link
            href="/dashboard/products"
            className="px-6 py-3 rounded-lg border border-gray-300 text-gray-900 hover:bg-gray-100"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={updating}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition disabled:opacity-50"
          >
            {updating ? "Updating..." : "Update Product"}
          </button>

        </div>

      </form>

    </div>
  );
}