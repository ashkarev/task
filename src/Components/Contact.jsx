const Contact = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="bg-gray-100 rounded-3xl p-10 grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left text */}
        <div>
          <h2 className="inline-block bg-lime-300 px-3 py-1 rounded-md font-semibold">
            Contact Us
          </h2>

          <p className="mt-6 text-gray-600 max-w-md">
            Connect with us. Let’s discuss your digital marketing needs.
          </p>

          {/* Radio */}
          <div className="mt-6 flex items-center gap-6 text-sm">
            <label className="flex items-center gap-2">
              <input type="radio" name="type" defaultChecked />
              Say Hi
            </label>

            <label className="flex items-center gap-2">
              <input type="radio" name="type" />
              Get a Quote
            </label>
          </div>
        </div>

        {/* Right form */}
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:border-black"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:border-black"
          />

          <textarea
            placeholder="Message"
            rows="4"
            className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:border-black"
          />

          <button
            type="button"
            className="w-full bg-black text-white py-3 rounded-md hover:opacity-90"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
