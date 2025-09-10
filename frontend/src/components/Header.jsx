import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-blue-600 p-4 text-white flex justify-between items-center">
      <h1 className="text-2xl font-bold"><Link to="/">TravelSync</Link></h1>
      <nav>
        <ul className="flex space-x-4">
          <li><Link to="/flights" className="hover:underline">Flights</Link></li>
          <li><Link to="/hotels" className="hover:underline">Hotels</Link></li>
          <li><Link to="/cars" className="hover:underline">Cars</Link></li>
          <li><Link to="/tourist-places" className="hover:underline">Tourist Places</Link></li>
          <li><Link to="/about" className="hover:underline">About</Link></li>
          <li><Link to="/profile" className="hover:underline">Profile</Link></li>
          <li><Link to="/login" className="hover:underline">Login</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
