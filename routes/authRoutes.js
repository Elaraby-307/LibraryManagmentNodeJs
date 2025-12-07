const express = require("express");
const router = express.Router();

const { registerValidation, loginValidation } = require("../middleWares/validation/memberValidation");
const validateRequest = require("../middleWares/validation/validationRequest");
const authController = require("../controllers/authController");

// Register
router.post("/register", registerValidation, validateRequest, authController.register);

// Login
router.post("/login", loginValidation, validateRequest, authController.login);

module.exports = router;