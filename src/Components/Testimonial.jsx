const testimonials = [
  "Great results and professional service. Highly recommended.",
  "Our traffic and leads increased significantly after working with them.",
  "Reliable team with clear communication and strong execution.",
];

const Testimonials = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold mb-10">Testimonials</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="bg-black text-white rounded-xl p-6"
          >
            <p className="text-sm">{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
