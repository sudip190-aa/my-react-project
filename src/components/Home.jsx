import { Link } from "react-router-dom";

const roomsData = [
  { name: "Deluxe Room", image: "/deluxe.jpg", path: "/rooms/deluxe", price: "NPR 7,500" },
  { name: "Executive Suite", image: "/executive.jpg", path: "/rooms/executive", price: "NPR 12,000" },
  { name: "Presidential Suite", image: "/presidential.jpg", path: "/rooms/presidential", price: "NPR 25,000" },
  { name: "Family Room", image: "/family.jpg", path: "/rooms/family", price: "NPR 9,500" },
  { name: "Honeymoon Suite", image: "/honeymoon.jpg", path: "/rooms/honeymoon", price: "NPR 15,000" },
  { name: "Standard Room", image: "/standard.jpg", path: "/rooms/standard", price: "NPR 5,500" },
];

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    title: "Luxury Rooms",
    description: "Elegantly designed rooms with modern amenities and stunning views",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "24/7 Service",
    description: "Round-the-clock concierge and room service for your convenience",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: "Scenic Location",
    description: "Located near Phewa Lake with breathtaking mountain views",
  },
];

export default function Home() {
  const featuredRooms = roomsData.slice(0, 3);

  return (
    <div className="bg-white">
      {/* Welcome Section */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 text-sm font-medium rounded-full mb-4">
              Welcome to Hotel Barahi
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-slate-800 mb-6">
              Experience Luxury in Pokhara
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-10">
              Nestled in the heart of Lakeside Pokhara, Hotel Barahi offers a perfect blend of
              modern comfort and warm Nepalese hospitality. With breathtaking views of the
              Annapurna mountain range and Phewa Lake, we provide an unforgettable escape
              for leisure and business travelers alike.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-orange-100 text-orange-500 mb-5 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Rooms Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 bg-amber-100 text-amber-600 text-sm font-medium rounded-full mb-4">
              Our Accommodations
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-slate-800 mb-4">
              Featured Rooms & Suites
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Discover our handpicked selection of luxurious rooms and suites,
              each designed for your comfort and relaxation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredRooms.map((room, index) => (
              <Link
                key={index}
                to={room.path}
                className="group"
              >
                <div className="relative bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm text-slate-800 text-sm font-medium rounded-full">
                        {room.price} / night
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-slate-800 group-hover:text-orange-500 transition-colors duration-300">
                      {room.name}
                    </h3>
                    <div className="mt-3 flex items-center text-slate-500 text-sm">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      View Details
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/rooms">
              <button className="px-8 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-lg shadow-md hover:shadow-lg hover:from-orange-600 hover:to-amber-600 transition-all duration-300 transform hover:-translate-y-0.5">
                View All Rooms
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="/pokhara-lake.jpg" alt="Background" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-6">
            Ready for an Unforgettable Stay?
          </h2>
          <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
            Book your dream vacation today and experience the magic of Hotel Barahi.
            Create memories that will last a lifetime.
          </p>
          <Link to="/book-now">
            <button className="px-8 py-4 bg-white text-slate-900 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5">
              Book Your Stay Now
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
