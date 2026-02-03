import React from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Youtube,
} from "lucide-react";

const Footer = () => {
  const socialIcons = [
    {
      icon: <Instagram size={18} />,
      label: "Instagram",
      link: "https://instagram.com",
    },
    {
      icon: <Facebook size={18} />,
      label: "Facebook",
      link: "https://facebook.com",
    },
    {
      icon: <Youtube size={18} />,
      label: "YouTube",
      link: "https://youtube.com",
    },
  ];

  // Footer navigation links
  const navLinks = [
    { label: "Home", path: "/Home" },
    { label: "About", path: "/about" },
    { label: "Rooms & Suites", path: "/Rooms" },
    { label: "Amenities", path: "/amenities" },
    { label: "Dining", path: "/dining" },
    { label: "Contact Us", path: "/contact" },
    { label: "Gallery", path: "/gallery" },
    { label: "Terms & Conditions", path: "/terms" },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Left Column - Hotel Info */}
          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold mb-2">Hotel Barahi</h2>

              <div className="flex items-start gap-2 mb-2">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <p className="text-gray-300">
                  Nagarkot, Mandan-Deuipur, Kavrepalanchok, Nepal
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Phone size={16} />
                <a
                  href="tel:+977-11-234567"
                  className="text-gray-300 hover:text-white transition"
                >
                  +977-11-234567
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Mail size={16} />
                <a
                  href="mailto:info@hotelbarahi.com"
                  className="text-gray-300 hover:text-white transition"
                >
                  info@hotelbarahi.com
                </a>
              </div>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center gap-4 pt-4">
              {socialIcons.map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition"
                  aria-label={item.label}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Middle Column - Navigation Links */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {navLinks.map((link, index) => (
                <Link
                  key={index}
                  to={link.path}
                  className="text-gray-300 hover:text-white transition-colors block py-1"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Contact Info Section */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h3 className="font-semibold mb-2">Kathmandu City Office</h3>
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <MapPin size={16} />
                <p className="text-gray-300">
                  Diyali Marg, Lazimpat, Kathmandu, Nepal
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center md:items-end gap-2">
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <a
                  href="mailto:reservation@hotelbarahi.com"
                  className="text-gray-300 hover:text-white transition"
                >
                  reservation@hotelbarahi.com
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Phone size={16} />
                <a
                  href="tel:+977-11-765432"
                  className="text-gray-300 hover:text-white transition"
                >
                  +977-11-765432 / 765433
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-gray-950 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-gray-400 text-sm">
            © {new Date().getFullYear()} Hotel Barahi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
