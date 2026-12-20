export function isRecaptchaHostAllowed({
  hostname,
  productionUrl,
  additionalHosts = "",
}) {
  if (typeof hostname !== "string" || !hostname) return false;

  let productionHostname;
  try {
    productionHostname = new URL(productionUrl).hostname.toLowerCase();
  } catch {
    return false;
  }

  const allowedHosts = new Set([
    productionHostname,
    ...additionalHosts
      .split(",")
      .map((host) => host.trim().toLowerCase())
      .filter(Boolean),
  ]);

  return allowedHosts.has(hostname.toLowerCase());
}
