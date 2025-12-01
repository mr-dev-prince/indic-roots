import { NextResponse } from "next/server";
import { connectDb } from "@/app/db/connectDb";
import LeaderboardInstrument from "@/app/model/LeaderboardInstrument";

// GET TOP 10 LEADERBOARD
export const GET = async () => {
  try {
    await connectDb();

    const leaderboard = await LeaderboardInstrument.find()
      .sort({ score: -1 })
      .limit(10);

    return NextResponse.json({ leaderboard });
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
};
