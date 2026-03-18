// src/pages/Dining.jsx
import React from "react";

const diningData = [
  {
    title: "Main Restaurant",
    image: "/main-restaurant.jpg",
    description: "Fine dining experience with panoramic lake views",
    cuisine: "International & Local",
  },
  {
    title: "Poolside Cafe",
    image: "/poolside.jpg",
    description: "Casual bites and refreshing drinks by the pool",
    cuisine: "Light Fare & Beverages",
  },
  {
    title: "Family Launch Area",
    image: "/family-launch.jpg",
    description: "Spacious area perfect for family gatherings",
    cuisine: "Family Style",
  },
  {
    title: "Bar & Spirits",
    image: "/bar.jpg",
    description: "Exquisite cocktails and premium spirits",
    cuisine: "Beverages & Snacks",
  },
  {
    title: "Dessert Corner",
    image: "/dessert.jpg",
    description: "Sweet treats and freshly baked pastries",
    cuisine: "Desserts & Pastries",
  },
  {
    title: "Coffee & Tea",
    image: "/coffee.jpg",
    description: "Premium coffee and specialty teas",
    cuisine: "Beverages",
  },
];

const Dining = () => {
  return (
    <div className="bg-slate-50">
      {/* Hero Banner */}
      <section
        className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('/cooks.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-800/60 to-slate-900/80"></div>
        <div className="relative text-center px-4">
          <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 text-sm font-medium rounded-full mb-4">
            Culinary Experiences
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            Dining at Hotel Barahi
          </h1>
          <p className="text-slate-200 text-lg max-w-2xl mx-auto">
            Taste the finest of local and international cuisine
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 mb-6">
          Taste the Best of Lakeside Pokhara
        </h2>
        <p className="text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
          Hotel Barahi offers exquisite dining options for every mood. From
          casual meals to fine dining, enjoy a culinary journey featuring local
          and international flavors prepared by our expert chefs.
        </p>
      </section>

      {/* Dining Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {diningData.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-slate-800 text-xs font-medium rounded-full">
                    {item.cuisine}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-slate-800 mb-2 group-hover:text-orange-500 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dining;
