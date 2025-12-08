import { NextResponse } from "next/server";
import { connectDb } from "@/app/db/connectDb";
import { Leaderboard } from "@/app/model/Leaderboard";

export const GET = async (request) => {
  try {
    await connectDb();

    const { searchParams } = new URL(request.url);
    const state = searchParams.get("state");

    console.log(state);

    if (!state) {
      return NextResponse.json({ error: "State is required" }, { status: 400 });
    }

    const leaderboard = await Leaderboard.find();

    console.log(leaderboard);

    return NextResponse.json({ leaderboard });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || "Server error" },
      { status: 500 }
    );
  }
};
