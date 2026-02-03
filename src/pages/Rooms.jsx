import React from "react";
import { Link } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import RoomsBanner from "../components/RoomsBanner"; // <-- import the new banner

const roomsData = [
  { name: "Deluxe Room", 
    image: "/deluxe.jpg", 
    path: "/rooms/deluxe" },
  {
    name: "Executive Suite",
    image: "/executive.jpg",
    path: "/rooms/executive",
  },
  {
    name: "Presidential Suite",
    image: "/presidential.jpg",
    path: "/rooms/presidential",
  },
  { name: "Family Room",
    image: "/family.jpg", 
    path: "/rooms/family" },
  {
    name: "Honeymoon Suite",
    image: "/honeymoon.jpg",
    path: "/rooms/honeymoon",
  },
  {
    name: "Standard Room",
    image: "/standard.jpg",
    path: "/rooms/standard",
  },
];

const Rooms = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <NavBar />

      {/* Dedicated Rooms Banner */}
      <RoomsBanner />

      {/* Rooms Grid Section */}
      <section className="py-20 px-4 max-w-6xl mx-auto text-center">
        <p className="text-gray-700 max-w-3xl mx-auto mb-12">
          Discover our luxurious rooms and suites, designed for comfort and
          style. Whether you’re traveling for business or leisure, we have the
          perfect room for you.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {roomsData.map((room, index) => (
            <Link key={index} to={room.path}>
              <div className="relative bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transform transition hover:scale-105 hover:shadow-2xl">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-black/25 opacity-0 hover:opacity-100 transition flex items-center justify-center">
                  <span className="text-white font-semibold text-lg bg-orange-500 px-4 py-2 rounded-lg shadow-lg">
                    View Details
                  </span>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {room.name}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Rooms;
