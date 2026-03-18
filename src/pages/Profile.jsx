// src/pages/Profile.jsx
import React from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user, logout, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    logout();
    window.location.href = "/";
  };

  return (
    <div className="bg-slate-50">
      {/* Profile Section */}
      <section className="px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          {/* Welcome Header */}
          <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl p-8 mb-8 text-white">
            <div className="flex items-center gap-6">
              <img
                src={
                  user.avatar ||
                  `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`
                }
                alt={user.name}
                className="w-20 h-20 rounded-full border-4 border-white shadow-lg"
              />
              <div>
                <h1 className="text-2xl md:text-3xl font-bold">
                  Welcome back, {user.name.split(" ")[0]}!
                </h1>
                <p className="opacity-90">Member since 2024</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Profile Information */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-xl font-semibold text-slate-800 mb-6">
                Profile Information
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-1">
                    Full Name
                  </label>
                  <p className="text-slate-800 text-lg">{user.name}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-1">
                    Email Address
                  </label>
                  <p className="text-slate-800 text-lg">{user.email}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-1">
                    Member Type
                  </label>
                  <span className="inline-block bg-orange-100 text-orange-700 px-4 py-1 rounded-full text-sm font-medium">
                    Gold Member
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100">
                <button className="text-orange-500 font-medium hover:text-orange-600 transition-colors">
                  Edit Profile
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-xl font-semibold text-slate-800 mb-6">
                Quick Actions
              </h2>

              <div className="space-y-4">
                <Link
                  to="/book-now"
                  className="block p-4 bg-slate-50 rounded-xl hover:bg-orange-50 transition-colors"
                >
                  <h3 className="font-semibold text-slate-800">Book a Room</h3>
                  <p className="text-sm text-slate-600">
                    Reserve your stay at Hotel Barahi
                  </p>
                </Link>

                <Link
                  to="/rooms"
                  className="block p-4 bg-slate-50 rounded-xl hover:bg-orange-50 transition-colors"
                >
                  <h3 className="font-semibold text-slate-800">View Rooms</h3>
                  <p className="text-sm text-slate-600">
                    Explore our luxury rooms and suites
                  </p>
                </Link>

                <Link
                  to="/bookings"
                  className="block p-4 bg-slate-50 rounded-xl hover:bg-orange-50 transition-colors"
                >
                  <h3 className="font-semibold text-slate-800">My Bookings</h3>
                  <p className="text-sm text-slate-600">
                    View your reservation history
                  </p>
                </Link>

                <Link
                  to="/settings"
                  className="block p-4 bg-slate-50 rounded-xl hover:bg-orange-50 transition-colors"
                >
                  <h3 className="font-semibold text-slate-800">
                    Account Settings
                  </h3>
                  <p className="text-sm text-slate-600">
                    Manage your preferences
                  </p>
                </Link>
              </div>
            </div>
          </div>

          {/* Rewards Section */}
          <div className="mt-8 bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-xl font-semibold text-slate-800 mb-6">
              Your Rewards
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-orange-50 rounded-xl">
                <div className="text-3xl font-bold text-orange-600">5</div>
                <div className="text-sm text-slate-600">Stays</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-xl">
                <div className="text-3xl font-bold text-green-600">1250</div>
                <div className="text-sm text-slate-600">Points</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <div className="text-3xl font-bold text-blue-600">2</div>
                <div className="text-sm text-slate-600">Free Nights</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-xl">
                <div className="text-3xl font-bold text-purple-600">Gold</div>
                <div className="text-sm text-slate-600">Tier</div>
              </div>
            </div>
          </div>

          {/* Logout Button */}
          <div className="mt-8 text-center">
            <button
              onClick={handleLogout}
              className="px-8 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Logout
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Profile;
