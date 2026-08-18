const express = require("express");

const {
  createReservation,
  getMyReservations,
  cancelReservation,
} = require("../controllers/bookReservationController");

const authenticate =
  require("../middleware/authMiddleware");

const router =
  express.Router();

router.get(
  "/my",
  authenticate,
  getMyReservations
);

router.post(
  "/",
  authenticate,
  createReservation
);

router.put(
  "/:id/cancel",
  authenticate,
  cancelReservation
);

module.exports = router;