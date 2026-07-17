"use client";

import Link from "next/link";

export default function Table({ products, handleDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border border-gray-300 bg-white text-black">
        <thead className="bg-gray-100 text-black">
          <tr>
            <th className="border border-gray-300 p-3 font-semibold text-black">
              ID
            </th>
            <th className="border border-gray-300 p-3 font-semibold text-black">
              Name
            </th>
            <th className="border border-gray-300 p-3 font-semibold text-black">
              Price
            </th>
            <th className="border border-gray-300 p-3 font-semibold text-black">
              Category
            </th>
            <th className="border border-gray-300 p-3 font-semibold text-black">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr
              key={product._id}
              className="text-center bg-white hover:bg-gray-50"
            >
              <td className="border border-gray-300 p-3 text-black">
                {product._id}
              </td>

              <td className="border border-gray-300 p-3 text-black">
                {product.name}
              </td>

              <td className="border border-gray-300 p-3 text-black">
                {product.price}
              </td>

              <td className="border border-gray-300 p-3 text-black">
                {product.category}
              </td>

              <td className="border border-gray-300 p-3">
                <Link
                  href={`/dashboard/products/edit/${product._id}`}
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded mr-3"
                >
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(product._id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}