// App.js
import React from "react";
import NavBar from "./components/NavBar";
import Banner from "./components/Banner";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      {/* Navbar */}
      <NavBar />

      {/* Banner / Hero */}
      <Banner />

      {/* Main Content */}
      <main id="content" className="flex-grow py-20 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-8">Discover More</h2>

          {/* Your other content here */}
        </div>
      </main>

      {/* Footer (outside content) */}
      <Footer />
    </div>
  );
};

export default App;