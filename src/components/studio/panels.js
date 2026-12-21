import { destinations, list } from "./destinations";
import { pitches, nextPitch } from "./pitches";
import { theme, time, prefs, city, selectCity, cityZone } from "./preferences";
import { svg, plate, repeat, sun, icon, film, directFilm } from "./art.js";
import { projects, caseStudyDetails } from "@/data/projects";
import { operationsCaseStudies } from "@/data/operations";
const $ = (s) => document.querySelector(s),
  panel = $("#panel"),
  inside = $("#inside");
function clock() {
  inside.innerHTML =
    '<h2>Two cities, one clock.</h2><div class="twins"></div><label>Shift both clocks <input type="range" min="-720" max="720" step="15" value="0"></label><button class="row" id="now">Return to now ↺</button>';
  const slider = $("#inside input");
  function draw() {
    const d = new Date(Date.now() + Number(slider.value) * 60000);
    $(".twins").innerHTML = ["Dubai", "Seattle"]
      .map((city) => {
        const t = time(city, d),
          h = parseInt(t),
          day = h >= 6 && h < 18;
        return `<div class="${day ? "day" : "night"}">${city}${svg("0 0 160 90", `<path d="M10 78Q80 -52 150 78" stroke="currentColor" stroke-dasharray="2 4"/><g transform="translate(${18 + ((h + 6) % 12) * 11} ${70 - 48 * Math.sin((Math.PI * ((h + 6) % 12)) / 12)}) scale(.72)">${day ? sun + '<circle r="5" fill="currentColor"/>' : '<path d="M10 13A15 15 0 1 1 0 -15Q-10 7 10 13" fill="currentColor"/>'}</g>`)}<strong>${t}</strong>${d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: cityZone(city) })}</div>`;
      })
      .join("");
  }
  slider.oninput = draw;
  $("#now").onclick = () => {
    slider.value = 0;
    draw();
  };
  draw();
}
function golf() {
  inside.innerHTML = `<div class="eyebrow">Arcade / 01 · Practice green</div><h2>One little putt.</h2><p>Read the green. Aim above or below the dotted line, then choose your distance.</p>
 ${svg(
   "0 0 420 210",
   `<rect width="420" height="210" rx="18" fill="#307853"/>${repeat(10, (i) => `<path d="M${i * 60} 0l-190 210" stroke="#72b668" stroke-width="29" opacity=".3"/>`)}
 <path d="M40 157Q60 89 160 103T275 54 390 62 273 128 130 167 40 157" fill="#96c95c"/>
 <ellipse cx="330" cy="76" rx="10" ry="5" fill="#102b21"/><path d="M330 76V15" stroke="white" stroke-width="2"/><path d="M331 15l33 9 -33 11" fill="#ff4932"/>
 <line id="aim" x1="67" y1="150" stroke="white" stroke-width="2" stroke-dasharray="5 6"/>
 <circle id="ball" cx="67" cy="150" r="8" fill="white"/>`,
   "green"
 )}
 <label>Aim <input id="angle" type="range" min="-27" max="6" value="-9"></label><label>Power <input id="power" type="range" min="120" max="320" step="5" value="205"></label>
 <div class="game"><button id="putt" class="pill">Putt ↗</button><output aria-live="polite">The flag is 16° above horizontal.</output></div>`;
  const angle = $("#angle"),
    power = $("#power"),
    btn = $("#putt"),
    ball = $("#ball");
  let tries = 0,
    x,
    y;
  function aim() {
    x = power.value * Math.cos((angle.value * Math.PI) / 180);
    y = power.value * Math.sin((angle.value * Math.PI) / 180);
    $("#aim").setAttribute("x2", 67 + x);
    $("#aim").setAttribute("y2", 150 + y);
  }
  angle.oninput = power.oninput = aim;
  aim();
  btn.onclick = async () => {
    const distance = Math.hypot(x - 263, y + 74);
    btn.disabled = true;
    const finish = `translate(${x}px,${y}px)`;
    angle.disabled = power.disabled = true;
    ball.style.transform = finish;
    if (!reduced()) {
      const anim = ball.animate(
        [{ transform: "translate(0,0)" }, { transform: finish }],
        { duration: 880, easing: "cubic-bezier(.12,.64,.23,1)" }
      );
      await anim.finished;
    }
    angle.disabled = power.disabled = false;
    if (!ball.isConnected) return;
    tries++;
    $("#inside output").textContent =
      distance < 12
        ? "In! The gallery of one goes wild."
        : (x < 252 ? "Short. " : x > 275 ? "Long. " : "") +
          (y < -81 ? "Aim lower." : y > -67 ? "Aim higher." : "Try again.") +
          " Shot " +
          tries;
    btn.disabled = false;
    btn.textContent = "Putt again";
  };
}
const curios = {
  Garage: [
    "Under the hood",
    "Workshop 01 / Starting circuit. Select a component to inspect its function.",
    ["Battery", "Supplies electrical energy to start the engine."],
    ["Alternator", "Generates electricity while the engine runs."],
    ["Starter", "Turns the engine over to begin combustion."],
  ],
  Bookshelf: [
    "In the margins",
    "Reading, in three directions. Pick a writing prompt.",
    ["Journalism", "Whose perspective is missing from this story?"],
    ["Software", "What assumption would break this system?"],
    ["Travel", "What does the writer notice first in a new place?"],
  ],
  Fragrances: [
    "A scent in color",
    "A visual interpretation of three fragrance families.",
    ["Citrus", "Bright peel · sharp morning light", "#edbb36"],
    ["Woody", "Cedar · dry grain · deep shade", "#96604b"],
    ["Fresh", "Cool air · clear water", "#6fbcb2"],
  ],
  Soccer: [
    "On the pitch",
    "Explore a formation.",
    ["4–3–3", "Four defenders, three midfielders and three forwards."],
    ["4–4–2", "Two banks of four and two forwards."],
    ["3–5–2", "A midfield of five with two forwards."],
  ],
};
function curiosity(k) {
  const [title, intro, ...tabs] = curios[k];
  inside.innerHTML = `<h2>${title}</h2><p>${intro}</p><div class="display"></div><div class="tabs">${tabs.map(([name]) => "<button>" + name + "</button>").join("")}</div><p role="status" id="note"></p>`;
  const buttons = inside.querySelectorAll(".tabs button");
  buttons.forEach(
    (button, i) =>
      (button.onclick = () => {
        buttons.forEach((t) => t.setAttribute("aria-pressed", t === button));
        const [name, caption, color] = tabs[i];
        $("#note").textContent = caption;
        const display = $(".display");
        display.dataset.selection = i;
        display.style.backgroundColor =
          k === "Garage" ? "transparent" : color || "#d8dfb5";
        display.innerHTML =
          k === "Soccer"
            ? svg(
                "0 0 300 160",
                '<rect x="6" y="6" width="288" height="148" stroke="#446841"/><path stroke="#446841" d="M150 6v148"/><circle cx="150" cy="80" r="24" stroke="#446841"/>' +
                  [1, ...name.split("–").map(Number)]
                    .map((n, j) =>
                      repeat(
                        n,
                        (a) =>
                          `<circle r="7" fill="#184937" cx="${j * 74 + 26}" cy="${((a + 1) * 160) / (n + 1)}"/>`
                      )
                    )
                    .join("")
              )
            : k === "Garage"
              ? svg(
                  "0 0 300 160",
                  `<path stroke="#ffd19c" stroke-width="2" fill="#265866" d="M15 111V81L68 70 110 33H190L229 68 279 78V111Z"/><path fill="#edf6da" d="M90 67L117 40H145V67ZM152 40H187L217 67H152Z"/><circle cx="63" cy="112" r="23" fill="#15231d"/><circle cx="236" cy="112" r="23" fill="#15231d"/><circle cx="${[37, 100, 128][i]}" cy="87" r="9" fill="#ffba43" stroke="white" stroke-width="2"/>`
                )
              : plate(k);
      })
  );
  buttons[0].click();
}
function terminal() {
  inside.innerHTML =
    '<div class="console"><div role="log">ALSTON OS / local session<br>Type help. Try the curious little dot in ALSTON.</div><label>› <input spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Terminal command"></label></div>';
  const field = $(".console input"),
    log = $(".console div");

  inside.insertAdjacentHTML(
    "beforeend",
    '<div class="suggestions">' +
      ["help", "whoami", "journey", "arcade", "lab", "passport", "clear"]
        .map((x) => "<button>" + x + "</button>")
        .join("") +
      "</div>"
  );
  inside.querySelectorAll(".suggestions button").forEach(
    (btn) =>
      (btn.onclick = () => {
        field.value = btn.textContent;
        field.focus();
        field.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
      })
  );
  field.focus();
  field.onkeydown = (e) => {
    if (e.key !== "Enter") return;
    const value = field.value.trim().toLowerCase();
    field.value = "";
    const name = [...list, ...Object.keys(destinations)].find(
      (n) => n.toLowerCase() === value
    );
    if (value === "clear") {
      log.textContent = "";
      return;
    }
    if (value === "surprise") return surprise();
    if (name && name !== "Terminal") return openApp(name);
    const answers = {
      help: ["whoami", ...list, "surprise", "clear", "."].join(" · "),
      whoami: "Alston Dsouza / software engineering & operations / Washington",
      ".": "You found the missing full stop. Please return it to the alphabet.",
    };
    if (value === ".") document.body.classList.toggle("aurora");
    log.append(
      document.createTextNode(
        "\n› " +
          value +
          "\n" +
          (Object.hasOwn(answers, value)
            ? answers[value]
            : "Try help. Even the terminal needs directions.")
      )
    );
    log.scrollTop = log.scrollHeight;
  };
}
export function openApp(k) {
  if (Object.hasOwn(destinations, k)) {
    location.assign(destinations[k]);
    return;
  }
  if (!list.includes(k)) return;

  $("#appname").textContent = k === "Clock" ? "World time" : k;
  panel.dataset.app = k;
  centerPanel();
  stamp(k);
  inside.replaceChildren();
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
  $("#close").focus({ preventScroll: true });
  if (k === "Terminal") return terminal();
  if (k === "Clock") return clock();
  if (k === "Golf") return golf();
  if (Object.hasOwn(curios, k)) return curiosity(k);
  if (k === "Settings") return settings();
  if (k === "Passport") return passport();
  if (k === "Lab") return lab();
  if (k === "Kickoff") return kickoff();
  if (k === "Arcade")
    inside.innerHTML =
      '<div class="eyebrow">Two games · Free play</div><h2>Alston Arcade</h2><div class="cartridges"><button data-open="Golf">' +
      plate("Golf") +
      'One little putt ↗</button><button data-open="Kickoff">' +
      plate("Soccer") +
      "Through the lines ↗</button></div>";
  if (k === "Journey") {
    inside.innerHTML = film();
    directFilm(inside);
  }
  if (k === "Projects")
    inside.innerHTML =
      "<h2>Selected work.</h2><h3>Engineering</h3>" +
      projects
        .filter((p) => caseStudyDetails[p.id])
        .map((p) => `<a class="row" href="/projects/${p.id}">${p.title} ↗</a>`)
        .join("") +
      "<h3>Operations</h3>" +
      operationsCaseStudies
        .map(
          (p) => `<a class="row" href="/operations/${p.id}">${p.title} ↗</a>`
        )
        .join("");
  if (k === "Community")
    inside.innerHTML =
      "<h2>Giving time.</h2>" +
      plate(k) +
      "<p>My volunteer work includes the United Nations, Mary’s Place and Seattle Union Gospel Mission.</p>" +
      '<a class="row" href="/about">About ↗</a>';
  if (k === "Memories") return album();
}
export function surprise() {
  const pool = list.slice(0, 10).filter((k) => k !== panel.dataset.app);
  openApp(pool[Math.floor(Math.random() * pool.length)]);
}
{
  const d = panel;
  const dismiss = () => {
    if (reduced()) {
      d.close();
      return;
    }
    if (d.classList.contains("leaving")) return;
    d.classList.add("leaving");
    setTimeout(() => {
      d.classList.remove("leaving");
      d.close();
    }, 140);
  };
  d.addEventListener("cancel", (event) => {
    event.preventDefault();
    dismiss();
  });
  d.querySelector(".rail button").onclick = dismiss;
  d.onclick = (e) => {
    if (e.target === d) {
      const r = d.getBoundingClientRect();
      if (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      )
        dismiss();
    }
  };
}

