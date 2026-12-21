const $ = (s) => document.querySelector(s);
const key = (k) => (k === "mode" ? "portfolio-theme" : "alston-v3-" + k);
export const prefs = {
  get(k) {
    try {
      return localStorage.getItem(key(k));
    } catch {
      return null;
    }
  },
  set(k, v) {
    try {
      if (v === null) localStorage.removeItem(key(k));
      else localStorage.setItem(key(k), v);
    } catch {
      return false;
    }
    return true;
  },
};
export const cityZone = (city) =>
  city === "Dubai" ? "Asia/Dubai" : "America/Los_Angeles";
export let city = prefs.get("wall") === "Dubai" ? "Dubai" : "Seattle";
function wallpaper() {
  const os = $(".desktop");
  if (!os) return;
  os.dataset.city = city;
  $("#localcity").textContent = city;
  $(".timepiece time").dataset.city = city;
  $("#swap span").textContent = city === "Dubai" ? "Seattle" : "Dubai";
  tick();
}
export function selectCity(next) {
  city = next;
  prefs.set("wall", next);
  wallpaper();
}
export function theme(toggle = false) {
  const html = document.documentElement;
  let mode = prefs.get("mode") || "auto";
  if (toggle) {
    mode = html.dataset.mode === "dark" ? "light" : "dark";
    prefs.set("mode", mode);
  }
  html.dataset.mode =
    mode === "auto"
      ? matchMedia("(prefers-color-scheme:dark)").matches
        ? "dark"
        : "light"
      : mode;
  html.dataset.motion = prefs.get("motion") || "system";
  html.dataset.theme = html.dataset.mode;
  wallpaper();
}
export function time(city, date) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: cityZone(city),
  }).format(date);
}
export function tick(now = new Date()) {
  document
    .querySelectorAll("time[data-city]")
    .forEach((t) => (t.textContent = time(t.dataset.city, now)));
  if ($(".desktop")) {
    const hour = Number(time(city, now).slice(0, 2));
    $(".desktop").dataset.sky =
      hour < 6 || hour >= 20
        ? "night"
        : hour < 9 || hour >= 17
          ? "golden"
          : "day";
  }
  if ($("#today"))
    $("#today").textContent = now.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      timeZone: cityZone(city),
    });
}
