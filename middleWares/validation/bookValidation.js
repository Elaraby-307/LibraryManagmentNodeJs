const { body } = require("express-validator");
const validator = require("validator");

exports.createBookValidation = [
  body("title")
    .notEmpty().withMessage("Title is required"),

  body("author")
    .notEmpty().withMessage("Author is required"),

  body("isbn")
    .notEmpty().withMessage("ISBN is required")
    .custom((value) => validator.isISBN(value))
    .withMessage("Invalid ISBN"),

  body("category")
    .notEmpty().withMessage("Category is required"),

  body("totalCopies")
    .notEmpty().withMessage("Total copies is required")
    .isInt({ min: 1 }).withMessage("Total copies must be at least 1"),

  body("availableCopies")
    .optional()
    .isInt({ min: 0 }).withMessage("Available copies cannot be negative"),
];

exports.updateBookValidation = [
  body("isbn")
    .optional()
    .custom((value) => validator.isISBN(value))
    .withMessage("Invalid ISBN"),
];