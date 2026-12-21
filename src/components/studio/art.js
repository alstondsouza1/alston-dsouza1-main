export const repeat = (n, f) =>
  Array.from({ length: n }, (_, i) => f(i)).join("");
export const svg = (box, art, cl = "") =>
  `<svg class="${cl}" viewBox="${box}" aria-hidden="true" fill="none" xmlns="http://www.w3.org/2000/svg">${art}</svg>`;
export const noise = svg(
  "0 0 160 160",
  '<filter id="paper"><feTurbulence type="fractalNoise" baseFrequency=".77" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#paper)"/>',
  "grain"
);
export const plane =
  '<path fill="currentColor" d="M-19 0L20 -15 5 18 -2 5 12 -9 -5 3Z"/>';
export const sun = repeat(
  12,
  (i) =>
    `<path stroke="currentColor" stroke-width="3" d="M0 -7V-19" transform="rotate(${30 * i})"/>`
);
export const icons = {
  Arcade:
    '<path d="M-29 13L-22 -12Q-20 -21 -10 -17L0 -14 10 -17Q21 -22 23 -10L29 15Q25 30 12 11H-12Q-28 31 -29 13Z"/><path d="M-20 -3H-6M-13 -10V4"/><circle cx="10" cy="1" r="2"/><circle cx="18" cy="-7" r="2"/>',
  Passport:
    '<rect x="-21" y="-28" width="42" height="56" rx="5"/><circle cy="-4" r="13"/><ellipse cy="-4" rx="5" ry="13"/><path d="M-13 -4H13M-9 18H9"/>',
  Lab: '<path d="M-12 -26H12M-7 -26V-7L-24 22Q-25 26 -20 26H20Q25 26 24 22L7 -7V-26M-14 5H14"/><circle cx="6" cy="14" r="2"/>',

  Journey:
    '<circle r="27"/><path d="M-12 14L-5 -5 12 -14 5 5Z" fill="currentColor"/><path d="M0 21v6M21 0h6M0-21v-6M-21 0h-6"/>',
  Projects:
    '<path d="M-27 20V-20H-6L0 -13H26V20Z" fill="currentColor"/><path stroke="#22302d" d="M-18 -2H17M-18 7H6"/>',
  Garage:
    '<path d="M-23 -22Q-32 -2 -12 0L12 24Q24 31 25 14L0 -10Q-2 -31 -18 -26L-8 -16 -15 -11Z" fill="currentColor"/><circle cx="18" cy="18" r="3" fill="#29312c" stroke="none"/>',
  Golf: '<path d="M-8 18V-27L17 -18 -8 -10" fill="currentColor"/><ellipse cx="-8" cy="18" rx="17" ry="6"/><circle cx="20" cy="10" r="5" fill="currentColor"/>',
  Bookshelf:
    '<path d="M-23 21V-20H-14V21ZM-6 21V-25H3V21ZM13 -15L21 -18 30 18 22 21Z" fill="currentColor"/>',
  Fragrances:
    '<rect x="-18" y="-10" width="36" height="35" rx="6"/><path d="M-9 -26H9V-18H-9ZM-4 -17V-10M4 -17V-10M0 -3L9 7 0 17 -9 7Z" fill="currentColor"/>',
  Memories:
    '<rect x="-25" y="-19" width="50" height="39" rx="6"/><circle r="10"/><path d="M-11 -19L-8 -25H8L11 -19M15 -12h2"/>',
  Settings:
    '<path d="M-25 -15H25M-25 0H25M-25 15H25"/><g fill="currentColor"><circle cx="-10" cy="-15" r="5"/><circle cx="11" r="5"/><circle cx="-6" cy="15" r="5"/></g>',
  Terminal: '<path d="M-22 -15L-6 0 -22 15M1 16H23" stroke-width="6"/>',
  Clock: '<circle r="26"/><path d="M0 -17V0L14 7"/>',
  Soccer:
    '<circle r="26"/><path d="M0 -12L12 -3 8 11H-8L-12 -3ZM0 -12V-25M-12 -3L-25 -7M12 -3L25 -7M8 11L16 20M-8 11L-16 20"/>',
  Community:
    '<path d="M0 23L-23 0C-36 -24 -7 -28 0 -12C7 -28 36 -24 23 0Z" fill="currentColor"/>',
};
export const icon = (k) =>
  svg(
    "-36 -36 72 72",
    `<g stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</g>`
  );
