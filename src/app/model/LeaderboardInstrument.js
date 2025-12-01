import mongoose from "mongoose";

const leaderboardInstrumentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    score: { type: Number, required: true }
  },
  { timestamps: true }
);

export default mongoose.models.LeaderboardInstrument ||
  mongoose.model("LeaderboardInstrument", leaderboardInstrumentSchema);
