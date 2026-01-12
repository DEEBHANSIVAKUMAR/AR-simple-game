const Score = require("../models/score");

// Save score
exports.saveScore = async (req, res) => {
  try {
    const { username, score } = req.body;

    if (!username || score === undefined) {
      return res.status(400).json({ message: "Invalid data" });
    }

    const newScore = await Score.create({ username, score });
    res.status(201).json(newScore);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get leaderboard
exports.getLeaderboard = async (req, res) => {
  try {
    const scores = await Score.find()
      .sort({ score: -1 })
      .limit(10);

    res.json(scores);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
