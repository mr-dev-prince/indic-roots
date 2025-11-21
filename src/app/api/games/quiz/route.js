import { NextResponse } from "next/server";

// For demonstration, we'll just store scores in memory.
// In production, use a database like MongoDB, PostgreSQL, Firebase, etc.
let leaderboard = [];

export async function POST(request) {
  try {
    const { name, score } = await request.json();

    if (!name || score === undefined) {
      return NextResponse.json({ error: "Name and score are required" }, { status: 400 });
    }

    // Add the new score
    leaderboard.push({ name, score });

    // Sort descending by score
    leaderboard.sort((a, b) => b.score - a.score);

    return NextResponse.json({ message: "Score added", leaderboard });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ leaderboard });
}
