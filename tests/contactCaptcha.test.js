import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { mountContactCaptcha } from "@/lib/contactCaptcha";

let target, options, update, api, script;
const mount = (load) =>
  mountContactCaptcha({ replaceChildren: vi.fn() }, "test-key", update, load);
const flush = () => vi.advanceTimersByTimeAsync(0);
const frameLoaded = () => target.load({ target: { tagName: "IFRAME" } });

beforeEach(() => {
  vi.useFakeTimers();
  update = vi.fn();
  target = {
    addEventListener(name, handler) {
      this[name] = handler;
    },
    removeEventListener: vi.fn(),
    remove: vi.fn(),
  };
  api = {
    render: vi.fn((_, callbacks) => {
      options = callbacks;
      return 0;
    }),
    reset: vi.fn(),
  };
  vi.stubGlobal("window", {});
  vi.stubGlobal("document", {
    createElement: (tag) => (tag === "script" ? { remove: vi.fn() } : target),
    head: {
      appendChild: (element) => {
        script = element;
      },
    },
  });
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it("waits for the widget frame and only verifies a nonempty token", async () => {
  const widget = mount(async () => api);
  await flush();
  expect(update).not.toHaveBeenCalled();
  frameLoaded();
  expect(update).toHaveBeenLastCalledWith("ready");
  options.callback(" ");
  options.callback(null);
  expect(update.mock.calls.every(([state]) => state === "ready")).toBe(true);
  options.callback("test-token");
  expect(update).toHaveBeenLastCalledWith("verified", "test-token");
  widget.reset();
  expect(api.reset).toHaveBeenCalledWith(0);
  expect(update).toHaveBeenLastCalledWith("ready");
});

it("offers email on a blocked script and retries with a fresh script", async () => {
  const first = mount();
  const blocked = script;
  blocked.onerror(new Error("blocked"));
  await flush();
  expect(update).toHaveBeenLastCalledWith("unavailable");
  first.dispose();
  mount();
  expect(script).not.toBe(blocked);
  window.grecaptcha = { ...api, ready: (callback) => callback() };
  script.onload();
  await flush();
  frameLoaded();
  expect(update).toHaveBeenLastCalledWith("ready");
});

it("accepts a late script after timeout without enabling submission", async () => {
  let resolve;
  mount(
    () =>
      new Promise((r) => {
        resolve = r;
      })
  );
  await vi.advanceTimersByTimeAsync(15000);
  expect(update).toHaveBeenLastCalledWith("unavailable");
  resolve(api);
  await flush();
  frameLoaded();
  expect(update).toHaveBeenLastCalledWith("ready");
});

it("times out a stalled widget and accepts a late frame", async () => {
  mount(async () => api);
  await vi.advanceTimersByTimeAsync(15000);
  expect(update).toHaveBeenLastCalledWith("unavailable");
  frameLoaded();
  expect(update).toHaveBeenLastCalledWith("ready");
});

it.each(["throw", "missing id"])("handles render failure: %s", async (mode) => {
  api.render.mockImplementation(() => {
    if (mode === "throw") throw new Error("init");
  });
  mount(async () => api);
  await flush();
  expect(update).toHaveBeenCalledExactlyOnceWith("unavailable");
});

it("clears expired tokens and ignores callbacks after widget errors", async () => {
  mount(async () => api);
  await flush();
  options.callback("test-token");
  options["expired-callback"]();
  expect(update).toHaveBeenLastCalledWith("expired");
  options.callback("new-token");
  expect(update).toHaveBeenLastCalledWith("verified", "new-token");
  options["error-callback"]();
  options.callback("stale");
  expect(update).toHaveBeenLastCalledWith("unavailable");
});

it("ignores a slow loader after navigation or retry", async () => {
  const widget = mount(async () => api);
  widget.dispose();
  await vi.advanceTimersByTimeAsync(20000);
  expect(api.render).not.toHaveBeenCalled();
  expect(update).not.toHaveBeenCalled();
});

// Each case represents a new browser document with its own shared loader.
async function newPage() {
  vi.resetModules();
  const { mountContactCaptcha: attach } = await import("@/lib/contactCaptcha");
  const insert = vi.spyOn(document.head, "appendChild");
  const start = () => attach({ replaceChildren: vi.fn() }, "test-key", update);
  return { start, insert };
}

it("shares the original script through timeout and rapid retries, then renders once", async () => {
  const { start, insert } = await newPage();
  let current = start();
  const original = script;
  await vi.advanceTimersByTimeAsync(15000);
  expect(update).toHaveBeenCalledExactlyOnceWith("unavailable");
  for (let i = 0; i < 8; i++) {
    current.dispose();
    current = start();
  }
  expect(insert).toHaveBeenCalledTimes(1);
  expect(script).toBe(original);
  window.grecaptcha = { ...api, ready: vi.fn((done) => done()) };
  original.onload();
  await flush();
  expect(window.grecaptcha.ready).toHaveBeenCalledTimes(1);
  expect(api.render).toHaveBeenCalledTimes(1);
  frameLoaded();
  expect(update.mock.calls).toEqual([["unavailable"], ["ready"]]);
  expect(vi.getTimerCount()).toBe(0);
});

it("does not use a partially initialized global before Google signals readiness", async () => {
  const { start, insert } = await newPage();
  const first = start();
  let finish;
  window.grecaptcha = {
    ...api,
    ready: (done) => {
      finish = done;
    },
  };
  script.onload();
  await vi.advanceTimersByTimeAsync(15000);
  first.dispose();
  start();
  await flush();
  expect(api.render).not.toHaveBeenCalled();
  finish();
  await flush();
  expect(api.render).toHaveBeenCalledTimes(1);
  expect(insert).toHaveBeenCalledTimes(1);
});

it("returns to the email fallback on every timeout when the script never settles", async () => {
  const { start, insert } = await newPage();
  for (let attempt = 1; attempt <= 3; attempt++) {
    const current = start();
    await vi.advanceTimersByTimeAsync(15000);
    expect(update).toHaveBeenCalledTimes(attempt);
    expect(update).toHaveBeenLastCalledWith("unavailable");
    current.dispose();
    expect(vi.getTimerCount()).toBe(0);
  }
  expect(insert).toHaveBeenCalledTimes(1);
  expect(api.render).not.toHaveBeenCalled();
});

it("releases a failed script after timeout and shares the replacement", async () => {
  const { start, insert } = await newPage();
  const first = start();
  const original = script;
  await vi.advanceTimersByTimeAsync(15000);
  first.dispose();
  const second = start();
  original.onerror(new Error("network failure"));
  await flush();
  expect(original.remove).toHaveBeenCalledOnce();
  expect(update.mock.calls).toEqual([["unavailable"], ["unavailable"]]);
  second.dispose();
  start().dispose();
  start();
  expect(insert).toHaveBeenCalledTimes(2);
  expect(script).not.toBe(original);
  window.grecaptcha = { ...api, ready: (done) => done() };
  script.onload();
  await flush();
  expect(api.render).toHaveBeenCalledOnce();
});

it("ignores callbacks and frame events from a disposed widget after remount", async () => {
  const { start, insert } = await newPage();
  const first = start();
  window.grecaptcha = { ...api, ready: (done) => done() };
  script.onload();
  await flush();
  const stale = options;
  const lateLoad = target.load;
  first.dispose();
  const second = start();
  await flush();
  stale.callback("old-token");
  stale["expired-callback"]();
  stale["error-callback"]();
  lateLoad({ target: { tagName: "IFRAME" } });
  expect(update).not.toHaveBeenCalled();
  frameLoaded();
  expect(update).toHaveBeenCalledExactlyOnceWith("ready");
  expect(insert).toHaveBeenCalledOnce();
  expect(api.render).toHaveBeenCalledTimes(2);
  second.dispose();
  expect(vi.getTimerCount()).toBe(0);
});