export const landscape = () => {
  const ridge = (y, h, c, seed) =>
    `<path fill="${c}" d="M0 1100 ${repeat(161, (i) => "L" + 10 * i + " " + (y - h * (0.6 * Math.abs(Math.sin(i * 0.053 + seed)) + 0.24 * Math.sin(i * 0.128 + seed) + 0.1 * Math.sin(i * 0.608) + 0.05 * Math.sin(i * 3.7))))}V1100Z"/>`;
  const trees = (x, dir) =>
    repeat(
      105,
      (i) =>
        `<use href="#fir" transform="translate(${x + dir * i * 5} ${833 - i * 0.4}) scale(${((0.4 + Math.abs(Math.cos(i * 21.3))) * (110 - i)) / 56})"/>`
    );
  return svg(
    "0 0 1600 1000",
    `<defs><linearGradient id="air" x2="0" y2="1"><stop stop-color="var(--zenith)"/><stop offset=".55" stop-color="var(--dusk)"/><stop offset=".72" stop-color="#ffae70"/></linearGradient><linearGradient id="water" x2="0" y2="1"><stop stop-color="#f6c089"/><stop offset="1" stop-color="#225460"/></linearGradient><path id="fir" d="M0 0L-22 0 -13 -13 -21 -12 -10 -30 -18 -26 -9 -44 -14 -40 -6 -60 -11 -57 0 -103 11 -57 6 -60 14 -40 9 -44 18 -26 10 -30 21 -12 13 -13 22 0Z"/></defs>
 <rect width="1600" height="1000" fill="url(#air)"/>
 ${repeat(90, (i) => `<circle cx="${(i * 291) % 1600}" cy="${(i * 621) % 440}" r="${(i % 3) * 0.6 + 0.45}" fill="#fff" opacity=".65"/>`)}
 <circle cx="800" cy="565" r="155" fill="var(--sun,#ffdc92)"/>
 ${repeat(12, (i) => `<ellipse cx="${(i * 331) % 1600}" cy="${400 + i * 19}" rx="${80 + i * 10}" ry="2" fill="#ffdbad" opacity=".55"/>`)}
 ${ridge(720, 215, "#ae6962", 1.1)}
 <path d="M170 720L459 569 500 565 608 502 654 497 732 459 771 463 808 441 856 451 874 470 923 483 989 543 1125 587 1370 720" fill="#714d62"/>
 <path fill="#ffd29d" d="M500 565L608 502 654 497 732 459 771 463 808 441 856 451 874 470 923 483 989 543 918 501 967 569 881 489 840 472 858 505 828 484 844 521 800 465 758 514 782 470 724 497 671 546 701 500 621 525 641 511Z"/>
 ${ridge(774, 185, "#453c55", 0.3)}${ridge(795, 193, "#224251", 2.3)}
 <path d="M0 750H1600V1000H0Z" fill="url(#water)"/>
 ${repeat(120, (i) => `<path d="M${(i * 721) % 1560} ${755 + i * 2}h${(i % 10) * 12 + 10}" stroke="#fff3cc" opacity=".48"/>`)}
 <g fill="#102e38">${trees(0, 1)}${trees(1600, -1)}<path d="M0 792L620 796 400 822 520 849 0 931ZM1600 790L980 796 1299 826 1128 848 1600 910Z"/></g>
 <path fill="#091f29" d="M0 845Q362 848 630 1000H0ZM1600 845Q1238 848 970 1000H1600Z"/>`,
    "panorama"
  ).replace("<svg ", '<svg preserveAspectRatio="xMidYMid slice" ');
};
const ink = "#183e34",
  red = "#d54b2c",
  cream = "#fff6dd";
