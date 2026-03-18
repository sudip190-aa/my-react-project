// src/pages/Rooms.jsx
import React from "react";
import { Link } from "react-router-dom";

const roomsData = [
  {
    name: "Deluxe Room",
    image: "/deluxe.jpg",
    path: "/rooms/deluxe",
    price: "NPR 7,500",
    tag: "Popular",
  },
  {
    name: "Executive Suite",
    image: "/executive.jpg",
    path: "/rooms/executive",
    price: "NPR 12,000",
    tag: "Premium",
  },
  {
    name: "Presidential Suite",
    image: "/presidential.jpg",
    path: "/rooms/presidential",
    price: "NPR 25,000",
    tag: "Luxury",
  },
  {
    name: "Family Room",
    image: "/family.jpg",
    path: "/rooms/family",
    price: "NPR 9,500",
    tag: "Family",
  },
  {
    name: "Honeymoon Suite",
    image: "/honeymoon.jpg",
    path: "/rooms/honeymoon",
    price: "NPR 15,000",
    tag: "Romantic",
  },
  {
    name: "Standard Room",
    image: "/standard.jpg",
    path: "/rooms/standard",
    price: "NPR 5,500",
    tag: "Budget",
  },
];

const Rooms = () => {
  return (
    <div className="bg-slate-50">
      {/* Banner */}
      <section className="relative h-[40vh] min-h-[300px]">
        <img
          src="/hotel.jpg"
          alt="Our Rooms"
          className="absolute w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-800/60 to-slate-900/80"></div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              Our Rooms & Suites
            </h1>
            <p className="text-slate-200 text-lg max-w-2xl mx-auto">
              Discover luxurious accommodations for every traveler
            </p>
          </div>
        </div>
      </section>

      {/* Rooms Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 text-sm font-medium rounded-full mb-4">
            Accommodations
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 mb-4">
            Choose Your Perfect Stay
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Discover our luxurious rooms and suites, designed for comfort and
            style. Whether you're traveling for business or leisure, we have the
            perfect room for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {roomsData.map((room, index) => (
            <Link key={index} to={room.path} className="group">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                  {room.tag && (
                    <span className="absolute top-4 left-4 px-3 py-1 bg-orange-500 text-white text-xs font-medium rounded-full">
                      {room.tag}
                    </span>
                  )}
                  <div className="absolute bottom-4 right-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-slate-800 text-sm font-semibold rounded-full">
                      {room.price} / night
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-slate-800 group-hover:text-orange-500 transition-colors">
                    {room.name}
                  </h3>
                  <div className="mt-3 flex items-center text-slate-500 text-sm">
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                    View Details
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Rooms;
