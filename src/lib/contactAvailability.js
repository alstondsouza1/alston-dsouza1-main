export function isContactVerificationAvailable({
  siteKey,
  hostnameAllowed,
  unavailable,
}) {
  return Boolean(siteKey && hostnameAllowed && !unavailable);
}
