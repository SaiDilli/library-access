const express = require("express");

const {
  getDashboardStats,
  getRecentIssues,
  getPopularBooks,
  getOverdueBooks,
} = require("../controllers/dashboardController");

const authenticate = require("../middleware/authMiddleware");
const librarianOnly = require("../middleware/librarianMiddleware");

const router = express.Router();

router.get(
  "/stats",
 //authenticate,
  //librarianOnly,
  getDashboardStats
);
router.get(
  "/recent-issues",
  authenticate,
  librarianOnly,
  getRecentIssues
);
router.get(
  "/popular-books",
  authenticate,
  librarianOnly,
  getPopularBooks
);
router.get(
  "/overdue-books",
  authenticate,
  librarianOnly,
  getOverdueBooks
);

module.exports = router;