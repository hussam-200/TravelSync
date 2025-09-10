const express = require("express");
const { getFlights, getFlightById, createFlight, updateFlight, deleteFlight } = require("../controllers/flightController");

const router = express.Router();

router.route("/").get(getFlights).post(createFlight);
router.route("/:id").get(getFlightById).put(updateFlight).delete(deleteFlight);

module.exports = router;
