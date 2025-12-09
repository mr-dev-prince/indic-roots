import { NextResponse } from "next/server";


// Simple in-memory store
const rateLimitStore = new Map();

// Settings
const WINDOW_SIZE_IN_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS = 10; // per IP per window

export function middleware(req) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0] ??
    req.ip ??
    "127.0.0.1";

  const now = Date.now();
  const userData = rateLimitStore.get(ip) || {
    count: 0,
    lastReset: now,
  };

  // Reset window if time passed
  if (now - userData.lastReset > WINDOW_SIZE_IN_MS) {
    userData.count = 0;
    userData.lastReset = now;
  }

  userData.count += 1;
  rateLimitStore.set(ip, userData);

  if (userData.count > MAX_REQUESTS) {
    return NextResponse.json(
      { error: "Too many requests. Try again later." },
      { status: 429 }
    );
  }

  return NextResponse.next();
}

// Apply only to API routes
export const config = {
  matcher: ["/api/:path*"],
};
