const express = require("express");
const router = express.Router();

const borrowController = require("../controllers/borrowController");
const { borrowValidation } = require("../middleWares/validation/borrowValidation");
const validateRequest = require("../middleWares/validation/validationRequest");
const { authenticate, authorizeRoles } = require("../middleWares/auth");

// ============== MEMBER ROUTES ==============

// Borrow book
router.post(
  "/",
  authenticate,
  borrowValidation,
  validateRequest,
  borrowController.borrowBook
);

// Return book
router.post(
  "/return/:id",
  authenticate,
  borrowController.returnBook
);

// Get my borrows
router.get(
  "/my",
  authenticate,
  borrowController.getMyBorrows
);

// ============== ADMIN ROUTES ==============
router.get(
  "/",
  authenticate,
  authorizeRoles("admin"),
  borrowController.getAllBorrows
);

module.exports = router;