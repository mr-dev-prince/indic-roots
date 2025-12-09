import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isProtected = createRouteMatcher(["/chat(.*)"]);
const isChatRoute = createRouteMatcher(["/chat(.*)"]);

// ---- In-memory rate limit store ----
const rateLimitStore = new Map();

const WINDOW_SIZE = 60 * 1000; // 1 minute
const MAX_REQUESTS = 50;

function rateLimit(req) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0] || req.ip || "127.0.0.1";

  const now = Date.now();
  let data = rateLimitStore.get(ip);

  if (!data) {
    data = { count: 0, lastReset: now };
  }

  if (now - data.lastReset > WINDOW_SIZE) {
    data.count = 0;
    data.lastReset = now;
  }

  data.count += 1;
  rateLimitStore.set(ip, data);

  if (data.count > MAX_REQUESTS) {
    return NextResponse.json(
      { error: "Too many AI requests. Please slow down." },
      { status: 429 }
    );
  }

  return null;
}

export default clerkMiddleware(async (auth, req) => {
  // ---- Apply rate limit ONLY on /chat ----
  if (isChatRoute(req)) {
    const limitResponse = rateLimit(req);
    if (limitResponse) return limitResponse;
  }

  // ---- Protect /chat with Clerk ----
  if (isProtected(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};
