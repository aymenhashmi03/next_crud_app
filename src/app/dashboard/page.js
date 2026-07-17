"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
      });

      router.push("/login");
      router.refresh();
    } catch (error) {
      console.log(error);
      alert("Logout Failed");
    }
  };

  return (
    <div className="p-10">

      <div className="flex justify-between items-center mb-10">

        <h1 className="text-4xl font-bold text-black">
          Dashboard
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-5 py-3 rounded-lg"
        >
          Logout
        </button>

      </div>

      <div className="grid grid-cols-3 gap-6">

        <Link
          href="/dashboard/products"
          className="border rounded-xl p-8 shadow hover:shadow-lg"
        >
          <h2 className="text-2xl font-semibold text-gray-600">
            Products
          </h2>

          <p className="mt-3 text-gray-600">
            Manage Products CRUD
          </p>
        </Link>

      </div>

    </div>
  );
}