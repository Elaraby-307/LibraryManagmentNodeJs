const { body } = require("express-validator");
const validator = require("validator");

exports.registerValidation = [
  body("name")
    .notEmpty().withMessage("Name is required")
    .isLength({ min: 3 }).withMessage("Name must be at least 3 characters"),

  body("email")
    .notEmpty().withMessage("Email is required")
    .custom((value) => validator.isEmail(value))
    .withMessage("Invalid email format"),

  body("password")
    .notEmpty().withMessage("Password is required")
    .isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),

  body("phone")
    .optional()
    .custom((value) => validator.isMobilePhone(value, "ar-EG"))
    .withMessage("Invalid Egyptian phone number"),
];

exports.loginValidation = [
  body("email")
    .notEmpty().withMessage("Email is required")
    .custom((value) => validator.isEmail(value))
    .withMessage("Invalid email"),

  body("password")
    .notEmpty().withMessage("Password is required"),
];