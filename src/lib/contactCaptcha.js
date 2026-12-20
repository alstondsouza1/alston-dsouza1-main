// Share a pending load across navigation and React's development remount.
let pending;

function loadCaptcha() {
  // Google can expose render before its ready callback. Always join the
  // document's existing initialization, including after a UI timeout.
  if (pending) return pending;
  if (window.grecaptcha?.render) return Promise.resolve(window.grecaptcha);
  const script = document.createElement("script");
  script.src = "https://www.google.com/recaptcha/api.js?render=explicit";
  script.async = true;
  const request = new Promise((resolve, reject) => {
    script.onerror = reject;
    script.onload = () => {
      try {
        window.grecaptcha.ready(() => resolve(window.grecaptcha));
      } catch (error) {
        reject(error);
      }
    };
    document.head.appendChild(script);
  }).catch((error) => {
    script.remove();
    if (pending === request) pending = undefined;
    throw error;
  });
  pending = request;
  return pending;
}

export function mountContactCaptcha(
  container,
  sitekey,
  update,
  load = loadCaptcha
) {
  let active = true;
  let widget;
  let initialized = false;
  const target = document.createElement("div");
  container.replaceChildren(target);
  function ready(event) {
    if (!active || initialized || event.target.tagName !== "IFRAME") return;
    initialized = true;
    clearTimeout(timeout);
    update("ready");
  }
  target.addEventListener("load", ready, true);
  let api;
  // A timeout offers email without cancelling a late initialization.
  const timeout = setTimeout(() => {
    if (active && !initialized) update("unavailable");
  }, 15000);

  function fail() {
    clearTimeout(timeout);
    if (!active) return;
    active = false;
    update("unavailable");
  }

  load()
    .then((captcha) => {
      if (!active) return;
      api = captcha;
      widget = api.render(target, {
        sitekey,
        callback: (token) => {
          if (!active) return;
          initialized = true;
          clearTimeout(timeout);
          if (typeof token === "string" && token.trim())
            update("verified", token);
          else update("ready");
        },
        "expired-callback": () => {
          if (active) update("expired");
        },
        "error-callback": fail,
      });
      if (widget == null) throw new Error("CAPTCHA initialization failed");
    })
    .catch(fail);

  return {
    reset() {
      if (!active) return;
      try {
        update("ready");
        api.reset(widget);
      } catch {
        fail();
      }
    },
    dispose() {
      active = false;
      clearTimeout(timeout);
      target.removeEventListener("load", ready, true);
      target.remove();
    },
  };
}
