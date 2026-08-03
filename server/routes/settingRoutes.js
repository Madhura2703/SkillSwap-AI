const express = require("express");

const router = express.Router();

const {
  getSettings,
  updateSettings
} = require("../controllers/settingController");

// GET Settings
router.get("/:id", getSettings);

// UPDATE Settings
router.put("/", updateSettings);

module.exports = router;