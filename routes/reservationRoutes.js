const express = require("express");
const router = express.Router();

const reservationController = require("../controllers/reservationController");
const { reservationValidation } = require("../middleWares/validation/reservationValidation");
const validateRequest = require("../middleWares/validation/validationRequest");
const { authenticate, authorizeRoles } = require("../middleWares/auth");

// ===============================
// MEMBER ROUTES
// ===============================

// Create reservation
router.post(
  "/",
  authenticate,
  reservationValidation,
  validateRequest,
  reservationController.createReservation
);

// Get my reservations
router.get(
  "/my",
  authenticate,
  reservationController.getMyReservations
);

// ===============================
// ADMIN ROUTES
// ===============================

// Get all reservations
router.get(
  "/",
  authenticate,
  authorizeRoles("admin"),
  reservationController.getAllReservations
);

// Update reservation status
router.put(
  "/:id",
  authenticate,
  authorizeRoles("admin"),
  reservationController.updateReservationStatus
);

module.exports = router;