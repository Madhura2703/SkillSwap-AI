const User = require("../models/User");

// ================= GET PROFILE =================

const getProfile = async (req, res) => {

  try {

    const user = await User.findById(req.params.id).select("-password");

    if (!user) {

      return res.status(404).json({
        message: "User not found",
      });

    }

    res.status(200).json(user);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

// ================= SAVE LEARNING SKILL =================

const saveLearningSkill = async (req, res) => {

  try {

    const { skill } = req.body;
    console.log("Teaching Skill API Called");
console.log(req.params.id);
console.log(skill)

    const user = await User.findById(req.params.id);

    if (!user) {

      return res.status(404).json({
        message: "User not found",
      });

    }

    if (skill && !user.learningSkills.includes(skill)) {

  user.learningSkills.push(skill);

}

    await user.save();

    res.status(200).json({

      message: "Learning skill saved successfully",

      learningSkills: user.learningSkills,

    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

// ================= SAVE TEACHING SKILL =================

const saveTeachingSkill = async (req, res) => {

  try {

    const { skill } = req.body;

    const user = await User.findById(req.params.id);

    if (!user) {

      return res.status(404).json({
        message: "User not found",
      });

    }

    if (skill && !user.teachingSkills.includes(skill)) {

  user.teachingSkills.push(skill);

}

    await user.save();

    res.status(200).json({

      message: "Teaching skill saved successfully",

      teachingSkills: user.teachingSkills,

    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

module.exports = {

  getProfile,

  saveLearningSkill,

  saveTeachingSkill,

};