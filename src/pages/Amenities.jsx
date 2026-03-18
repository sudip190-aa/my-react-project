// src/pages/Amenities.jsx
import React from "react";

const amenitiesData = [
  {
    title: "Swimming Pool",
    description:
      "Enjoy a refreshing dip in our outdoor swimming pool with stunning views of Lakeside Pokhara. Poolside service available for drinks and light snacks.",
    image: "/pool.jpg",
    features: ["Heated Pool", "Poolside Bar", "Sun Loungers", "Towel Service"],
  },
  {
    title: "Conference & Event Hall",
    description:
      "State-of-the-art facilities for business meetings, conferences, and private events. Professional setup with modern AV equipment.",
    image: "/conference.jpg",
    features: ["AV Equipment", "Wi-Fi", "Catering", "Seating 100+"],
  },
  {
    title: "Restaurant & Bar",
    description:
      "Fine dining restaurant serving international cuisine, plus a bar with signature cocktails and premium spirits.",
    image: "/restaurant.jpg",
    features: ["Fine Dining", "Bar Service", "Lake View", "Live Music"],
  },
];

const Amenities = () => {
  return (
    <div className="bg-slate-50">
      {/* Hero Banner */}
      <section
        className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('/amenities.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-800/60 to-slate-900/80"></div>
        <div className="relative text-center px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            Amenities & Facilities
          </h1>
          <p className="text-slate-200 text-lg max-w-2xl mx-auto">
            Everything you need for a comfortable stay
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 mb-6">
          Experience Comfort & Luxury
        </h2>
        <p className="text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
          Hotel Barahi offers a wide range of premium amenities to make your
          stay memorable. From relaxation and wellness to fine dining and
          leisure activities, every detail is designed for your comfort.
        </p>
      </section>

      {/* Amenities Grid - ZigZag Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex flex-col gap-16">
          {amenitiesData.map((amenity, index) => (
            <div
              key={index}
              className={`flex flex-col lg:flex-row items-center gap-8 ${
                index % 2 !== 0 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className="w-full lg:w-1/2">
                <div className="relative rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src={amenity.image}
                    alt={amenity.title}
                    className="w-full h-64 lg:h-80 object-cover transform hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
              </div>

              {/* Text */}
              <div className="w-full lg:w-1/2 bg-white rounded-2xl shadow-lg p-8">
                <span className="inline-block px-3 py-1 bg-orange-100 text-orange-600 text-xs font-medium rounded-full mb-4">
                  Premium Facility
                </span>
                <h3 className="text-2xl font-serif font-bold text-slate-800 mb-4">
                  {amenity.title}
                </h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {amenity.description}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {amenity.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-center text-sm text-slate-700"
                    >
                      <svg
                        className="w-4 h-4 mr-2 text-green-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Amenities Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="text-center mb-12">
          <h3 className="text-2xl font-serif font-bold text-slate-800 mb-4">
            More Amenities
          </h3>
          <p className="text-slate-600">
            Additional services for your convenience
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: "📶", title: "Free Wi-Fi" },
            { icon: "🛎️", title: "24/7 Room Service" },
            { icon: "🧳", title: "Luggage Storage" },
            { icon: "🚗", title: "Free Parking" },
            { icon: "🏋️", title: "Fitness Center" },
            { icon: "🧘", title: "Spa Services" },
            { icon: "👶", title: "Child Care" },
            { icon: "🚌", title: "Airport Transfer" },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300"
            >
              <div className="text-3xl mb-3">{item.icon}</div>
              <h4 className="text-sm font-medium text-slate-700">
                {item.title}
              </h4>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Amenities;
