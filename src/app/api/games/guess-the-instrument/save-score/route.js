import { NextResponse } from "next/server";
import { connectDb } from "@/app/db/connectDb";
import LeaderboardInstrument from "@/app/model/LeaderboardInstrument";

export const POST = async (request) => {
  try {
    await connectDb();

    const { name, score } = await request.json();

    if (!name || score === undefined) {
      return NextResponse.json(
        { error: "Name and score are required" },
        { status: 400 }
      );
    }

    await LeaderboardInstrument.create({ name, score });

    const leaderboard = await LeaderboardInstrument.find()
      .sort({ score: -1 })
      .limit(10);

    return NextResponse.json({
      message: "Score saved",
      leaderboard,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
};
