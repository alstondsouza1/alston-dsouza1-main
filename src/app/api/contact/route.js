import { NextResponse } from "next/server";

const LIMITS = {
  name: 100,
  email: 200,
  subject: 150,
  message: 5000,
};

// Best-effort throttle. Serverless instances are recycled and not shared, so
// this slows down casual abuse rather than guaranteeing a global rate limit.
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const recentRequests = new Map();

function isRateLimited(clientKey, now) {
  const timestamps = (recentRequests.get(clientKey) || []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    recentRequests.set(clientKey, timestamps);
    return true;
  }

  timestamps.push(now);
  recentRequests.set(clientKey, timestamps);

  // Keep the map from growing without bound on a long-lived instance.
  if (recentRequests.size > 5000) {
    for (const [key, values] of recentRequests) {
      if (
        values.every((timestamp) => now - timestamp >= RATE_LIMIT_WINDOW_MS)
      ) {
        recentRequests.delete(key);
      }
    }
  }

  return false;
}

function getClientKey(request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}

function readField(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

async function verifyCaptcha(token, remoteIp) {
  const params = new URLSearchParams({
    secret: process.env.RECAPTCHA_SECRET_KEY,
    response: token,
  });

  if (remoteIp && remoteIp !== "unknown") {
    params.set("remoteip", remoteIp);
  }

  const response = await fetch(
    "https://www.google.com/recaptcha/api/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params,
    }
  );

  if (!response.ok) return false;

  const result = await response.json();

  if (result.success !== true) {
    // Google's codes are the only way to tell a bad visitor token
    // ("invalid-input-response", "timeout-or-duplicate") from a misconfigured
    // server key ("invalid-input-secret"). Worth logging verbatim.
    console.error(
      JSON.stringify({
        event: "captcha_rejected",
        codes: result["error-codes"] || [],
      })
    );
  }

  return result.success === true;
}

async function sendEmail(fields) {
  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: process.env.EMAILJS_SERVICE_ID,
      template_id: process.env.EMAILJS_TEMPLATE_ID,
      user_id: process.env.EMAILJS_PUBLIC_KEY,
      accessToken: process.env.EMAILJS_PRIVATE_KEY,
      template_params: fields,
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`EmailJS responded ${response.status}: ${detail}`);
  }
}

export async function POST(request) {
  const requiredEnv = [
    "RECAPTCHA_SECRET_KEY",
    "EMAILJS_SERVICE_ID",
    "EMAILJS_TEMPLATE_ID",
    "EMAILJS_PUBLIC_KEY",
    "EMAILJS_PRIVATE_KEY",
  ].filter((key) => !process.env[key]);

  if (requiredEnv.length > 0) {
    console.error(
      JSON.stringify({
        event: "contact_misconfigured",
        missing: requiredEnv,
      })
    );

    return NextResponse.json(
      { error: "The contact form is not available right now." },
      { status: 503 }
    );
  }

  let body;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const fields = {
    name: readField(body.name, LIMITS.name),
    email: readField(body.email, LIMITS.email),
    subject: readField(body.subject, LIMITS.subject),
    message: readField(body.message, LIMITS.message),
  };

  if (!fields.name || !fields.email || !fields.subject || !fields.message) {
    return NextResponse.json(
      { error: "Please fill out all fields." },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const captchaToken = readField(body.captchaToken, 4000);

  if (!captchaToken) {
    return NextResponse.json(
      { error: "Please complete the CAPTCHA." },
      { status: 400 }
    );
  }

  // Throttle only once the submission is well-formed. Checking earlier would
  // let a visitor who mistypes their email a few times burn the whole budget
  // and then see "too many messages", which is both wrong and confusing.
  // Everything above this line is cheap local validation; everything below
  // makes outbound calls, which is what actually needs protecting.
  const clientKey = getClientKey(request);

  if (isRateLimited(clientKey, Date.now())) {
    return NextResponse.json(
      { error: "Too many messages. Please try again later." },
      { status: 429 }
    );
  }

  let captchaPassed = false;

  try {
    captchaPassed = await verifyCaptcha(captchaToken, clientKey);
  } catch (error) {
    console.error(
      JSON.stringify({
        event: "captcha_verify_failed",
        message: error instanceof Error ? error.message : "unknown",
      })
    );

    return NextResponse.json(
      { error: "Could not verify the CAPTCHA. Please try again." },
      { status: 502 }
    );
  }

  if (!captchaPassed) {
    return NextResponse.json(
      { error: "CAPTCHA verification failed. Please try again." },
      { status: 400 }
    );
  }

  try {
    await sendEmail(fields);
  } catch (error) {
    // Provider details stay in the server log; the visitor sees a generic message.
    console.error(
      JSON.stringify({
        event: "contact_send_failed",
        message: error instanceof Error ? error.message : "unknown",
      })
    );

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 502 }
    );
  }

  return NextResponse.json({ sent: true }, { status: 200 });
}