function print(body) {
  return svg(
    "-140 -105 280 210",
    `<g stroke="${ink}" fill="${cream}" stroke-width="3" stroke-linejoin="round">${body}</g>`,
    "print"
  );
}
export function plate(k) {
  switch (k) {
    case "Golf":
      return print(
        `<ellipse cy="80" rx="93" ry="8" fill="${ink}"/><path d="M-23 24L-5 80H5L23 24" fill="${red}"/><circle cy="-22" r="67"/>${repeat(
          9,
          (i) =>
            repeat(10, (j) => {
              let x = (j - 5) * 13 + (i % 2) * 7,
                y = (i - 4) * 13;
              return x * x + y * y < 3600
                ? `<path d="M${x - 4} ${y - 22}q4 8 8 0" opacity="${0.5 + y / 180 + x / 250}"/>`
                : "";
            })
        )}`
      );
    case "Garage":
      return print(
        `<g transform="rotate(-32)"><path fill="#b3c9ba" d="M-66 -15Q-96 -45 -120 -14H-90L-83 0 -90 14H-120Q-99 46 -66 15H65Q98 48 120 14H92L84 0 92 -14H120Q98 -48 65 -15Z"/><path d="M-60 0H60" stroke-width="11"/><path d="M-60 -2H60" stroke="#f6e5b9" stroke-width="3"/></g>`
      );
    case "Bookshelf":
      return print(
        repeat(
          4,
          (i) =>
            `<g transform="translate(${i % 2 ? 7 : -6} ${52 - 36 * i}) rotate(${i === 3 ? -7 : i * 2})"><rect x="-87" y="-18" width="176" height="36" rx="7" fill="${[ink, "#e6af50", red, "#70968c"][i]}"/><path d="M-70 -17V17M-63 -17V17M65 -17V17M-40 0H36" stroke="${cream}"/></g>`
        )
      );
    case "Fragrances":
      return print(
        `<rect x="-24" y="-88" width="48" height="31" fill="${ink}"/><rect x="-17" y="-56" width="34" height="18"/><rect x="-57" y="-39" width="114" height="124" rx="12"/><rect x="-49" y="-23" width="98" height="97" rx="7" fill="#db8236"/><path d="M0 -38V64M-43 -17V67"/><rect x="-36" y="-8" width="72" height="63"/><g transform="translate(0 23)" color="${red}">${sun}</g>`
      );
    case "Soccer":
      return print(
        `<circle r="83"/>${repeat(5, (i) => `<path transform="rotate(${i * 72})" fill="${ink}" d="M0 -30V-56L-25 -70 -20 -80H20L25 -70 0 -56 M-25 -70L-46 -62"/>`)}<path fill="${ink}" d="M0 -32L31 -10 19 26H-19L-31 -10Z"/>`
      );
    case "Clock":
      return print(
        `<circle r="80" fill="#96bbbe"/><g transform="rotate(-21)"><ellipse rx="40" ry="80"/><ellipse rx="12" ry="80"/><path d="M-80 0H80M-68 -40H68M-68 40H68"/></g><g transform="translate(48 -35) scale(3)" color="${red}">${plane}</g>`
      );
    case "Terminal":
      return print(
        `<rect x="-87" y="-84" width="174" height="139" rx="10" fill="#e3b455"/><rect x="-74" y="-68" width="148" height="97" rx="12" fill="${ink}"/><path d="M-46 -40L-27 -20 -46 0M-17 0H13" stroke="${cream}" stroke-width="7" fill="none"/><path d="M-85 58H85L108 84H-108Z"/><path d="M-68 70H68" stroke-width="10" stroke-dasharray="8 4"/>`
      );
    default:
      return print(
        `<path d="M0 82L-79 6C-137 -68 -32 -118 0 -45C42 -119 134 -64 79 6Z" fill="${red}"/><path d="M-53 -33Q-40 -50 -30 -30" stroke="${cream}" stroke-width="5"/>`
      );
  }
}

