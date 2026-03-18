// src/pages/Gallery.jsx
import React from "react";

const galleryImages = [
  { src: "/hotel.jpg", title: "Hotel Exterior" },
  { src: "/bar.jpg", title: "Bar and Lounge" },
  { src: "/cooks.jpg", title: "Our Expert Chefs" },
  { src: "/deluxe.jpg", title: "Deluxe Rooms" },
  { src: "/executive.jpg", title: "Executive Rooms" },
  { src: "/family.jpg", title: "Family Rooms" },
  { src: "/honeymoon.jpg", title: "Honeymoon Suites" },
  { src: "/presidential.jpg", title: "Presidential Suites" },
  { src: "/standard.jpg", title: "Standard Rooms" },
  { src: "/main-restaurant.jpg", title: "Fine Dining" },
  { src: "/pool.jpg", title: "Swimming Pool" },
  { src: "/pokhara-lake.jpg", title: "Pokhara Lake View" },
];

const Gallery = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 text-sm font-medium rounded-full mb-4">
            Moments at
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-800 mb-4">
            Hotel Barahi
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Discover the elegance, comfort, and scenic beauty of Hotel Barahi,
            located near Lakeside Pokhara.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {galleryImages.map((img, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer"
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-4">
                <h3 className="text-white font-semibold text-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {img.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-serif font-bold text-white mb-4">
            Experience Hotel Barahi in Person
          </h3>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            Book your stay with us and create unforgettable memories at our
            beautiful property.
          </p>
          <a
            href="/book-now"
            className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:from-orange-600 hover:to-amber-600 transition-all duration-300 transform hover:-translate-y-0.5"
          >
            Book Your Stay
          </a>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
