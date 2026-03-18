// App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import PublicLayout from "./layout/PublicLayout";
import Home from "./components/Home";
import Banner from "./components/Banner";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Rooms from "./pages/Rooms";
import Deluxe from "./pages/rooms/Deluxe";
import Executive from "./pages/rooms/Executive";
import Presidential from "./pages/rooms/Presidential";
import Family from "./pages/rooms/Family";
import Honeymoon from "./pages/rooms/Honeymoon";
import Standard from "./pages/rooms/Standard";
import Amenities from "./pages/Amenities";
import Dining from "./pages/Dining";
import Contact from "./pages/ContactUs";
import BookNow from "./pages/BookNow";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";

// Layout for Home page (with Banner between NavBar and Footer)
const HomeLayout = () => {
  return (
    <>
      <Banner />
      <Home />
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Home route with NavBar and Footer */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomeLayout />} />
            <Route path="/home" element={<HomeLayout />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/about" element={<About />} />
            <Route path="/amenities" element={<Amenities />} />
            <Route path="/dining" element={<Dining />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/book-now" element={<BookNow />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/rooms/deluxe" element={<Deluxe />} />
            <Route path="/rooms/executive" element={<Executive />} />
            <Route path="/rooms/presidential" element={<Presidential />} />
            <Route path="/rooms/family" element={<Family />} />
            <Route path="/rooms/honeymoon" element={<Honeymoon />} />
            <Route path="/rooms/standard" element={<Standard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
