import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

// POST: save a score
export async function POST(request) {
  try {
    const { name, score, state } = await request.json();

    if (!name || score === undefined || !state) {
      return NextResponse.json(
        { error: "Name, score and state are required" },
        { status: 400 }
      );
    }

    const client = await clientPromise;

    const db = client.db("indic_roots"); // database name

    const collection = db.collection("leaderboard");


    await collection.insertOne({ name, score, state, createdAt: new Date() });



    // Return updated leaderboard for the state
    const leaderboard = await collection
      .find({ state })
      .sort({ score: -1 })
      .limit(10)
      .toArray();



    return NextResponse.json({ message: "Score added", leaderboard });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// GET: fetch leaderboard for a state
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const state = searchParams.get("state");

  if (!state) {
    return NextResponse.json({ error: "State is required" }, { status: 400 });
  }

  try {
    const client = await clientPromise;
    const db = client.db("indic_roots");
    const collection = db.collection("leaderboard");

    const leaderboard = await collection
      .find({ state })
      .sort({ score: -1 })
      .limit(10)
      .toArray();

    return NextResponse.json({ leaderboard });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
