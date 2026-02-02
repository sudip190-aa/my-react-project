import React, { useState } from "react";

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("About");

  const navItems = [
    { label: "About", href: "#" },
    { label: "Rooms & Suites", href: "#" },
    { label: "Amenities", href: "#" },
    { label: "Dining", href: "#" },
    { label: "Contact Us", href: "#" },
  ];

  return (
    <nav className="sticky top-0 z-50 py-4 px-4 md:px-8">
      {/* Main Nav Container */}
      <div className="container mx-auto">
        <div className="relative">
          {/* Glass Effect Nav Background */}
          <div className="absolute inset-0 bg-white/90 backdrop-blur-lg rounded-3xl shadow-xl border border-white/20"></div>

          {/* Nav Content */}
          <div className="relative z-10">
            <div className="flex items-center justify-between px-6 py-4">
              {/* Logo/Title */}
              <div className="flex items-center">
                <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 tracking-tight">
                  Hotel Barahi
                </h1>
              </div>

              {/* Desktop Navigation Links */}
              <div className="hidden md:flex items-center space-x-1">
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => setActiveLink(item.label)}
                    className={`px-6 py-3 rounded-2xl text-lg font-medium transition-all duration-300 ${
                      activeLink === item.label
                        ? "text-orange-600 bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 shadow-md"
                        : "text-gray-900 hover:text-orange-600 hover:bg-orange-50/50"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Desktop Buttons */}
              <div className="hidden md:flex items-center space-x-3">
                <button className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5">
                  Book Now
                </button>
              </div>

              {/* Mobile menu button */}
              <button
                className="md:hidden p-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
              >
                <svg
                  className="w-6 h-6 text-gray-800"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {isMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>

            {/* Mobile Navigation Menu */}
            <div
              className={`md:hidden overflow-hidden transition-all duration-300 ${
                isMenuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className="px-6 pb-6 pt-2 border-t border-gray-200/50">
                <div className="space-y-2">
                  {navItems.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => {
                        setActiveLink(item.label);
                        setIsMenuOpen(false);
                      }}
                      className={`w-full text-left px-4 py-4 rounded-2xl text-lg font-medium transition-all duration-300 ${
                        activeLink === item.label
                          ? "text-orange-600 bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 shadow-sm"
                          : "text-gray-900 hover:text-orange-600 hover:bg-gray-50"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}

                  <div className="grid grid-cols-2 gap-3 pt-4">
                    <button className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold py-4 px-4 rounded-full shadow-md transition-all duration-300">
                      Book Now
                    </button>
                    <button className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-4 px-4 rounded-full border border-gray-700 shadow-md transition-all duration-300">
                      Restart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
