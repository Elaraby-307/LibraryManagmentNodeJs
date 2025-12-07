const { body } = require("express-validator");

exports.borrowValidation = [
  body("member")
    .notEmpty().withMessage("Member ID is required")
    .isMongoId().withMessage("Invalid member ID"),

  body("book")
    .notEmpty().withMessage("Book ID is required")
    .isMongoId().withMessage("Invalid book ID"),

  body("dueDate")
    .notEmpty().withMessage("Due date is required")
    .isISO8601().withMessage("Invalid date format"),
];