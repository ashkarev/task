const services = [
  "Search engine optimization",
  "Pay-per-click advertising",
  "Social media marketing",
  "Email marketing",
  "Content creation",
  "Analytics and tracking",
];

const Service = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold mb-10">Services</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {services.map((item, index) => (
          <div
            key={index}
            className="border rounded-xl p-6 flex justify-between items-center hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold">{item}</h3>
            <button className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center">
              →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Service;
