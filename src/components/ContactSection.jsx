"use client";

import { useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { CONTACT_LIMITS, validateContact } from "@/lib/contactValidation";
import { reportClientError } from "@/lib/reportClientError";

const emptyForm = { name: "", email: "", subject: "", message: "" };
const inputs = [
  { name: "name", label: "Name", autoComplete: "name" },
  { name: "email", label: "Email", autoComplete: "email", inputMode: "email" },
  { name: "subject", label: "Subject" },
  { name: "message", label: "Message", multiline: true },
];

export default function Contact() {
  const contactEmail = "alstondsouza35@gmail.com";
  const recaptchaRef = useRef(null);
  const sendingRef = useRef(false);
  const statusRef = useRef(null);
  const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [captchaToken, setCaptchaToken] = useState("");
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  function showErrors(nextErrors) {
    setErrors(nextErrors);
    const first = inputs.find(({ name }) => nextErrors[name]);
    if (first) document.getElementById(`contact-${first.name}`)?.focus();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (sendingRef.current) return;
    setStatus("");
    const { errors: validationErrors } = validateContact(formData);
    if (Object.keys(validationErrors).length) {
      showErrors(validationErrors);
      return;
    }
    setErrors({});
    if (!recaptchaSiteKey || !captchaToken) {
      setStatus(
        recaptchaSiteKey
          ? "Please complete the CAPTCHA."
          : "The contact form is not available right now."
      );
      statusRef.current?.focus();
      return;
    }
    sendingRef.current = true;
    setIsSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, captchaToken }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (result.fields) showErrors(result.fields);
        setStatus(result.error || "Something went wrong. Please try again.");
        recaptchaRef.current?.reset();
        setCaptchaToken("");
        return;
      }
      setStatus("Message sent successfully!");
      setFormData(emptyForm);
      setCaptchaToken("");
      recaptchaRef.current?.reset();
    } catch (error) {
      reportClientError(error, { source: "contact-form" });
      setStatus("Something went wrong. Please try again.");
      recaptchaRef.current?.reset();
      setCaptchaToken("");
    } finally {
      sendingRef.current = false;
      setIsSending(false);
    }
  }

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
        <form
          onSubmit={handleSubmit}
          noValidate
          className="max-w-3xl space-y-6"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            {inputs.map(({ name, label, multiline, ...attributes }) => {
              const Component = multiline ? "textarea" : "input";
              return (
                <div
                  key={name}
                  className={
                    name === "name" || name === "email"
                      ? "space-y-2"
                      : "space-y-2 sm:col-span-2"
                  }
                >
                  <label
                    htmlFor={`contact-${name}`}
                    className="block text-sm text-white"
                  >
                    {label} (required)
                  </label>
                  <Component
                    id={`contact-${name}`}
                    name={name}
                    {...attributes}
                    rows={multiline ? 6 : undefined}
                    value={formData[name]}
                    maxLength={CONTACT_LIMITS[name]}
                    required
                    aria-invalid={errors[name] ? "true" : undefined}
                    aria-describedby={
                      errors[name] ? `contact-${name}-error` : undefined
                    }
                    onChange={(event) => {
                      setFormData((current) => ({
                        ...current,
                        [name]: event.target.value,
                      }));
                      setErrors((current) => ({
                        ...current,
                        [name]: undefined,
                      }));
                    }}
                    className="w-full rounded-lg border border-gray-600 bg-gray-800 p-3 text-white transition focus:border-white"
                  />
                  {errors[name] && (
                    <p
                      id={`contact-${name}-error`}
                      className="text-sm text-white"
                    >
                      {errors[name]}
                    </p>
                  )}
                </div>
              );
            })}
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
            ref={statusRef}
            tabIndex={-1}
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
