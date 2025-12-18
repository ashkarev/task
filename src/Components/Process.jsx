const steps = [
  {
    number: "01",
    title: "Consultation",
    desc: "We discuss your business goals, target audience, and current marketing efforts.",
  },
  {
    number: "02",
    title: "Research and Strategy Development",
    desc: "We analyze your industry and competitors to build a tailored strategy.",
  },
  {
    number: "03",
    title: "Implementation",
    desc: "We execute the strategy and optimize continuously for best results.",
  },
];

const Process = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold mb-10">Our Working Process</h2>

      <div className="space-y-6">
        {steps.map((step, index) => (
          <div
            key={index}
            className="border rounded-xl p-6 flex flex-col md:flex-row gap-6"
          >
            <div className="text-4xl font-bold text-lime-500">
              {step.number}
            </div>

            <div>
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="text-gray-600 mt-2">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Process;
