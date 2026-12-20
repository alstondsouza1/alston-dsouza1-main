let reporting = false;
export function reportClientError(_error, context = {}) {
  if (reporting || typeof window === "undefined") return;
  reporting = true;
  try {
    Promise.resolve(
      fetch("/api/client-error", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: context.source }),
        keepalive: true,
      })
    )
      .catch(() => {})
      .finally(() => {
        reporting = false;
      });
  } catch {
    reporting = false;
  }
}
