import { NextResponse } from "next/server";
import { connectDb } from "@/app/db/connectDb";
import LeaderboardRiddles from "@/app/model/LeaderBoardRiddles";

export const POST = async (request) => {
  try {
    await connectDb();

    const { name, score, game } = await request.json();

    if (!name || score === undefined || !game) {
      return NextResponse.json(
        { error: "Name, score and game are required" },
        { status: 400 }
      );
    }

    // Insert
    await LeaderboardRiddles.create({ name, score, game });

    // Fetch top 10 for this state
    const leaderboard = await LeaderboardRiddles.find({ game })
      .sort({ score: -1 })
      .limit(10);

    return NextResponse.json({
      message: "Score added",
      leaderboard,
    });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
};
