// src/pages/rooms/Presidential.jsx
import React from "react";
import NavBar from "../../components/NavBar";
import Footer from "../../components/Footer";

const Presidential = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <NavBar />

      <section className="max-w-6xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold mb-6 text-gray-900">
          Presidential Suite
        </h1>
        <p className="text-gray-700 mb-8">
          The Presidential Suite offers ultimate luxury with a spacious bedroom,
          living room, private balcony, and panoramic views of Nagarkot. Perfect
          for VIP guests and special occasions.
        </p>

        <img
          src="/presidential.jpg"
          alt="Presidential Suite"
          className="w-full rounded-2xl shadow-lg mb-8 object-cover max-h-[500px]"
        />

        <h2 className="text-2xl font-semibold mb-4">Amenities</h2>
        <ul className="list-disc list-inside text-gray-700 mb-8">
          <li>King-sized bed</li>
          <li>Private living room</li>
          <li>Balcony with panoramic views</li>
          <li>Ensuite bathroom with bathtub & shower</li>
          <li>Mini fridge & coffee machine</li>
          <li>Flat-screen TV & sound system</li>
        </ul>

        <p className="text-gray-900 font-bold text-lg">
          Price: NPR 15,000 / night
        </p>
      </section>

      <Footer />
    </div>
  );
};

export default Presidential;
