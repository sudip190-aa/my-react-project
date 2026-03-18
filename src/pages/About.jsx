// src/pages/About.jsx
import React from "react";

const features = [
  {
    title: "Luxury Rooms",
    desc: "Thoughtfully designed rooms offering comfort, elegance, and peaceful stays near Phewa Lake.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
        />
      </svg>
    ),
  },
  {
    title: "Fine Dining",
    desc: "Delight in local Nepali flavors and international cuisine with scenic surroundings.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    title: "Warm Hospitality",
    desc: "Personalized service and genuine care to make every guest feel at home.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    ),
  },
];

const About = () => {
  return (
    <div className="bg-slate-50">
      {/* Hero Banner */}
      <section
        className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('/hotel-barahi.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-800/60 to-slate-900/80"></div>
        <div className="relative text-center px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            About Hotel Barahi
          </h1>
          <p className="text-slate-200 text-lg max-w-2xl mx-auto">
            Your gateway to luxury in Pokhara
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Intro */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 text-sm font-medium rounded-full mb-4">
            Welcome to Pokhara
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 mb-6">
            A Peaceful Retreat by Phewa Lake
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Located in the heart of Lakeside, Pokhara, Hotel Barahi offers a
            perfect blend of comfort, scenic beauty, and warm hospitality.
            Surrounded by breathtaking views of Phewa Lake and the Annapurna
            mountain range, our hotel is an ideal destination for travelers
            seeking relaxation, adventure, and cultural experiences.
          </p>
        </div>

        {/* Location Section */}
        <div className="flex flex-col lg:flex-row items-center gap-12 mb-20">
          <div className="flex-1">
            <span className="inline-block px-4 py-1.5 bg-amber-100 text-amber-600 text-sm font-medium rounded-full mb-4">
              Prime Location
            </span>
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-slate-800 mb-6">
              Lakeside Paradise
            </h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              Hotel Barahi is situated just steps away from Phewa Lake, allowing
              guests to enjoy serene lakeside walks, boating experiences, and
              easy access to Pokhara's vibrant cafés, shops, and adventure hubs.
              Popular attractions such as Sarangkot, World Peace Pagoda, and
              Davis Falls are all within easy reach.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-slate-700 font-medium">
                <svg
                  className="w-5 h-5 text-orange-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                </svg>
                Lakeside, Pokhara, Nepal
              </div>
              <div className="flex items-center gap-3 text-slate-700 font-medium">
                <svg
                  className="w-5 h-5 text-orange-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Views of Phewa Lake & Annapurna Range
              </div>
            </div>
          </div>
          <div className="flex-1 rounded-2xl overflow-hidden shadow-lg">
            <img
              src="/pokhara-lake.jpg"
              alt="Lakeside Pokhara"
              className="w-full h-full object-cover max-h-[400px]"
            />
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-xl bg-orange-100 text-orange-500">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">
                {item.title}
              </h3>
              <p className="text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
