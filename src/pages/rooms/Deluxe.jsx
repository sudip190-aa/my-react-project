// src/pages/rooms/Deluxe.jsx
import React from "react";
import NavBar from "../../components/NavBar";
import Footer from "../../components/Footer";

const Deluxe = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <NavBar />

      <section className="max-w-6xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold mb-6 text-gray-900">Deluxe Room</h1>
        <p className="text-gray-700 mb-8">
          Our Deluxe Room offers a comfortable and modern space with a
          king-sized bed, elegant décor, and scenic views. Perfect for couples
          or solo travelers seeking luxury and convenience.
        </p>

        <img
          src="/deluxe.jpg"
          alt="Deluxe Room"
          className="w-full rounded-2xl shadow-lg mb-8 object-cover max-h-[500px]"
        />

        <h2 className="text-2xl font-semibold mb-4">Amenities</h2>
        <ul className="list-disc list-inside text-gray-700 mb-8">
          <li>King-sized bed</li>
          <li>Ensuite bathroom with shower</li>
          <li>Free Wi-Fi</li>
          <li>Flat-screen TV</li>
          <li>Mini fridge</li>
          <li>Tea/Coffee maker</li>
        </ul>

        <p className="text-gray-900 font-bold text-lg">
          Price: NPR 7,500 / night
        </p>
      </section>

      <Footer />
    </div>
  );
};

export default Deluxe;
