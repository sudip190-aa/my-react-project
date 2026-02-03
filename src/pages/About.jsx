// src/pages/About.jsx
import React from "react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Navbar */}
      <NavBar />

      {/* About Content */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center">
          About Hotel Barahi
        </h1>
        <p className="text-gray-700 leading-relaxed text-lg md:text-xl max-w-4xl mx-auto text-center mb-10">
          Hotel Barahi is a luxurious retreat that combines elegance, comfort,
          and exceptional hospitality. Our mission is to provide guests with an
          unforgettable experience by offering exquisite rooms, world-class
          amenities, and personalized service. Whether you are traveling for
          business or leisure, Hotel Barahi ensures a memorable stay in the
          heart of the city.
        </p>

        {/* Example Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition">
            <h3 className="text-2xl font-semibold mb-2">Luxury Rooms</h3>
            <p className="text-gray-600">
              Elegant, spacious rooms designed for comfort and relaxation.
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition">
            <h3 className="text-2xl font-semibold mb-2">Fine Dining</h3>
            <p className="text-gray-600">
              World-class cuisine and a variety of dining experiences.
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition">
            <h3 className="text-2xl font-semibold mb-2">Exceptional Service</h3>
            <p className="text-gray-600">
              Friendly staff dedicated to making your stay memorable.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default About;
