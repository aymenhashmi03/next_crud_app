export default function Navbar() {
  return (
    <header className="h-16 border-b flex items-center justify-between px-6">

      <h2 className="text-xl font-semibold">
        Dashboard
      </h2>

      <button className="bg-red-500 text-white px-4 py-2 rounded-lg">
        Logout
      </button>

    </header>
  );
}