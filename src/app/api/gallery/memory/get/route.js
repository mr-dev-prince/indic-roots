import { connectDb } from "../../../../db/connectDb";
import { Memory } from "@/app/model/Memory";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { error: "userId query param is required" },
        { status: 400 }
      );
    }

    await connectDb();

    const memories = await Memory.find({ userId })
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json(
      { success: true, data: memories },
      { status: 200 }
    );
  } catch (error) {
    console.error("MEMORY_GET_ERROR:", error);

    return NextResponse.json(
      { error: "Failed to fetch memories" },
      { status: 500 }
    );
  }
}
