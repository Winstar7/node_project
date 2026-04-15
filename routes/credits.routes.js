const express = require("express");
const router = express.Router();
const users = require("../data/users");


// GET USER CREDITS

router.get("/credits/:user_id", (req, res) => {
  const user = users[req.params.user_id];

  if (!user) {
    return res.status(404).json({
      error: "Invalid user_id"
    });
  }

  res.json(user);
});


// USE CREDITS

router.post("/use-credits", (req, res) => {
  const { user_id, credits_used } = req.body;

  // Missing fields check
  if (!user_id || credits_used === undefined) {
    return res.status(400).json({
      error: "Missing fields"
    });
  }

  // Negative check
  if (credits_used < 0) {
    return res.status(400).json({
      error: "Negative credits not allowed"
    });
  }

  const user = users[user_id];

  if (!user) {
    return res.status(404).json({
      error: "Invalid user_id"
    });
  }

  // Insufficient credits check
  if (user.credits < credits_used) {
    return res.status(400).json({
      error: "Insufficient credits"
    });
  }

  // FIX: deduct credits properly
  user.credits -= credits_used;

  res.json({
    message: "Credits deducted successfully",
    user
  });
});

module.exports = router;