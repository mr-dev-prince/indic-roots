import mongoose from "mongoose";

const newLetterSubsSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    userId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    username: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const NewsLetterSub =
  mongoose.models.NewsLetterSub ||
  mongoose.model("NewsLetterSub", newLetterSubsSchema);
