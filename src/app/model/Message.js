import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    sessionId: String,
    role: String,
    content: String,
  },
  { timestamps: true }
);

export const Message =
  mongoose.models.Message || mongoose.model("Message", messageSchema);
