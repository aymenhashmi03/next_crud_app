import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white p-5">

      <h2 className="text-2xl font-bold mb-8">
        Admin
      </h2>

      <nav className="space-y-4">

        <Link href="/dashboard">
          Dashboard
        </Link>

        <br />

        <Link href="/dashboard/products">
          Products
        </Link>

      </nav>

    </aside>
  );
}