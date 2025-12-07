const express = require("express");
const router = express.Router();

const bookController = require("../controllers/bookController");
const {
  createBookValidation,
  updateBookValidation,
} = require("../middleWares/validation/bookValidation");

const validateRequest = require("../middleWares/validation/validationRequest");
const { authenticate, authorizeRoles } = require("../middleWares/auth");

// =============================
//  PUBLIC ROUTES
// =============================

// Get all books (search + filter + pagination)
router.get("/", bookController.getAllBooks);

// Get single book
router.get("/:id", bookController.getBook);


// =============================
//  ADMIN ROUTES
// =============================

// Add new book
router.post(
  "/",
  authenticate,
  authorizeRoles("admin"),
  createBookValidation,
  validateRequest,
  bookController.addBook
);

// Update book
router.put(
  "/:id",
  authenticate,
  authorizeRoles("admin"),
  updateBookValidation,
  validateRequest,
  bookController.updateBook
);

// Delete book
router.delete(
  "/:id",
  authenticate,
  authorizeRoles("admin"),
  bookController.deleteBook
);

module.exports = router;