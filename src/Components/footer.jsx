const Footer = () => {
  return (
    <footer className="bg-black text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-bold text-lg">Positivus</h3>
          <p className="text-sm mt-2 text-gray-400">
            © 2025 Positivus. All rights reserved.
          </p>
        </div>

        <div className="flex gap-6 text-sm md:justify-end">
          <span>About</span>
          <span>Services</span>
          <span>Contact</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
