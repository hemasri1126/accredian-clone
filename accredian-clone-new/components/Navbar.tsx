export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 shadow-md bg-white sticky top-0 z-10">
      <h1 className="text-xl font-bold text-blue-600">Accredian</h1>

      <div className="space-x-6 text-gray-700">
        <a href="#" className="hover:text-blue-500">Home</a>
        <a href="#" className="hover:text-blue-500">Programs</a>
        <a href="#" className="hover:text-blue-500">Contact</a>
      </div>
    </nav>
  );
}