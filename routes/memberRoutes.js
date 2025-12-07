const express = require("express");
const router = express.Router();

const memberController = require("../controllers/memberController");
const { authenticate, authorizeRoles } = require("../middleWares/auth");

// =============================
// MEMBER ROUTES
// =============================

// Get my profile
router.get("/me", authenticate, memberController.getMyProfile);

// Update my profile
router.put("/me", authenticate, memberController.updateMyProfile);

// =============================
// ADMIN ROUTES
// =============================

// Get all members
router.get(
  "/",
  authenticate,
  authorizeRoles("admin"),
  memberController.getAllMembers
);

// Get specific member
router.get(
  "/:id",
  authenticate,
  authorizeRoles("admin"),
  memberController.getMember
);

// Delete member
router.delete(
  "/:id",
  authenticate,
  authorizeRoles("admin"),
  memberController.deleteMember
);

module.exports = router;