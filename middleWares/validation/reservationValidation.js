const { body } = require("express-validator");

exports.reservationValidation = [
  body("member")
    .notEmpty().withMessage("Member ID is required")
    .isMongoId().withMessage("Invalid member ID"),

  body("book")
    .notEmpty().withMessage("Book ID is required")
    .isMongoId().withMessage("Invalid book ID"),
];