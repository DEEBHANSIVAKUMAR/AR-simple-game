const mongoose = require("mongoose");
const Score = require("../backend/models/score");

mongoose.connect("mongodb://localhost:27017/birdgame")
  .then(async () => {
    console.log("✅ MongoDB Connected");

    await Score.deleteMany();

    await Score.insertMany([
      { username: "PlayerOne", score: 15 },
      { username: "NightHunter", score: 22 },
      { username: "ForestSniper", score: 30 }
    ]);

    console.log("🌱 Database Seeded");
    process.exit();
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
