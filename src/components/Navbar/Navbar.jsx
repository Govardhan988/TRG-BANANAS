import logo from "../../assets/logo (1).png";

function Navbar() {
  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <img
  src={logo}
  alt="TRG Bananas"
  className="h-32 object-contain"
/>

        <ul className="hidden md:flex gap-8 font-semibold text-gray-700">
          <li className="text-green-700">Home</li>
          <li>Products</li>
          <li>Shops</li>
          <li>Bulk Orders</li>
          <li>Contact</li>
        </ul>

        <button className="bg-green-600 text-white px-6 py-2 rounded-full">
          Login
        </button>
      </div>
    </nav>
  );
}

export default Navbar;