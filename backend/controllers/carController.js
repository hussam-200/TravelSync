const Car = require("../models/Car");

exports.getCars = async (req, res) => {
  try {
    const cars = await Car.find({});
    res.json(cars);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (car) {
      res.json(car);
    } else {
      res.status(404).json({ message: "Car not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createCar = async (req, res) => {
  const { make, model, year, pricePerDay, location, availableCars } = req.body;

  try {
    const car = new Car({
      make,
      model,
      year,
      pricePerDay,
      location,
      availableCars,
    });

    const createdCar = await car.save();
    res.status(201).json(createdCar);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateCar = async (req, res) => {
  const { make, model, year, pricePerDay, location, availableCars } = req.body;

  try {
    const car = await Car.findById(req.params.id);

    if (car) {
      car.make = make || car.make;
      car.model = model || car.model;
      car.year = year || car.year;
      car.pricePerDay = pricePerDay || car.pricePerDay;
      car.location = location || car.location;
      car.availableCars = availableCars || car.availableCars;

      const updatedCar = await car.save();
      res.json(updatedCar);
    } else {
      res.status(404).json({ message: "Car not found" });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteCar = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (car) {
      await car.deleteOne();
      res.json({ message: "Car removed" });
    } else {
      res.status(404).json({ message: "Car not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
