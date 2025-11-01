import React from "react";

const AboutPage: React.FC = () => {
  return (
    <section className="max-w-4xl mx-auto text-center space-y-8 mt-24">
      <h1 className="text-4xl font-bold text-infinixGreen">About Infinix</h1>
      <p className="text-gray-400 leading-relaxed">
        Infinix Mobile, a global smartphone brand founded in 2013, designs high-end smartphones
        that blend innovation and style. With a focus on affordability, quality, and performance,
        Infinix is reshaping how people experience technology.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="bg-black p-6 rounded-xl border border-gray-800 hover:border-infinixGreen transition">
          <h3 className="text-xl font-semibold text-infinixGreen mb-2">Our Mission</h3>
          <p className="text-gray-400">
            To make technology accessible to everyone and empower users with smart innovation.
          </p>
        </div>
        <div className="bg-black p-6 rounded-xl border border-gray-800 hover:border-infinixGreen transition">
          <h3 className="text-xl font-semibold text-infinixGreen mb-2">Our Vision</h3>
          <p className="text-gray-400">
            To be a leading global smartphone brand offering top-notch features with style.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
