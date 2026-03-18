// src/pages/rooms/Deluxe.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Deluxe = () => {
  const { user } = useAuth();

  return (
    <div className="bg-slate-50">
      {/* Banner Section */}
      <section className="relative h-[50vh] min-h-[350px]">
        <img
          src="/deluxe.jpg"
          alt="Deluxe Room"
          className="absolute w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/50 to-slate-900/70"></div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              Deluxe Room
            </h1>
            <p className="text-slate-200 text-lg max-w-2xl mx-auto">
              Experience refined comfort in our elegantly designed Deluxe Room
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 text-sm font-medium rounded-full mb-4">
            Room Overview
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 mb-6">
            Your Sanctuary of Comfort
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Experience refined comfort in our Deluxe Room, thoughtfully designed
            for relaxation and elegance. Featuring a plush king-sized bed,
            modern interiors, and serene views, this room is ideal for couples
            and solo travelers seeking a peaceful stay near Lakeside Pokhara.
            Every detail has been carefully curated to ensure your stay is
            nothing short of extraordinary.
          </p>
        </div>

        {/* Room Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Image Gallery */}
          <div className="space-y-6">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src="/deluxe.jpg"
                alt="Deluxe Room Interior"
                className="w-full h-80 object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden shadow-md">
                <img
                  src="/deluxe.jpg"
                  alt="Deluxe Room View"
                  className="w-full h-40 object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-md bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center p-6">
                <div className="text-center text-white">
                  <svg className="w-10 h-10 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  <span className="text-sm font-medium">More Photos</span>
                </div>
              </div>
            </div>
          </div>

          {/* Amenities & Pricing */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-xl font-semibold text-slate-800 mb-6 flex items-center">
                <svg className="w-5 h-5 mr-2 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Room Amenities
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  "King-sized Bed",
                  "Free High-Speed Wi-Fi",
                  "Flat-screen TV",
                  "Mini Refrigerator",
                  "Tea & Coffee Maker",
                  "Air Conditioning",
                  "Room Service",
                  "In-room Safe",
                  "Hot & Cold Shower",
                  "Premium Toiletries",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center text-slate-600 text-sm"
                  >
                    <svg className="w-4 h-4 mr-2 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-lg p-8 text-white">
              <div className="text-center">
                <p className="text-slate-300 mb-2">Starting from</p>
                <p className="text-4xl md:text-5xl font-bold mb-2">
                  NPR 7,500
                  <span className="text-lg font-medium text-slate-400">
                    {" "}
                    / night
                  </span>
                </p>
                <p className="text-sm text-slate-400 mb-6">
                  Includes taxes and breakfast
                </p>
                {user ? (
                  <Link to="/book-now">
                    <button className="w-full py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-lg shadow-md hover:shadow-lg hover:from-orange-600 hover:to-amber-600 transition-all duration-300 transform hover:-translate-y-0.5">
                      Book This Room
                    </button>
                  </Link>
                ) : (
                  <div className="space-y-3">
                    <Link to="/login">
                      <button className="w-full py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-lg shadow-md hover:shadow-lg hover:from-orange-600 hover:to-amber-600 transition-all duration-300 transform hover:-translate-y-0.5">
                        Login to Book
                      </button>
                    </Link>
                    <p className="text-xs text-slate-400">
                      Don't have an account?{" "}
                      <Link to="/register" className="text-orange-400 hover:text-orange-300">
                        Register here
                      </Link>
                    </p>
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

export default Deluxe;