const reduced = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches ||
  document.documentElement.dataset.motion === "reduce";
function settings() {
  inside.innerHTML = `<h2>Studio settings</h2><p>Wallpaper follows the time in the selected city.</p>
 <label>Landscape<select id="wall"><option value="Seattle">Washington · Seattle</option><option>Dubai</option></select></label>
 <label>Appearance<select id="appearance"><option value="auto">System</option><option value="light">Light</option><option value="dark">Dark</option></select></label>
 <label>Motion<select id="motion"><option value="system">Follow device</option><option value="reduce">Reduce</option></select></label>
 <button class="row" id="defaults">Reset appearance, motion &amp; landscape ↺</button><p role="status" id="feedback"></p>`;
  $("#wall").value = city;
  $("#appearance").value = prefs.get("mode") || "auto";
  $("#motion").value = prefs.get("motion") || "system";
  $("#wall").onchange = (e) => selectCity(e.target.value);
  $("#appearance").onchange = (e) => {
    prefs.set("mode", e.target.value);
    theme();
  };
  $("#motion").onchange = (e) => {
    prefs.set("motion", e.target.value);
    theme();
  };
  $("#defaults").onclick = () => {
    for (const key of ["wall", "mode", "motion"]) prefs.set(key, null);
    selectCity("Seattle");
    theme();
    settings();
    $("#defaults").focus();
    $("#feedback").textContent = "Studio defaults restored.";
  };
}
const stops = ["Journey", "Garage", "Golf", "Clock", "Lab", "Memories"];
const collected = new Set(
  (prefs.get("stamps") || "").split(",").filter((x) => stops.includes(x))
);
let saving = prefs.get("stamps") !== null;
function stamp(k) {
  if (!stops.includes(k) || collected.has(k)) return;
  collected.add(k);
  if (saving) prefs.set("stamps", [...collected].join(","));
  $("#appname").insertAdjacentHTML(
    "beforeend",
    '<small class="earned"> ✳ Stamp earned</small>'
  );
}
function passport() {
  inside.innerHTML = `<div class="eyebrow">ALSTON. / Discovery log</div><h2>Digital passport</h2>
 <p>Visit a stop to collect its stamp. ${collected.size} of ${stops.length} found.</p>
 <div class="stamps">${stops.map((k, i) => `<button data-open="${k}" class="${collected.has(k) ? "inked" : ""}" style="--tilt:${i % 2 ? 6 : -5}deg"><span>${icon(k)}</span>${k}<small>${collected.has(k) ? "Collected" : "Visit ↗"}</small></button>`).join("")}</div>
 <label><input id="save" type="checkbox" ${saving ? "checked" : ""}> Remember stamps on this browser</label>
 <button class="row" id="reset-stamps">Clear stamps and turn off saving ↺</button>
 <p role="status" id="saved">${saving ? "Saved locally." : "Stamps last until this page closes or reloads."}</p>`;
  $("#save").onchange = (e) => {
    saving = e.target.checked;
    const ok = prefs.set("stamps", saving ? [...collected].join(",") : null);
    $("#saved").textContent = ok
      ? saving
        ? "Saved locally."
        : "Local copy removed."
      : "Browser storage unavailable.";
    if (!ok) {
      saving = false;
      e.target.checked = false;
    }
  };
  $("#reset-stamps").onclick = () => {
    saving = false;
    collected.clear();
    prefs.set("stamps", null);
    passport();
    $("#reset-stamps").focus();
    $("#saved").textContent = "Stamps cleared.";
  };
}
function album() {
  const photos = [
    [
      "graduation-celebration-optimized",
      "Waving to the audience",
      "Commencement speaker",
    ],
    [
      "graduation-diploma-optimized",
      "Receiving my diploma",
      "BAS in Software Development",
    ],
  ];
  inside.innerHTML =
    '<div class="eyebrow">Green River College · June 2026</div><h2>Class of 2026.</h2><figure class="album"></figure><button class="pill" id="flip">Turn the page →</button>';
  let i = 0;
  function show() {
    const [src, alt, label] = photos[i];
    $(".album").innerHTML =
      `<img src="/images/${src}.webp" alt="Alston — ${alt}"><figcaption aria-live="polite">0${i + 1} / 02 &nbsp; ${label}</figcaption>`;
  }
  $("#flip").onclick = () => {
    i = 1 - i;
    show();
  };
  show();
}
function lab() {
  inside.innerHTML = `<div class="eyebrow">Lab 01 / Computer vision</div><h2>Find the foreground.</h2>
 <p>Turn a hand-drawn landscape into a mask. Pixels darker than your threshold become ink. Try separating the trees from the ridge.</p>
 <canvas width="720" height="240" aria-label="Original landscape at left and its thresholded silhouette at right"></canvas>
 <label for="lab-threshold">Threshold <output id="lab-threshold-value">119</output><input id="lab-threshold" type="range" aria-describedby="lab-threshold-value" min="0" max="255" value="119"></label>
 <p>Inspired by image processing in <a href="/projects/salamander-tracker">Salamander Tracker ↗</a>. This simplified demo uses no research footage.</p>`;
  const ctx = $("canvas").getContext("2d");
  const sky = ctx.createLinearGradient(0, 0, 0, 220);
  sky.addColorStop(0, "#7695c2");
  sky.addColorStop(1, "#ffe4a3");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 360, 240);
  ctx.fillStyle = "#fff0b4";
  ctx.beginPath();
  ctx.arc(115, 79, 46, 0, Math.PI * 2);
  ctx.fill();
  for (const [i, c] of ["#aa8694", "#55637d", "#293f45"].entries()) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(0, 240);
    for (let x = 0; x <= 360; x += 2)
      ctx.lineTo(
        x,
        125 +
          i * 38 +
          Math.sin(x * 0.021 + i) * 29 +
          Math.cos(x * 0.061) * 10 +
          Math.sin(x) * 3
      );
    ctx.lineTo(360, 240);
    ctx.fill();
  }
  ctx.fillStyle = "#162627";
  for (let i = 0; i < 21; i++) {
    const x = i * 18,
      h = 45 + 35 * Math.cos(i * 4);
    for (let j = 0; j < 3; j++) {
      ctx.beginPath();
      ctx.moveTo(x, 215 - h + j * 15);
      ctx.lineTo(x - 14 - j * 2, 250 - h + j * 16);
      ctx.lineTo(x + 14 + j * 2, 250 - h + j * 16);
      ctx.fill();
    }
    ctx.fillRect(x - 2, 240 - h, 4, h);
  }
  const source = ctx.getImageData(0, 0, 360, 240).data,
    mask = ctx.createImageData(360, 240);
  function draw() {
    let dark = 0;
    const val = Number($("#lab-threshold").value);
    for (let i = 0; i < source.length; i += 4) {
      const on =
        source[i] * 0.2126 + source[i + 1] * 0.7152 + source[i + 2] * 0.0722 <
        val;
      if (on) dark++;
      mask.data[i] = mask.data[i + 1] = mask.data[i + 2] = on ? 23 : 248;
      mask.data[i + 3] = 255;
    }
    ctx.putImageData(mask, 360, 0);
    $("#lab-threshold-value").textContent =
      val + " / 255 · " + Math.round((dark * 100) / 86400) + "% ink";
  }
  $("#lab-threshold").oninput = draw;
  draw();
}
function kickoff() {
  let index = 0,
    passes = 0;
  inside.innerHTML = `<div class="eyebrow">Arcade / 02 · Passing puzzle</div><h2>Through the lines</h2><p>Start on the orange player. Pass to a teammate in the same row or column. Visit everyone once and end at the flag.</p><div class="pitch"></div><p role="status" id="score"></p><button class="pill" id="restart">Restart</button> <button class="pill" id="next" disabled>Next pitch →</button>`;
  let visited;
  function draw() {
    const path = pitches[index];
    const here = path[visited.at(-1)];
    $(".pitch").innerHTML = repeat(9, (n) => {
      const idx = path.indexOf(n);
      if (idx === -1) return "<span></span>";
      const legal =
        !visited.includes(idx) &&
        (Math.floor(here / 3) === Math.floor(n / 3) || here % 3 === n % 3);
      return `<button aria-label="Row ${1 + Math.floor(n / 3)} column ${1 + (n % 3)}${idx === 4 ? ", finish" : ""}" data-pos="${idx}" class="${here === n ? "active" : ""}" ${legal ? "" : "disabled"}>${idx === 4 ? "⚑" : visited.includes(idx) ? visited.indexOf(idx) + 1 : "●"}</button>`;
    });
    const done = visited.at(-1) === 4,
      won = done && visited.length === 5;
    $("#score").textContent = won
      ? "Perfect passing! All five reached."
      : done || !$(".pitch button:enabled")
        ? "Out of moves. Try another route."
        : "Pitch " + (index + 1) + " / 3 · " + passes + " of 4 passes";
    $("#next").disabled = !won;
    $(".pitch")
      .querySelectorAll("button:enabled")
      .forEach(
        (el) =>
          (el.onclick = () => {
            visited.push(+el.dataset.pos);
            passes++;
            draw();
            (
              $(".pitch button:enabled") ||
              $("#next:enabled") ||
              $("#restart")
            ).focus();
          })
      );
  }
  function start() {
    passes = 0;
    visited = [0];
    draw();
  }
  $("#restart").onclick = start;
  $("#next").onclick = () => {
    index = nextPitch(index);
    start();
    $("#restart").focus();
  };
  start();
}

