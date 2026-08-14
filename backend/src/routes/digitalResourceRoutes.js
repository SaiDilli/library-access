const express = require("express");

const {
  getResources,
  getResourceById,
  createResource,
  updateResource,
  deleteResource,
} = require("../controllers/digitalResourceController");

const authenticate = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", authenticate, getResources);
router.get("/:id", authenticate, getResourceById);
router.post("/", authenticate, createResource);
router.put("/:id", authenticate, updateResource);
router.delete("/:id", authenticate, deleteResource);

module.exports = router;