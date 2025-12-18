const Hero = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
     
      <div>
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Navigating the <br /> digital landscape <br /> for success
        </h1>

        <p className="mt-6 text-gray-600">
          Our digital marketing agency helps businesses grow and succeed
          online through a range of services including SEO, PPC, social media
          marketing, and content creation.
        </p>

        <button className="mt-8 bg-black text-white px-6 py-3 rounded-md hover:opacity-90">
          Book a consultation
        </button>
      </div>

      <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center">
        <span className="text-gray-400"><img src="" alt="" /></span>
      </div>
    </section>
  );
};

export default Hero;
