"use client";
import { useState } from "react";

export default function Hero() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const res = await fetch("/api/leads", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email }),
    });

    const data = await res.json();

    if (data.success) {
      alert("Form submitted successfully");
      setName("");
      setEmail("");
    }
  };

  return (
<section className="py-20 text-center">
      <div className="max-w-4xl mx-auto text-center px-4">
        <h1 className="text-4xl font-bold text-gray-800">
   Empower Your Team with Better Learning
        </h1>

        <p className="mt-4 text-gray-600">
          Enterprise learning programs designed for growth
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded px-4 py-2 w-full max-w-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border rounded px-4 py-2 w-full max-w-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded shadow transition">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}