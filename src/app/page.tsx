import React from "react";

const HomePage: React.FC = () => {
  return (
    <section className="text-center space-y-16 mt-24">
      {/* Hero Section */}
      <div className="space-y-4">
        <h1 className="text-5xl font-extrabold text-infinixGreen">Infinix Mobile</h1>
        <p className="text-white-300 max-w-2xl mx-auto">
          Redefining smartphone innovation with cutting-edge design, powerful performance, 
          and seamless technology — built for the modern world.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <a
            href="/about"
            className="px-6 py-3 bg-infinixGreen text-black rounded-lg font-semibold hover:bg-emerald-400 transition"
          >
            Learn More
          </a>
          <a
            href="/contact"
            className="px-6 py-3 border border-infinixGreen text-infinixGreen rounded-lg hover:bg-infinixGreen hover:text-black transition"
          >
            Contact Us
          </a>
        </div>
      </div>

      {/* Product Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {[
          { title: "Stylish Design", desc: "Sleek, lightweight designs that blend innovation with style." },
          { title: "Powerful Performance", desc: "Equipped with advanced processors and optimized systems." },
          { title: "Next-Level Cameras", desc: "Capture every detail with AI-powered camera technology." },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-blue rounded-2xl p-8 border border-gray-800 hover:border-infinixGreen transition"
          >
            <h3 className="text-xl font-bold text-infinixGreen mb-3">{item.title}</h3>
            <p className="text-blue-400">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-infinixGreen to-emerald-500 text-blue py-16 rounded-3xl shadow-lg">
        <h2 className="text-3xl font-bold mb-4">Experience the Power of Infinix</h2>
        <p className="text-white-800 mb-6">Innovation for everyone, anywhere, anytime.</p>
        <a
          href="/contact"
          className="px-8 py-3 bg-blue text-infinixGreen font-semibold rounded-lg hover:bg-red-900 transition"
        >
          Get in Touch
        </a>
      </div>
    </section>
  );
};

export default HomePage;
