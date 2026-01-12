const express = require("express");
const router = express.Router();
const {
  saveScore,
  getLeaderboard
} = require("../controllers/scorecontroller");

router.post("/score", saveScore);
router.get("/leaderboard", getLeaderboard);

module.exports = router;
