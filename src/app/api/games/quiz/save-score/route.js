import { NextResponse } from "next/server";
import { connectDb } from "@/app/db/connectDb";
import { Leaderboard } from "@/app/model/Leaderboard";


export const POST = async (request) => {
  try {
    await connectDb();

    const { name, score, state } = await request.json();

    if (!name || score === undefined || !state) {
      return NextResponse.json(
        { error: "Name, score and state are required" },
        { status: 400 }
      );
    }

    // Insert
    await Leaderboard.create({ name, score, state });

    // Fetch top 10 for this state
    const leaderboard = await Leaderboard.find({ state })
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
