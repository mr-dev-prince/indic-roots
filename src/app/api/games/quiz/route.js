import { NextResponse } from "next/server";

// In-memory leaderboard object: key = state, value = array of scores
let leaderboardByState = {};

export async function POST(request) {
  try {
    const { name, score, state } = await request.json();

    if (!name || score === undefined || !state) {
      return NextResponse.json(
        { error: "Name, score and state are required" },
        { status: 400 }
      );
    }

    // Initialize array if it doesn't exist
    if (!leaderboardByState[state]) leaderboardByState[state] = [];

    leaderboardByState[state].push({ name, score });
    // Sort descending by score
    leaderboardByState[state].sort((a, b) => b.score - a.score);

    return NextResponse.json({
      message: "Score added",
      leaderboard: leaderboardByState[state],
    });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const state = searchParams.get("state");

  if (!state) {
    return NextResponse.json({ error: "State is required" }, { status: 400 });
  }

  const leaderboard = leaderboardByState[state] || [];
  return NextResponse.json({ leaderboard });
}