// Original skyline, inspired by stepped towers, the sail and the desert.
export function desert() {
  const blocks = (count, base, color, seed) =>
    repeat(count, (i) => {
      const w = 1600 / count,
        x = i * w,
        y = base - 35 - 115 * Math.abs(Math.sin(i * seed));
      return `<g transform="translate(${x} ${y})"><path fill="${color}" d="M0 220V12L${w * 0.65} 0V220Z"/>${repeat(7, (j) => `<path stroke="#ffc887" opacity=".38" stroke-width="2" d="M5 ${20 + j * 12}h${w * 0.35}"/>`)}</g>`;
    });
  return svg(
    "0 0 1600 1000",
    `<defs><linearGradient id="dubai-air" x2="0" y2="1"><stop stop-color="var(--zenith)"/><stop offset=".65" stop-color="var(--sand,#ffb269)"/></linearGradient></defs>
 <rect width="1600" height="1000" fill="url(#dubai-air)"/>
 ${repeat(70, (i) => `<circle cx="${(i * 543) % 1600}" cy="${(i * 143) % 480}" r="1.6" fill="#fff" opacity=".5"/>`)}
 <circle cx="730" cy="588" r="155" fill="var(--sun,#ffdf98)"/>
 <g class="breeze">${repeat(12, (i) => `<path stroke="#ffebbd" opacity=".52" d="M${(i * 361) % 1500} ${390 + i * 22}h${70 + (i % 4) * 55}"/>`)}</g>
 ${blocks(39, 710, "#bb6660", 1.43)}
 <g fill="#64394b">
 <path d="M790 742V602H806V542H814V491H823V446H831V402H836L839 334L843 402H848V467H856V516H865V577H875V622H888V742Z"/>
 <path d="M838 410V720M826 493V710M851 527V701M816 565V695M864 600V688" stroke="#f6ac76" stroke-width="3"/>
 <path d="M540 680Q624 600 559 494Q599 529 614 681Z"/><path d="M567 519Q606 575 590 673M571 539L609 673M563 570H625" stroke="#ffd890" stroke-width="5"/>
 <path d="M1004 706V526L1049 485V522H1028V559H1049V706M1054 706V516L1098 551V706Z"/>
 </g>${blocks(55, 772, "#7b4046", 0.65)}
 <path fill="#de8250" d="M0 648Q280 735 585 712T1135 730Q1380 745 1600 647V1000H0Z"/>
 <path fill="#ffbe79" d="M0 842Q242 688 572 766T1070 804Q1418 682 1600 784V1000H0Z"/>
 <path fill="#b35335" d="M0 842Q251 709 566 766T1122 835Q1418 722 1600 784V1000H0Z"/>
 <path fill="#682f3e" d="M0 817Q407 798 808 927Q1359 736 1600 838V1000H0Z"/>
 <path fill="#342134" d="M0 862Q620 1107 1600 845V1000H0Z"/>`,
    "panorama dunes"
  ).replace("<svg ", '<svg preserveAspectRatio="xMidYMid slice" ');
}
export const scenes = [
  [
    "01",
    "Dubai",
    "Learning to tell a story",
    "I grew up in Dubai and studied mass communication and journalism at MODUL University Dubai. My subjects included media ethics, digital strategy and storytelling.",
    "/about",
  ],
  [
    "02",
    "Expo 2020 Dubai",
    "Behind the welcome",
    "I conducted more than 130 candidate interviews in workforce operations. Later, I worked with protocol and guest services to support over 50 international delegations.",
    "/operations/international-protocol-guest-operations",
  ],
  [
    "03",
    "Washington",
    "A new field of study",
    "After moving to Washington, I studied software development at Green River College. Alongside IT support and software work, I coordinated campus events for more than 3,500 participants.",
    "/operations/campus-program-event-delivery",
  ],
  [
    "04",
    "PACCAR Parts",
    "Finding the right answer",
    "As an IT Operations intern I built an AI retrieval tool for enterprise information. Information lookup time fell by 30%.",
    "/experience",
  ],
  [
    "05",
    "Spotify",
    "Behind the interface",
    "My backend engineering internship involved six REST endpoints and more than 25 tests. I optimized SQL queries, reducing query latency by 20%.",
    "/experience",
  ],
  [
    "06",
    "Green River College · 2026",
    "The other side of the stage",
    "I graduated in June 2026 with a Bachelor of Applied Science in Software Development. I was also a commencement speaker.",
    "/about#recognition",
  ],
];
export function vista(id) {
  return `${landscape()
    .replaceAll("air", "sceneAir" + id)
    .replaceAll("water", "sceneWater" + id)
    .replaceAll(
      "fir",
      "sceneFir" + id
    )}${desert().replaceAll("dubai-air", "journeyAir" + id)}
 ${svg("0 0 800 260", '<path d="M70 175Q400 -85 730 175" stroke="white" opacity=".7" stroke-width="2" stroke-dasharray="6 7"/><path class="trail" d="M70 175Q400 -85 730 175" stroke="#ff693a" stroke-width="4" pathLength="100"/><g class="paper-plane">' + plane + "</g>", "skyway")}
`;
}
export function film() {
  return `<div class="film"><div class="vista">${vista("panel")}<div class="filmstrip">${scenes.map(([num, label], i) => `<button aria-label="${num} ${label}" data-scene="${i}">${num}</button>`).join("")}</div></div>
 <div class="story"><div class="narration" aria-live="polite" aria-atomic="true"></div><div class="turn"><button aria-label="Previous chapter">←</button><button aria-label="Next chapter">→</button></div></div></div>`;
}
export function directFilm(container) {
  const reel = container.querySelector(".film"),
    buttons = [...reel.querySelectorAll("[data-scene]")],
    caption = reel.querySelector(".narration");
  let index = 0;
  function choose(i) {
    index = (i + scenes.length) % scenes.length;
    const [num, place, title, copy, url] = scenes[index],
      t = [0, 0.2, 0.52, 0.71, 0.85, 1][index];
    reel.style.setProperty("--wipe", [0, 17, 63, 80, 93, 100][index] + "%");
    reel.querySelector(".paper-plane").style.transform =
      `translate(${70 + 660 * t}px, ${175 - 520 * t * (1 - t)}px) rotate(${t * 70 + 1}deg)`;
    reel.querySelector(".trail").style.strokeDashoffset = 100 - 100 * t;
    buttons.forEach((button, j) =>
      button.setAttribute("aria-pressed", j === index)
    );
    caption.innerHTML = `<div class="eyebrow">${num} / ${place}</div><h3>${title}</h3><p>${copy}</p><a href="${url}">Read more ↗</a>`;
  }
  buttons.forEach((btn, i) => (btn.onclick = () => choose(i)));
  reel.querySelector(".turn button").onclick = () => choose(index - 1);
  reel.querySelector(".turn button:last-child").onclick = () =>
    choose(index + 1);
  choose(0);
}
