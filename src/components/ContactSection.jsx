"use client";

import { useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { reportClientError } from "@/lib/reportClientError";

export default function Contact() {
  const contactEmail = "alstondsouza35@gmail.com";
  const recaptchaRef = useRef(null);

  const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [captchaToken, setCaptchaToken] = useState("");
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    setFormData((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    setCaptchaToken("");
    recaptchaRef.current?.reset();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");

    const { name, email, subject, message } = formData;

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setStatus("Please fill out all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("Please enter a valid email address.");
      return;
    }

    if (!recaptchaSiteKey) {
      setStatus("The contact form is not available right now.");
      return;
    }

    if (!captchaToken) {
      setStatus("Please complete the CAPTCHA.");
      return;
    }

    try {
      setIsSending(true);

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, captchaToken }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        // The route returns visitor-safe copy; provider details stay server-side.
        setStatus(result.error || "Something went wrong. Please try again.");
        recaptchaRef.current?.reset();
        setCaptchaToken("");
        return;
      }

      setStatus("Message sent successfully!");
      resetForm();
    } catch (error) {
      reportClientError(error, { source: "contact-form" });
      setStatus("Something went wrong. Please try again.");
      recaptchaRef.current?.reset();
      setCaptchaToken("");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-gray-900 px-4 py-12 sm:px-10 sm:py-16 md:px-20 md:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="section-title mb-4 text-3xl font-bold text-white">
          Get in touch
        </h2>

        <p className="mb-10 max-w-2xl text-sm leading-relaxed text-gray-300">
          Want to connect, collaborate, or ask about my work? Fill out the form
          below and I will get back to you. If the form is unavailable, email me
          directly at{" "}
          <a
            href={`mailto:${contactEmail}`}
            className="font-bold text-white underline decoration-gray-500 underline-offset-4 hover:decoration-white"
          >
            {contactEmail}
          </a>
          .
        </p>

        <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <label
                htmlFor="contact-name"
                className="block text-sm text-white"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                autoComplete="name"
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-600 bg-gray-800 p-3 text-white transition outline-none focus:border-white"
                required
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-email"
                className="block text-sm text-white"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={formData.email}
                autoComplete="email"
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-600 bg-gray-800 p-3 text-white transition outline-none focus:border-white"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="contact-subject"
              className="block text-sm text-white"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-600 bg-gray-800 p-3 text-white transition outline-none focus:border-white"
              required
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="contact-message"
              className="block text-sm text-white"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              value={formData.message}
              rows="6"
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-600 bg-gray-800 p-4 text-white transition outline-none focus:border-white"
              required
            />
          </div>

          {recaptchaSiteKey && (
            <ReCAPTCHA
              ref={recaptchaRef}
              sitekey={recaptchaSiteKey}
              onChange={(token) => setCaptchaToken(token || "")}
              onExpired={() => setCaptchaToken("")}
            />
          )}

          <p
            aria-live="polite"
            aria-atomic="true"
            className={
              status
                ? "rounded border border-gray-700 bg-gray-800 p-3 text-sm text-gray-100"
                : "sr-only"
            }
          >
            {status}
          </p>

          <button
            type="submit"
            disabled={isSending}
            className="rounded-lg border border-gray-300 px-8 py-4 font-bold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSending ? "Sending..." : "Send Message"}
          </button>

          <a
            href={`mailto:${contactEmail}?subject=Portfolio%20inquiry`}
            className="ml-4 inline-block rounded px-2 py-4 font-bold text-gray-200 underline decoration-gray-500 underline-offset-4 hover:text-white hover:decoration-white"
          >
            Email me directly
          </a>
        </form>
      </div>
    </section>
  );
}
