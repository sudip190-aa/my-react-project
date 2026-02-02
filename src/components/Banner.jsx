import React from "react";

const Banner = () => {
  // Sample hotel features
  const features = [
    "5-Star Rating",
    "Ocean View Rooms",
    "24/7 Concierge",
    "Free WiFi",
    "Spa & Wellness",
    "Fine Dining",
  ];

  return (
    <div className="relative h-[90vh] min-h-[600px] overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-fade-in"
          style={{
            backgroundImage:
              'url("https://dynamic-media-cdn.tripadvisor.com/media/photo-o/29/33/71/39/hotel-barahi.jpg?w=1000&h=-1&s=1")',
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/40"></div>

        {/* Pattern Overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="max-w-3xl animate-slide-up">
            {/* Badge/Tagline */}
            <div className="inline-flex items-center mb-8">
              <div className="w-12 h-px bg-gradient-to-r from-amber-500 to-transparent mr-4"></div>
              <span className="bg-gradient-to-r from-amber-500/20 to-yellow-500/20 backdrop-blur-sm text-amber-300 px-6 py-2 rounded-full text-sm font-medium border border-amber-500/30 uppercase tracking-wider">
                Luxury Redefined
              </span>
              <div className="w-12 h-px bg-gradient-to-l from-amber-500 to-transparent ml-4"></div>
            </div>

            {/* Main Title */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight">
              Hotel
              <br />
              <span className="relative inline-block">
                <span className="text-amber-400 relative z-10">Barahi</span>
                <span className="absolute -bottom-2 left-0 w-full h-2 bg-amber-500/30 blur-md"></span>
              </span>
            </h1>

            {/* Description */}
            <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-xl leading-relaxed font-light">
              Experience unparalleled luxury with breathtaking views and
              world-class amenities in the heart of paradise.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <button className="group bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white font-bold py-4 px-10 rounded-full shadow-2xl hover:shadow-amber-500/25 transition-all duration-300 transform hover:-translate-y-1 text-lg flex items-center justify-center">
                <span>Book Now</span>
                <svg
                  className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </button>

              <button className="group bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-medium py-4 px-10 rounded-full border-2 border-white/30 hover:border-white/50 shadow-2xl hover:shadow-white/10 transition-all duration-300 transform hover:-translate-y-1 text-lg flex items-center justify-center">
                <svg
                  className="w-5 h-5 mr-2 group-hover:rotate-180 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                <span>Restart Experience</span>
              </button>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-amber-500/50 hover:bg-white/10 transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                >
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-amber-500 rounded-full mr-3 group-hover:scale-125 transition-transform"></div>
                    <span className="text-amber-200 text-sm font-medium">
                      {feature}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <a
          href="#content"
          className="flex flex-col items-center text-white/70 hover:text-white transition-colors group"
        >
          <span className="text-sm mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
            Explore More
          </span>
          <div className="animate-bounce group-hover:animate-none">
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
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </a>
      </div>
    </div>
  );
};

export default Banner;
