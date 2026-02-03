// src/components/RoomsBanner.jsx
import React from "react";

const RoomsBanner = () => {
  return (
    <section
      className="relative h-64 md:h-96 bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://dynamic-media-cdn.tripadvisor.com/media/photo-o/10/b6/68/e4/hotel-barahi.jpg?w=1000&h=-1&s=1')", // Place a suitable rooms banner image in public folder
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Banner Text */}
      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-3xl md:text-5xl font-bold mb-2">Rooms & Suites</h1>
        <p className="text-sm md:text-lg max-w-2xl mx-auto">
          Experience luxury and comfort in our elegantly designed rooms
        </p>
      </div>
    </section>
  );
};

export default RoomsBanner;
