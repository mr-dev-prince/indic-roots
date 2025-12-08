import { NextResponse } from "next/server";
import { connectDb } from "@/app/db/connectDb";
import LeaderBoardRiddles from "@/app/model/LeaderBoardRiddles";

// GET TOP 10 LEADERBOARD
export const GET = async () => {
  try {
    await connectDb();

    const leaderboard = await LeaderBoardRiddles.find().sort({ score: -1 });
    console.log(leaderboard)
    return NextResponse.json({ leaderboard });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
};
