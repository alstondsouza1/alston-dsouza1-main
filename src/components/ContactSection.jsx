"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { CONTACT_LIMITS, validateContact } from "@/lib/contactValidation";
import { reportClientError } from "@/lib/reportClientError";
import { isRecaptchaHostAllowed } from "@/lib/recaptchaHosts";
import { isContactVerificationAvailable } from "@/lib/contactAvailability";

const emptyForm = { name: "", email: "", subject: "", message: "" };
const inputs = [
  { name: "name", label: "Name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject" },
  { name: "message", label: "Message", multiline: true },
];

function subscribeToHostname() {
  return () => {};
}

function isCurrentHostnameAllowed() {
  return (
    typeof window !== "undefined" &&
    isRecaptchaHostAllowed({
      hostname: window.location.hostname,
      productionUrl:
        process.env.NEXT_PUBLIC_SITE_URL || "https://alstondsouza.vercel.app",
      additionalHosts: process.env.NEXT_PUBLIC_RECAPTCHA_ALLOWED_HOSTS || "",
    })
  );
}

export default function Contact() {
  const contactEmail = "alstondsouza35@gmail.com";
  const recaptchaRef = useRef(null);
  const sendingRef = useRef(false);
  const statusRef = useRef(null);
  const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  const captchaHostAllowed = useSyncExternalStore(
    subscribeToHostname,
    isCurrentHostnameAllowed,
    () => null
  );
  const captchaHostChecked = captchaHostAllowed !== null;
  const [captchaUnavailable, setCaptchaUnavailable] = useState(false);
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [captchaToken, setCaptchaToken] = useState("");
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);
  const captchaReady = isContactVerificationAvailable({
    siteKey: recaptchaSiteKey,
    hostnameAllowed: captchaHostAllowed,
    unavailable: captchaUnavailable,
  });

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
    if (
      !recaptchaSiteKey ||
      !captchaHostAllowed ||
      captchaUnavailable ||
      !captchaToken
    ) {
      setStatus(
        recaptchaSiteKey && captchaHostAllowed && !captchaUnavailable
          ? "Please complete the CAPTCHA."
          : "Secure verification is unavailable right now. Please email me directly instead."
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
    <section id="contact" className="contact-section">
      <div className="ds-container editorial-section contact-layout">
        <div>
          <p className="ds-secondary mt-2 max-w-2xl leading-relaxed">
            For work, collaboration, or a conversation, use the form below or
            email me directly.
          </p>
        </div>
        <form
          onSubmit={handleSubmit}
          noValidate
          className="max-w-3xl space-y-6"
        >
          {inputs.map(({ name, label, multiline, ...attributes }) => {
            const Component = multiline ? "textarea" : "input";
            return (
              <div key={name} className="space-y-2">
                <label
                  htmlFor={`contact-${name}`}
                  className="ds-primary block text-sm"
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
                    setErrors((current) => ({ ...current, [name]: undefined }));
                  }}
                  className="ds-border ds-card ds-primary w-full rounded-lg border p-3 transition focus:border-[var(--accent)]"
                />
                {errors[name] && (
                  <p
                    id={`contact-${name}-error`}
                    className="ds-primary text-sm"
                  >
                    {errors[name]}
                  </p>
                )}
              </div>
            );
          })}
          {!captchaHostChecked ? (
            <p
              id="contact-captcha-status"
              className="ds-secondary text-sm"
              role="status"
            >
              Preparing secure verification…
            </p>
          ) : recaptchaSiteKey && captchaHostAllowed && !captchaUnavailable ? (
            <div className="captcha-wrap">
              <ReCAPTCHA
                ref={recaptchaRef}
                sitekey={recaptchaSiteKey}
                onChange={(token) => setCaptchaToken(token || "")}
                onExpired={() => setCaptchaToken("")}
                onErrored={() => {
                  setCaptchaUnavailable(true);
                  setCaptchaToken("");
                }}
              />
            </div>
          ) : (
            <div
              id="contact-captcha-status"
              className="captcha-unavailable"
              role="status"
            >
              <p>
                Secure verification is unavailable right now. Please email me
                directly instead.
              </p>
              <a href={`mailto:${contactEmail}?subject=Portfolio%20inquiry`}>
                Email Alston directly
              </a>
            </div>
          )}
          <p
            ref={statusRef}
            tabIndex={-1}
            aria-live="polite"
            aria-atomic="true"
            className={
              status
                ? "ds-border ds-card ds-primary rounded border p-3 text-sm"
                : "sr-only"
            }
          >
            {status}
          </p>
          <button
            type="submit"
            disabled={isSending || !captchaReady}
            aria-describedby={
              !captchaReady ? "contact-captcha-status" : undefined
            }
            className="ds-button disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSending ? "Sending..." : "Send Message"}
          </button>
          {(!captchaHostChecked ||
            (recaptchaSiteKey &&
              captchaHostAllowed &&
              !captchaUnavailable)) && (
            <a
              href={`mailto:${contactEmail}?subject=Portfolio%20inquiry`}
              className="ds-primary ml-4 inline-block rounded px-2 py-4 font-bold underline decoration-[var(--accent)] underline-offset-4 hover:text-[var(--accent)] hover:decoration-[var(--text-primary)]"
            >
              Email me directly
            </a>
          )}
        </form>
      </div>
    </section>
  );
}
