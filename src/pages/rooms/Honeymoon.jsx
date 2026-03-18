// src/pages/rooms/Honeymoon.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Honeymoon = () => {
  const { user } = useAuth();

  return (
    <div className="bg-slate-50">
      <section className="relative h-[50vh] min-h-[350px]">
        <img src="/honeymoon.jpg" alt="Honeymoon Suite" className="absolute w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/50 to-slate-900/70"></div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center px-4">
            <span className="inline-block px-4 py-1.5 bg-pink-500 text-white text-sm font-medium rounded-full mb-4">Romantic Escape</span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Honeymoon Suite</h1>
            <p className="text-slate-200 text-lg max-w-2xl mx-auto">Create unforgettable memories in our romantic sanctuary</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-pink-100 text-pink-600 text-sm font-medium rounded-full mb-4">Romance Package</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 mb-6">Love in the Air</h2>
          <p className="text-lg text-slate-600 leading-relaxed">Celebrate your love in our beautifully appointed Honeymoon Suite.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img src="/honeymoon.jpg" alt="Honeymoon Suite Interior" className="w-full h-80 object-cover" />
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-xl font-semibold text-slate-800 mb-6 flex items-center">
                <svg className="w-5 h-5 mr-2 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Romantic Amenities
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {["King-sized Bed", "Rose Petal Setup", "Champagne on Arrival", "Free High-Speed Wi-Fi", "Flat-screen TV", "Jacuzzi Tub", "Romantic Candlelight Dinner", "Flower Decoration", "Breakfast in Bed", "Couple's Massage", "Private Balcony", "Special Turndown Service"].map((item, index) => (
                  <div key={index} className="flex items-center text-slate-600 text-sm">
                    <svg className="w-4 h-4 mr-2 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl shadow-lg p-8 text-white">
              <div className="text-center">
                <p className="text-pink-100 mb-2">Starting from</p>
                <p className="text-4xl md:text-5xl font-bold mb-2">NPR 15,000<span className="text-lg font-medium text-pink-100"> / night</span></p>
                <p className="text-sm text-pink-100 mb-6">Includes romantic package & breakfast</p>
                {user ? (
                  <Link to="/book-now">
                    <button className="w-full py-3 bg-white text-pink-600 font-semibold rounded-lg shadow-md hover:bg-pink-50 transition-all duration-300 transform hover:-translate-y-0.5">Book This Suite</button>
                  </Link>
                ) : (
                  <div className="space-y-3">
                    <Link to="/login"><button className="w-full py-3 bg-white text-pink-600 font-semibold rounded-lg shadow-md hover:bg-pink-50 transition-all duration-300 transform hover:-translate-y-0.5">Login to Book</button></Link>
                    <p className="text-xs text-pink-100">Don't have an account? <Link to="/register" className="text-pink-200 hover:text-white">Register here</Link></p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <Link to="/rooms" className="inline-flex items-center text-orange-500 hover:text-orange-600 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to All Rooms
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Honeymoon;
