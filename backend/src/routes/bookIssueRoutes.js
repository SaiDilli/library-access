const express = require("express");

const {
  issueBook,
  returnBook,
  getMyIssues,
  getMyActiveIssues,
  getOverdueIssues,
  getAllIssues,
} = require("../controllers/bookIssueController");

const authenticate = require("../middleware/authMiddleware");
const librarianOnly = require("../middleware/librarianMiddleware");

const router = express.Router();

router.get("/my/active", authenticate, getMyActiveIssues);
router.get("/my", authenticate, getMyIssues);
router.get(
  "/overdue",
  authenticate,
  librarianOnly,
  getOverdueIssues
);
router.get(
  "/",
  authenticate,
  librarianOnly,
  getAllIssues
);
router.post("/", authenticate, issueBook);
router.put("/:id/return", authenticate, returnBook);

module.exports = router;