import mongoose from "mongoose";

const MemorySchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },

    imageUrl: {
      type: String,
      default: null,
    },

    text: {
      type: String,
      default: null,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Memory =
  mongoose.models.Memory || mongoose.model("Memory", MemorySchema);
