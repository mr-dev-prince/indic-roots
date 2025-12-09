import { NextResponse } from "next/server";
import { connectDb } from "@/app/db/connectDb";
import Feedback from "@/app/model/Feedback";

export async function GET() {
  try {
    await connectDb();
    const data = await Feedback.find().sort({ createdAt: -1 }).limit(10);
    return NextResponse.json(data);
  } catch {
    return NextResponse.json([], { status: 500 });
  }
}
