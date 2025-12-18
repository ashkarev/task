const cases = [
  "Increased website traffic by 200% using SEO strategy",
  "Boosted social media engagement by 150%",
  "Generated 3x leads with PPC campaigns",
];

const CaseStudies = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold mb-10">Case Studies</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {cases.map((item, index) => (
          <div
            key={index}
            className="bg-black text-white rounded-xl p-6 flex flex-col justify-between"
          >
            <p className="text-sm">{item}</p>
            <span className="text-lime-400 mt-6 cursor-pointer">Learn more →</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CaseStudies;
