const express = require("express");

const {
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

const authenticate = require("../middleware/authMiddleware");
const librarianOnly = require("../middleware/librarianMiddleware");

const router = express.Router();

router.get(
  "/",
  authenticate,
  librarianOnly,
  getUsers
);

router.get(
  "/:id",
  authenticate,
  librarianOnly,
  getUserById
);

router.put(
  "/:id",
  authenticate,
  librarianOnly,
  updateUser
);

router.delete(
  "/:id",
  authenticate,
  librarianOnly,
  deleteUser
);

module.exports = router;