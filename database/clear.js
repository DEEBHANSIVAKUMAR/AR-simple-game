const mongoose = require("mongoose");
const Score = require("../backend/models/score");

mongoose.connect("mongodb://localhost:27017/birdgame")
  .then(async () => {
    console.log("⚠ Clearing database...");
    await Score.deleteMany();
    console.log("✅ Database cleared");
    process.exit();
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
