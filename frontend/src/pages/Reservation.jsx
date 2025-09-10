import React from "react";

const Reservation = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold text-center my-6">My Reservations</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="border p-4 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-4">Make a New Reservation</h3>
          {/* Placeholder for new reservation form */}
          <p>Form to make new flight, hotel, or car reservation.</p>
          <button className="bg-blue-600 text-white p-2 rounded mt-4">Book Now</button>
        </div>
        <div className="border p-4 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-4">My Booking History</h3>
          {/* Placeholder for reservation history list */}
          <p>List of past and upcoming reservations.</p>
          <ul className="list-disc list-inside mt-2">
            <li>Flight to Amman (Upcoming) - <span className="text-blue-600 cursor-pointer">Edit</span> | <span className="text-red-600 cursor-pointer">Delete</span></li>
            <li>Hotel in Petra (Completed)</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Reservation;
