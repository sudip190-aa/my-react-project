import { Link } from "react-router-dom";
import { HiOutlinePhotograph } from "react-icons/hi";

const roomsData = [
  { name: "Deluxe Room", image: "/deluxe.jpg", path: "/rooms/deluxe" },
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
  { name: "Family Room", image: "/family.jpg", path: "/rooms/family" },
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

export default function Home() {
  // Show only first 3 rooms as featured
  const featuredRooms = roomsData.slice(0, 3);

  return (
    <div className="bg-white">
      {/* Welcome Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-gold uppercase tracking-widest font-body mb-2">
            Welcome To
          </p>
          <h2 className="font-heading text-4xl md:text-5xl mb-8">
            Hotel Barahi
          </h2>
          <p className="font-body text-gray-800 leading-relaxed max-w-4xl mx-auto mb-14">
            Hotel Barahi offers a perfect blend of modern comfort and warm
            hospitality, providing guests with a relaxing and memorable stay.
            With elegant rooms, quality amenities, and attentive service, the
            hotel is an ideal choice for both leisure and business travelers
            seeking comfort and convenience.
          </p>

          {/* Image Card with Gallery Button */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-300">
            <img
              src="/hotel.jpg"
              alt="Hotel Barahi View"
              className="w-full h-[260px] md:h-[380px] object-cover"
            />
            <div className="absolute inset-0 bg-black/30"></div>
            <Link
              to="/gallery"
              className="absolute bottom-6 left-1/2 transform -translate-x-1/2"
            >
              <div className="bg-gradient-to-r from-gold/90 to-gold/70 backdrop-blur-lg px-6 py-3 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300 flex flex-col items-center text-white">
                <h3 className="font-heading text-lg mb-0.5">View Gallery</h3>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Rooms Section */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-900">
            Featured Rooms
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredRooms.map((room, index) => (
              <Link key={index} to={room.path}>
                <div className="relative bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transform transition hover:scale-105 hover:shadow-2xl">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-48 object-cover"
                  />
                  {/* Overlay on hover */}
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

          {/* View All Rooms Button */}
          <Link to="/rooms">
            <button className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5">
              View All Rooms
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
