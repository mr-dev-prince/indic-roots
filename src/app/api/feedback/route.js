import { NextResponse } from "next/server";

import { connectDb } from "@/app/db/connectDb";
import Feedback from "@/app/model/Feedback";

export async function POST(req) {
  try {
    const { name, message, rating } = await req.json();

    if (!name || !message || !rating) {
      return NextResponse.json({ error: "All fields required" }, { status: 400 });
    }

    await connectDb();

    const fb = await Feedback.create({ name, message, rating });

    return NextResponse.json({ success: true, data: fb });
  } catch (err) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
