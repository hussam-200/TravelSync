import React from "react";

const About = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold text-center my-6">About TravelSync</h2>
      <div className="bg-gray-100 p-6 rounded-lg shadow-md">
        <p className="mb-4">
          TravelSync is your ultimate travel reservation platform for exploring the beautiful country of Jordan.
          We aim to provide a seamless and enjoyable experience for booking flights, hotels, and rental cars,
          as well as discovering amazing tourist destinations.
        </p>
        <p className="mb-4">
          Our mission is to make travel planning easy and accessible for everyone, offering a modern and responsive user interface
          inspired by leading travel platforms, but with our unique touch.
        </p>
        <p className="font-semibold">Contact Us:</p>
        <p>Email: info@travelsync.com</p>
        <p>Phone: +123 456 7890</p>
      </div>
    </div>
  );
};

export default About;
