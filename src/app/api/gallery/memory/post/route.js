import { NextResponse } from "next/server";
import { connectDb } from "@/app/db/connectDb";
import { Memory } from "@/app/model/Memory";

export async function POST(req) {
  try {
    const body = await req.json();
    const { userId, imageUrl = null, text = null } = body;

    if (!userId) {
      return NextResponse.json(
        { error: "userId is required" },
        { status: 400 }
      );
    }

    if (!imageUrl && !text) {
      return NextResponse.json(
        { error: "Either imageUrl or text must be provided" },
        { status: 400 }
      );
    }

    await connectDb();

    const memory = await Memory.create({
      userId,
      imageUrl,
      text,
    });

    return NextResponse.json({ success: true, data: memory }, { status: 201 });
  } catch (error) {
    console.error("MEMORY_POST_ERROR:", error);

    return NextResponse.json(
      { error: "Failed to create memory" },
      { status: 500 }
    );
  }
}
