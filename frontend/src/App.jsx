import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import SearchResults from "./pages/SearchResults";
import Reservation from "./pages/Reservation";
import Profile from "./pages/Profile";
import About from "./pages/About";
import Login from "./pages/Login";
import TouristPlaces from "./pages/TouristPlaces";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/reservations" element={<Reservation />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/tourist-places" element={<TouristPlaces />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
