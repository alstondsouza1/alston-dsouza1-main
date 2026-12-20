// Read bytes from the stream so missing or misleading Content-Length cannot bypass the limit.
export async function readJsonObject(request, maxBytes) {
  const contentType = request.headers.get("content-type") || "";
  if (!/^application\/json(?:\s*;|\s*$)/i.test(contentType)) {
    return { status: 415, error: "Content-Type must be application/json." };
  }
  if (!request.body) return { status: 400, error: "Invalid JSON request." };
  const reader = request.body.getReader();
  const chunks = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel().catch(() => {});
        return { status: 413, error: "Request body is too large." };
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    const value = JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(bytes)
    );
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return { status: 400, error: "A JSON object is required." };
    }
    return { value };
  } catch {
    return { status: 400, error: "Invalid JSON request." };
  } finally {
    reader.releaseLock();
  }
}
