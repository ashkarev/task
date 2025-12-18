const Navbar = () => {
  return (
    <nav className="w-full border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
      
        <h1 className="text-xl font-bold">Positivus</h1>

     
        <ul className="hidden md:flex gap-6 text-sm text-gray-700">
          <li className="cursor-pointer hover:text-black">About us</li>
          <li className="cursor-pointer hover:text-black">Services</li>
          <li className="cursor-pointer hover:text-black">Use Cases</li>
          <li className="cursor-pointer hover:text-black">Pricing</li>
          <li className="cursor-pointer hover:text-black">Blog</li>
        </ul>

     
        <button className="border border-black px-4 py-2 rounded-md text-sm hover:bg-black hover:text-white transition">
          Request a quote
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