// Keep native focus containment, dismissal and focus return. A window can
// be positioned by its handle, or expanded with a keyboard-accessible button.
const rail = panel.querySelector(".rail");
rail
  .querySelector("#close")
  .insertAdjacentHTML(
    "beforebegin",
    '<button id="expand" aria-label="Expand panel" aria-pressed="false">⛶</button>'
  );
function centerPanel() {
  panel.classList.remove("expanded");
  panel.style.removeProperty("--left");
  panel.style.removeProperty("--top");
  $("#expand").setAttribute("aria-pressed", "false");
  $("#expand").setAttribute("aria-label", "Expand panel");
}
$("#expand").onclick = () => {
  const expand = !panel.classList.contains("expanded");
  centerPanel();
  if (expand) {
    panel.classList.add("expanded");
    $("#expand").setAttribute("aria-pressed", "true");
    $("#expand").setAttribute("aria-label", "Restore panel");
  }
};
export { centerPanel };
rail.onpointerdown = (e) => {
  if (
    e.target.closest("button") ||
    e.button !== 0 ||
    panel.classList.contains("expanded") ||
    innerWidth <= 760
  )
    return;
  const rect = panel.getBoundingClientRect(),
    dx = e.clientX - rect.left,
    dy = e.clientY - rect.top;
  rail.setPointerCapture(e.pointerId);
  rail.onpointermove = (event) => {
    panel.style.setProperty(
      "--left",
      Math.max(8, Math.min(innerWidth - rect.width - 8, event.clientX - dx)) +
        "px"
    );
    panel.style.setProperty(
      "--top",
      Math.max(8, Math.min(innerHeight - rect.height - 8, event.clientY - dy)) +
        "px"
    );
  };
  rail.onlostpointercapture = () => {
    rail.onpointermove = null;
  };
};
