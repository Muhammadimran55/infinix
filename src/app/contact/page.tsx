"use client";
import React, { useState } from "react";

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="max-w-lg mx-auto mt-24">
      <h1 className="text-3xl font-bold text-infinixGreen text-center mb-6">Contact Infinix</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your Name"
          className="w-full bg-black border border-gray-700 rounded-lg p-3 text-white"
          required
        />
        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Your Email"
          className="w-full bg-black border border-gray-700 rounded-lg p-3 text-white"
          required
        />
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Your Message"
          rows={4}
          className="w-full bg-black border border-gray-700 rounded-lg p-3 text-white"
          required
        />
        <button
          type="submit"
          className="w-full bg-infinixGreen text-black py-3 rounded-lg font-semibold hover:bg-emerald-400 transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
};

export default ContactPage;
