import mongoose, { Schema } from "mongoose";

const LeaderboardSchema = new Schema(
  {
    name: { type: String, required: true },
    score: { type: Number, required: true },
    state: { type: String, required: true },
  },
  { timestamps: true }
);

export const Leaderboard =
  mongoose.models.Leaderboard ||
  mongoose.model("Leaderboard", LeaderboardSchema);
