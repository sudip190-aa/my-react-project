// src/pages/rooms/Honeymoon.jsx
import React from "react";
import NavBar from "../../components/NavBar";
import Footer from "../../components/Footer";

const Honeymoon = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <NavBar />

      <section className="max-w-6xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold mb-6 text-gray-900">
          Honeymoon Suite
        </h1>
        <p className="text-gray-700 mb-8">
          Romantic and cozy, the Honeymoon Suite features a king-sized bed,
          Jacuzzi bathtub, and private balcony. Ideal for couples celebrating a
          special occasion.
        </p>

        <img
          src="/honeymoon.jpg"
          alt="Honeymoon Suite"
          className="w-full rounded-2xl shadow-lg mb-8 object-cover max-h-[500px]"
        />

        <h2 className="text-2xl font-semibold mb-4">Amenities</h2>
        <ul className="list-disc list-inside text-gray-700 mb-8">
          <li>King-sized bed</li>
          <li>Jacuzzi bathtub</li>
          <li>Private balcony</li>
          <li>Ensuite bathroom with shower</li>
          <li>Flat-screen TV</li>
          <li>Mini fridge</li>
        </ul>

        <p className="text-gray-900 font-bold text-lg">
          Price: NPR 12,000 / night
        </p>
      </section>

      <Footer />
    </div>
  );
};

export default Honeymoon;
