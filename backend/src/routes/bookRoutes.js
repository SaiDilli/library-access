const express = require("express");

const {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  getBookAvailability,
  getBooksByCategory,
} = require("../controllers/bookController");

const authenticate = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", authenticate, getBooks);
router.get(
  "/:id/availability",
  authenticate,
  getBookAvailability
);
router.get(
  "/category/:category",
  authenticate,
  getBooksByCategory
);
router.get("/:id", authenticate, getBookById);
router.post("/", authenticate, createBook);
router.put("/:id", authenticate, updateBook);
router.delete("/:id", authenticate, deleteBook);


module.exports = router;