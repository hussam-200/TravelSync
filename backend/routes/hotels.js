const express = require("express");
const { getHotels, getHotelById, createHotel, updateHotel, deleteHotel } = require("../controllers/hotelController");

const router = express.Router();

router.route("/").get(getHotels).post(createHotel);
router.route("/:id").get(getHotelById).put(updateHotel).delete(deleteHotel);

module.exports = router;

