import React, { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const NavBar = () => {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "About", path: "/about" },
    { label: "Rooms & Suites", path: "/rooms" },
    { label: "Amenities", path: "/amenities" },
    { label: "Dining", path: "/dining" },
    { label: "Contact Us", path: "/contact" },
  ];

  const navLinkClass = ({ isActive }) =>
    `relative px-5 py-2 text-sm font-medium tracking-wide transition-all duration-300 ${
      isActive ? "text-orange-500" : "text-slate-700 hover:text-orange-500"
    }`;

  const mobileNavClass = ({ isActive }) =>
    `block w-full text-left px-4 py-3 text-base font-medium transition-all duration-300 rounded-xl ${
      isActive
        ? "text-orange-500 bg-orange-50"
        : "text-slate-700 hover:text-orange-500 hover:bg-slate-50"
    }`;

  const handleLogout = () => {
    logout();
    window.location.href = "/";
  };

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 px-4 py-3 ${
        isScrolled ? "pt-4" : ""
      }`}
    >
      <div
        className={`max-w-7xl mx-auto transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg rounded-2xl"
            : "bg-white shadow-md rounded-2xl"
        }`}
      >
        <div className="flex items-center justify-between h-14 md:h-16 px-4 md:px-6">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <h1 className="text-xl md:text-2xl font-serif font-bold text-slate-800 tracking-tight">
              Hotel <span className="text-orange-500">Barahi</span>
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <NavLink key={item.label} to={item.path} className={navLinkClass}>
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2">
            {user ? (
              <>
                <Link to="/profile">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 hover:border-orange-300 hover:bg-orange-50 transition-all duration-300">
                    <img
                      src={
                        user.avatar ||
                        `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`
                      }
                      alt={user.name}
                      className="w-7 h-7 rounded-full"
                    />
                    <span className="text-sm font-medium text-slate-700">
                      {user.name.split(" ")[0]}
                    </span>
                  </div>
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-sm font-medium text-red-500 border border-red-200 rounded-lg hover:bg-red-50 hover:border-red-300 transition-all duration-300"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <button className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 rounded-lg hover:text-orange-500 hover:border-orange-300 hover:bg-orange-50 transition-all duration-300">
                    Login
                  </button>
                </Link>
                <Link to="/register">
                  <button className="px-4 py-2 text-sm font-medium text-white bg-slate-800 rounded-lg hover:bg-slate-700 transition-all duration-300">
                    Register
                  </button>
                </Link>
              </>
            )}

            <Link to="/book-now">
              <button className="ml-1 px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-orange-500 to-amber-500 rounded-lg shadow-md hover:shadow-lg hover:from-orange-600 hover:to-amber-600 transition-all duration-300 transform hover:-translate-y-0.5">
                Book Now
              </button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              className="w-5 h-5"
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

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="py-3 px-4 space-y-2 border-t border-slate-100">
            {navItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.path}
                className={mobileNavClass}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}

            {/* Mobile User Section */}
            {user ? (
              <>
                <Link
                  to="/profile"
                  className="block"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="flex items-center gap-3 p-3 mt-2 bg-orange-50 rounded-xl">
                    <img
                      src={
                        user.avatar ||
                        `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`
                      }
                      alt={user.name}
                      className="w-9 h-9 rounded-full"
                    />
                    <div>
                      <div className="font-semibold text-slate-800">
                        {user.name}
                      </div>
                      <div className="text-xs text-slate-500">View Profile</div>
                    </div>
                  </div>
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="w-full mt-2 px-4 py-3 text-sm font-medium text-red-500 border border-red-200 rounded-xl hover:bg-red-50 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="pt-3 space-y-2">
                <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                  <button className="w-full px-4 py-3 text-sm font-medium text-slate-700 border border-slate-300 rounded-xl hover:text-orange-500 hover:border-orange-300 hover:bg-orange-50 transition">
                    Login
                  </button>
                </Link>
                <Link to="/register" onClick={() => setIsMenuOpen(false)}>
                  <button className="w-full px-4 py-3 text-sm font-medium text-white bg-slate-800 rounded-xl hover:bg-slate-700 transition">
                    Register
                  </button>
                </Link>
              </div>
            )}

            {/* Mobile Book Now */}
            <Link to="/book-now" onClick={() => setIsMenuOpen(false)}>
              <button className="w-full mt-3 px-4 py-3 text-sm font-semibold text-white bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl shadow-md hover:shadow-lg transition">
                Book Now
              </button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
