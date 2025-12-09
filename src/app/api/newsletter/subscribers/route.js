import { connectDb } from "@/app/db/connectDb";
import { NewsLetterSub } from "@/app/model/NewsLetterSubs";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    await connectDb();

    const query = userId ? { userId } : {};

    const subscribers = await NewsLetterSub.find(query)
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json(
      { success: true, data: subscribers },
      { status: 200 }
    );
  } catch (error) {
    console.error("NEWSLETTER_GET_ERROR:", error);

    return NextResponse.json(
      { error: "Failed to fetch newsletter subscribers" },
      { status: 500 }
    );
  }
}
