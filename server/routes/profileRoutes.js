const express = require("express");

const router = express.Router();

const {

  getProfile,

  saveLearningSkill,

  saveTeachingSkill,

} = require("../controllers/profileController");

// ================= PROFILE =================

router.get("/:id", getProfile);

// ================= LEARNING SKILL =================

router.put("/:id/learning-skill", saveLearningSkill);

// ================= TEACHING SKILL =================

router.put("/:id/teaching-skill", saveTeachingSkill);

module.exports = router;