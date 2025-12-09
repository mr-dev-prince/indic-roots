import { connectDb } from "@/app/db/connectDb";
import { NewsLetterSub } from "@/app/model/NewsLetterSubs";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    const { email, userId, username } = body;

    if (!email || !userId || !username) {
      return NextResponse.json(
        { error: "email and userId are required" },
        { status: 400 }
      );
    }

    await connectDb();

    const existingSub = await NewsLetterSub.findOne({
      $or: [{ email }, { userId }],
    });

    if (existingSub) {
      return NextResponse.json(
        { error: "Already subscribed to newsletter" },
        { status: 409 }
      );
    }

    const subscription = await NewsLetterSub.create({
      email,
      userId,
      username,
    });

    return NextResponse.json(
      { success: true, data: subscription },
      { status: 201 }
    );
  } catch (error) {
    console.error("NEWSLETTER_SUBSCRIBE_ERROR:", error);

    return NextResponse.json(
      { error: "Failed to subscribe to newsletter" },
      { status: 500 }
    );
  }
}
