  const TouristPlace = require("../models/TouristPlace");

  exports.getTouristPlaces = async (req, res) => {
    try {
      const touristPlaces = await TouristPlace.find({});
      res.json(touristPlaces);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };

  exports.getTouristPlaceById = async (req, res) => {
    try {
      const touristPlace = await TouristPlace.findById(req.params.id);
      if (touristPlace) {
        res.json(touristPlace);
      } else {
        res.status(404).json({ message: "Tourist place not found" });
      }
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };

  exports.createTouristPlace = async (req, res) => {
    const { name, location, description, image, visitingInfo, mapLocation } = req.body;

    try {
      const touristPlace = new TouristPlace({
        name,
        location,
        description,
        image,
        visitingInfo,
        mapLocation,
      });

      const createdTouristPlace = await touristPlace.save();
      res.status(201).json(createdTouristPlace);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };

  exports.updateTouristPlace = async (req, res) => {
    const { name, location, description, image, visitingInfo, mapLocation } = req.body;

    try {
      const touristPlace = await TouristPlace.findById(req.params.id);

      if (touristPlace) {
        touristPlace.name = name || touristPlace.name;
        touristPlace.location = location || touristPlace.location;
        touristPlace.description = description || touristPlace.description;
        touristPlace.image = image || touristPlace.image;
        touristPlace.visitingInfo = visitingInfo || touristPlace.visitingInfo;
        touristPlace.mapLocation = mapLocation || touristPlace.mapLocation;

        const updatedTouristPlace = await touristPlace.save();
        res.json(updatedTouristPlace);
      } else {
        res.status(404).json({ message: "Tourist place not found" });
      }
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };

  exports.deleteTouristPlace = async (req, res) => {
    try {
      const touristPlace = await TouristPlace.findById(req.params.id);

      if (touristPlace) {
        await touristPlace.deleteOne();
        res.json({ message: "Tourist place removed" });
      } else {
        res.status(404).json({ message: "Tourist place not found" });
      }
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };

