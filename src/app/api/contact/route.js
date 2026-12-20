import { NextResponse } from "next/server";
import { createRateLimiter, getClientKey } from "@/lib/rateLimit";
import { readJsonObject } from "@/lib/requestJson";
import { validateContact } from "@/lib/contactValidation";

const isRateLimited = createRateLimiter({
  name: "contact",
  windowMs: 10 * 60 * 1000,
  max: 5,
});
const TIMEOUT_MS = 8000;
const reply = (error, status, extra = {}) =>
  NextResponse.json({ error, ...extra }, { status });

async function verifyCaptcha(token) {
  const params = new URLSearchParams({
    secret: process.env.RECAPTCHA_SECRET_KEY,
    response: token,
  });
  const response = await fetch(
    "https://www.google.com/recaptcha/api/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    }
  );
  if (!response.ok) throw new Error("captcha unavailable");
  const result = await response.json();
  if (result.success !== true)
    console.error(JSON.stringify({ event: "captcha_rejected" }));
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
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error("email provider unavailable");
}

export async function POST(request) {
  const requiredEnv = [
    "RECAPTCHA_SECRET_KEY",
    "EMAILJS_SERVICE_ID",
    "EMAILJS_TEMPLATE_ID",
    "EMAILJS_PUBLIC_KEY",
    "EMAILJS_PRIVATE_KEY",
  ].filter((key) => !process.env[key]);
  if (requiredEnv.length) {
    console.error(
      JSON.stringify({ event: "contact_misconfigured", missing: requiredEnv })
    );
    return reply("The contact form is not available right now.", 503);
  }
  const parsed = await readJsonObject(request, 32 * 1024);
  if (parsed.error) return reply(parsed.error, parsed.status);
  const { fields, errors } = validateContact(parsed.value);
  if (Object.keys(errors).length)
    return reply("Please check the fields below.", 400, { fields: errors });
  const token = parsed.value.captchaToken;
  if (typeof token !== "string" || !token.trim() || token.length > 4000)
    return reply("Please complete the CAPTCHA.", 400);
  if (isRateLimited(getClientKey(request)))
    return reply("Too many messages. Please try again later.", 429);
  let passed;
  try {
    passed = await verifyCaptcha(token);
  } catch {
    console.error(JSON.stringify({ event: "captcha_verify_failed" }));
    return reply("Could not verify the CAPTCHA. Please try again.", 502);
  }
  if (!passed)
    return reply("CAPTCHA verification failed. Please try again.", 400);
  try {
    await sendEmail(fields);
  } catch {
    console.error(JSON.stringify({ event: "contact_send_failed" }));
    return reply("Something went wrong. Please try again.", 502);
  }
  return NextResponse.json({ sent: true });
}
