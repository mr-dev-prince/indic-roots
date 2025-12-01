import mongoose from "mongoose";

const LeaderboardRiddlesSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    score: { type: Number, required: true },
    game: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.LeaderboardRiddles ||
  mongoose.model("LeaderboardRiddles", LeaderboardRiddlesSchema);
