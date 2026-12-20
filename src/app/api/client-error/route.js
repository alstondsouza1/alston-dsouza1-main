import { NextResponse } from "next/server";
import { createRateLimiter, getClientKey } from "@/lib/rateLimit";
import { readJsonObject } from "@/lib/requestJson";

const isRateLimited = createRateLimiter({
  name: "client-error",
  windowMs: 10 * 60 * 1000,
  max: 20,
});
const sources = new Set(["app-boundary", "global-boundary", "contact-form"]);
export async function POST(request) {
  if (isRateLimited(getClientKey(request)))
    return NextResponse.json({ error: "Too many requests." }, { status: 429 });
  const parsed = await readJsonObject(request, 2048);
  if (parsed.error)
    return NextResponse.json(
      { error: parsed.error },
      { status: parsed.status }
    );
  const { source } = parsed.value;
  if (typeof source !== "string" || !sources.has(source))
    return NextResponse.json(
      { error: "Invalid error report." },
      { status: 400 }
    );
  // Never record arbitrary messages, URLs, digests, or user-provided text.
  console.error(JSON.stringify({ event: "client_error", source }));
  return NextResponse.json({ received: true }, { status: 202 });
}
