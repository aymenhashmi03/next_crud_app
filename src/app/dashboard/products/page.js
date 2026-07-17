"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Table from "@/components/ui/Table";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch("/api/products");

      const data = await response.json();

      setProducts(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`/api/products/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Delete failed");
      }

      setProducts((prevProducts) =>
        prevProducts.filter(
          (product) => product._id !== id
        )
      );

      alert("Product Deleted Successfully");
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <h2 className="text-xl font-semibold text-black">
        Loading...
      </h2>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6 text-black">
        <h1 className="text-3xl font-bold">
          Products
        </h1>

        <Link
          href="/dashboard/products/add"
          className="bg-blue-600 text-black px-5 py-3 rounded-lg"
        >
          Add Product
        </Link>
      </div>

      <input
        type="text"
        placeholder="Search Product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border rounded-lg p-3 w-80 mb-6 text-black"
      />

      <Table
        products={filteredProducts}
        handleDelete={handleDelete}
      />
    </div>
  );
}