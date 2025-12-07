const express = require("express");
const router = express.Router();
const reportController = require("../controllers/reportController");
const { authenticate, authorizeRoles } = require("../middleWares/auth");

// Admin only

router.get(
  "/most-borrowed",
  authenticate,
  authorizeRoles("admin"),
  reportController.getMostBorrowedBooks
);

router.get(
  "/top-members",
  authenticate,
  authorizeRoles("admin"),
  reportController.getTopMembers
);

router.get(
  "/late-returns",
  authenticate,
  authorizeRoles("admin"),
  reportController.getLateReturns
);

router.get(
  "/current-borrows",
  authenticate,
  authorizeRoles("admin"),
  reportController.getCurrentBorrowedBooks
);

module.exports = router;