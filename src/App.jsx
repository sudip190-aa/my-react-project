// App.js
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Banner from "./components/Banner";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Rooms from "./pages/Rooms";
import Deluxe from "./pages/rooms/Deluxe";
import Executive from "./pages/rooms/Executive";
import Presidential from "./pages/rooms/Presidential";
import Family from "./pages/rooms/Family";
import Honeymoon from "./pages/rooms/Honeymoon";
import Standard from "./pages/rooms/Standard";

// Layout for Home page
const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <NavBar />
      <Banner />
      <Home />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />} />
        <Route path="/home" element={<MainLayout />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/about" element={<About />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/rooms/deluxe" element={<Deluxe />} />
        <Route path="/rooms/executive" element={<Executive />} />
        <Route path="/rooms/presidential" element={<Presidential />} />
        <Route path="/rooms/family" element={<Family />} />
        <Route path="/rooms/honeymoon" element={<Honeymoon />} />
        <Route path="/rooms/standard" element={<Standard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
