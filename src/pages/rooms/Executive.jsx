// src/pages/rooms/Executive.jsx
import React from "react";
import NavBar from "../../components/NavBar";
import Footer from "../../components/Footer";

const Executive = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <NavBar />

      <section className="max-w-6xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold mb-6 text-gray-900">
          Executive Suite
        </h1>
        <p className="text-gray-700 mb-8">
          The Executive Suite provides a spacious living area, king-sized bed,
          modern amenities, and elegant décor. Ideal for business travelers or
          guests seeking extra comfort.
        </p>

        <img
          src="/executive.jpg"
          alt="Executive Suite"
          className="w-full rounded-2xl shadow-lg mb-8 object-cover max-h-[500px]"
        />

        <h2 className="text-2xl font-semibold mb-4">Amenities</h2>
        <ul className="list-disc list-inside text-gray-700 mb-8">
          <li>King-sized bed</li>
          <li>Living area with sofa</li>
          <li>Ensuite bathroom with bathtub</li>
          <li>Free Wi-Fi</li>
          <li>Work desk</li>
          <li>Flat-screen TV</li>
        </ul>

        <p className="text-gray-900 font-bold text-lg">
          Price: NPR 10,000 / night
        </p>
      </section>

      <Footer />
    </div>
  );
};

export default Executive;
