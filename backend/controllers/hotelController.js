  const Hotel = require("../models/Hotel");

  exports.getHotels = async (req, res) => {
    try {
      const hotels = await Hotel.find({});
      res.json(hotels);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };

  exports.getHotelById = async (req, res) => {
    try {
      const hotel = await Hotel.findById(req.params.id);
      if (hotel) {
        res.json(hotel);
      } else {
        res.status(404).json({ message: "Hotel not found" });
      }
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };

  exports.createHotel = async (req, res) => {
    const { name, location, pricePerNight, rating, amenities, availableRooms } = req.body;

    try {
      const hotel = new Hotel({
        name,
        location,
        pricePerNight,
        rating,
        amenities,
        availableRooms,
      });

      const createdHotel = await hotel.save();
      res.status(201).json(createdHotel);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };

  exports.updateHotel = async (req, res) => {
    const { name, location, pricePerNight, rating, amenities, availableRooms } = req.body;

    try {
      const hotel = await Hotel.findById(req.params.id);

      if (hotel) {
        hotel.name = name || hotel.name;
        hotel.location = location || hotel.location;
        hotel.pricePerNight = pricePerNight || hotel.pricePerNight;
        hotel.rating = rating || hotel.rating;
        hotel.amenities = amenities || hotel.amenities;
        hotel.availableRooms = availableRooms || hotel.availableRooms;

        const updatedHotel = await hotel.save();
        res.json(updatedHotel);
      } else {
        res.status(404).json({ message: "Hotel not found" });
      }
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };

  exports.deleteHotel = async (req, res) => {
    try {
      const hotel = await Hotel.findById(req.params.id);

      if (hotel) {
        await hotel.deleteOne();
        res.json({ message: "Hotel removed" });
      } else {
        res.status(404).json({ message: "Hotel not found" });
      }
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };

