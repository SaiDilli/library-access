const express = require("express");

const {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/categoryController");

const authenticate = require("../middleware/authMiddleware");
const librarianOnly = require("../middleware/librarianMiddleware");

const router = express.Router();

router.get(
  "/",
  authenticate,
  getCategories
);

router.get(
  "/:id",
  authenticate,
  getCategoryById
);

router.post(
  "/",
  authenticate,
  librarianOnly,
  createCategory
);

router.put(
  "/:id",
  authenticate,
  librarianOnly,
  updateCategory
);

router.delete(
  "/:id",
  authenticate,
  librarianOnly,
  deleteCategory
);

module.exports = router;