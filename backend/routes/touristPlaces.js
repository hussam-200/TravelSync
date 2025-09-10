const express = require("express");
const { getTouristPlaces, getTouristPlaceById, createTouristPlace, updateTouristPlace, deleteTouristPlace } = require("../controllers/touristPlaceController");

const router = express.Router();

router.route("/").get(getTouristPlaces).post(createTouristPlace);
router.route("/:id").get(getTouristPlaceById).put(updateTouristPlace).delete(deleteTouristPlace);

module.exports = router;
