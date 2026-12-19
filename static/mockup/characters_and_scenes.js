/* F88 Risk OS — 11 Expressive 60fps Langlang Vector Characters, 10 Distinct Film Chapters, Time-of-Day & Holiday Engine (100% Vietnamese Clean) */

let svgUid = 0;
export function scopeSvgIds(svgStr) {
  if (!svgStr || svgStr.indexOf('id="') < 0) return svgStr;
  const suffix = "__ros" + (++svgUid);
  const ids = {};
  const out = svgStr.replace(/\bid="([^"]+)"/g, (_, id) => {
    ids[id] = id + suffix;
    return 'id="' + ids[id] + '"';
  });
  return out
    .replace(/url\(#([^)]+)\)/g, (m, id) => (ids[id] ? "url(#" + ids[id] + ")" : m))
    .replace(/((?:xlink:)?href=")#([^"]+)"/g, (m, pfx, id) => (ids[id] ? pfx + "#" + ids[id] + '"' : m));
}

export function escHtml(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const INK = 'stroke="#261F1B" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"';
const INK2 = 'stroke="#261F1B" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"';
const INKF = 'stroke="#261F1B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"';
const FONT = "Nunito, 'Be Vietnam Pro', sans-serif";
const wrapSvg = (w, h, inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" height="100%" overflow="visible">${inner}</svg>`;

/* ==================== TIME-OF-DAY & HOLIDAY / FESTIVAL METADATA ==================== */
export const TIME_OF_DAY_META = {
  morning: { id: "morning", label: "Buổi sáng", short: "Sáng · Bình minh", range: "05:00–10:59" },
  noon: { id: "noon", label: "Buổi trưa", short: "Trưa · Nắng rực", range: "11:00–13:59" },
  afternoon: { id: "afternoon", label: "Buổi chiều", short: "Chiều · Hoàng hôn", range: "14:00–17:59" },
  night: { id: "night", label: "Buổi tối", short: "Tối · Đêm trăng sao", range: "18:00–04:59" },
};

export const HOLIDAY_META = {
  normal: { id: "normal", label: "Ngày thường", short: "Thường ngày", badge: "" },
  xmas_yearend: { id: "xmas_yearend", label: "Giáng Sinh & Cuối năm", short: "Giáng Sinh", badge: "Giáng Sinh & Chốt năm" },
  tet: { id: "tet", label: "Tết Nguyên Đán", short: "Tết Xuân", badge: "Mừng Xuân Mới" },
  midautumn: { id: "midautumn", label: "Tết Trung Thu", short: "Trung Thu", badge: "Đêm Hội Trăng Rằm" },
  national: { id: "national", label: "Ngày lễ lớn", short: "Ngày lễ lớn", badge: "Mừng Ngày Lễ Lớn" },
  closing_day: { id: "closing_day", label: "Hội Đầu tháng", short: "Đầu tháng", badge: "Hội Chốt Kỳ Đầu Tháng" },
};

export const SCENE_ORDER = [
  "command_patrol",
  "reporting_pavilion",
  "monthly_cauldron",
  "knowledge_banyan",
  "fc_pilgrimage",
  "dispatch_cliff",
  "debate_arena",
  "git_relay",
  "ai_magic",
  "bg_watch",
];

export function detectTimeOfDay(date = new Date()) {
  const h = date.getHours();
  if (h >= 5 && h < 11) return "morning";
  if (h >= 11 && h < 14) return "noon";
  if (h >= 14 && h < 18) return "afternoon";
  return "night";
}

export function detectHoliday(date = new Date()) {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  if (m === 12 && d >= 15) return "xmas_yearend";
  if ((m === 1 && d <= 5) || (m === 1 && d >= 15) || (m === 2 && d <= 20)) return "tet";
  if ((m === 9 && d >= 10) || (m === 10 && d <= 5)) return "midautumn";
  if ((m === 4 && d >= 28) || (m === 5 && d <= 2) || (m === 8 && d >= 30) || (m === 9 && d <= 3)) return "national";
  if (d >= 1 && d <= 5) return "closing_day";
  return "normal";
}

/* ==================== EXPRESSIVE EMOTE HELPER ==================== */
function emoteBadge(kind, x, y) {
  if (!kind) return "";
  if (kind === "spark") {
    return `<g class="emote-bounce" transform="translate(${x},${y})">
      <path d="M0,-7 L1.8,-1.8 L7,0 L1.8,1.8 L0,7 L-1.8,1.8 L-7,0 L-1.8,-1.8 Z" fill="#FFE066" stroke="#B87A14" stroke-width="1"/>
    </g>`;
  }
  if (kind === "sweat") {
    return `<g class="emote-bounce" transform="translate(${x},${y})">
      <path d="M0,-6 C3,-1 4.5,2 4.5,4.2 C4.5,6.8 2.5,8.5 0,8.5 C-2.5,8.5 -4.5,6.8 -4.5,4.2 C-4.5,2 -3,-1 0,-6 Z" fill="#9CE5FF" stroke="#2D6D8C" stroke-width="1.1"/>
      <circle cx="-1.3" cy="3.2" r="1.1" fill="#FFFFFF"/>
    </g>`;
  }
  if (kind === "music") {
    return `<g class="emote-bounce" transform="translate(${x},${y})">
      <path d="M-2,4 V-5 L6,-7 V2" fill="none" stroke="#DC5E32" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="-4" cy="4.2" r="2.4" fill="#DC5E32"/><circle cx="4" cy="2.2" r="2.4" fill="#DC5E32"/>
    </g>`;
  }
  if (kind === "heart") {
    return `<g class="emote-bounce" transform="translate(${x},${y})">
      <path d="M0,5 C-7,0 -7,-6 -3,-6 C-1,-6 0,-4 0,-3 C0,-4 1,-6 3,-6 C7,-6 7,0 0,5 Z" fill="#E85A5A" stroke="#8C2222" stroke-width="1"/>
    </g>`;
  }
  return "";
}

/* ==================== 1. TIỂU TRƯ YÊU (STAND + RUN / FAN / PAINT / DRUM) ==================== */
function boarDefs(p) {
  return `<defs>
    <linearGradient id="${p}-fur" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#BC8960"/><stop offset="55%" stop-color="#9B6A45"/><stop offset="100%" stop-color="#764D30"/></linearGradient>
    <linearGradient id="${p}-pants" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#54A87E"/><stop offset="100%" stop-color="#2C6248"/></linearGradient>
    <linearGradient id="${p}-gourd" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F7DF84"/><stop offset="100%" stop-color="#D1A23A"/></linearGradient>
  </defs>`;
}

function boarFace(cx, cy, delay, mood = "normal") {
  const d = delay ? ` style="animation-delay:${delay}s"` : "";
  let eyes = `
    <g class="rig-blink"${d}>
      <circle cx="${cx - 6}" cy="${cy - 6}" r="3.7" fill="#EFE65E" ${INKF}/><circle cx="${cx - 5.6}" cy="${cy - 5.8}" r="1.25" fill="#1E1915"/><circle cx="${cx - 6.7}" cy="${cy - 6.9}" r=".65" fill="#FFFFFF"/>
      <circle cx="${cx + 6}" cy="${cy - 6}" r="3.7" fill="#EFE65E" ${INKF}/><circle cx="${cx + 6.4}" cy="${cy - 5.8}" r="1.25" fill="#1E1915"/><circle cx="${cx + 5.3}" cy="${cy - 6.9}" r=".65" fill="#FFFFFF"/>
    </g>`;
  let brows = "";
  let mouth = `<path d="M${cx - 8},${cy + 6.5} Q${cx},${cy + 8.6} ${cx + 8},${cy + 6.5}" fill="none" stroke="#261F1B" stroke-width="1.4" stroke-linecap="round"/>`;

  if (mood === "cheer") {
    eyes = `<path d="M${cx - 9.5},${cy - 5} Q${cx - 6},${cy - 9.5} ${cx - 2.5},${cy - 5} M${cx + 2.5},${cy - 5} Q${cx + 6},${cy - 9.5} ${cx + 9.5},${cy - 5}" fill="none" stroke="#261F1B" stroke-width="2" stroke-linecap="round"/>`;
    mouth = `<path d="M${cx - 6.5},${cy + 6.2} Q${cx},${cy + 12} ${cx + 6.5},${cy + 6.2} Z" fill="#C64B3B" ${INKF}/>`;
  } else if (mood === "focused") {
    brows = `<path d="M${cx - 10},${cy - 11} L${cx - 2.5},${cy - 8.5} M${cx + 10},${cy - 11} L${cx + 2.5},${cy - 8.5}" stroke="#261F1B" stroke-width="1.8" stroke-linecap="round"/>`;
    mouth = `<path d="M${cx - 6},${cy + 7.5} Q${cx},${cy + 5.8} ${cx + 6},${cy + 7.5}" fill="none" stroke="#261F1B" stroke-width="1.5" stroke-linecap="round"/>`;
  } else if (mood === "surprised") {
    eyes = `
      <circle cx="${cx - 6}" cy="${cy - 6}" r="4.3" fill="#FFF9D2" ${INKF}/><circle cx="${cx - 6}" cy="${cy - 6}" r="1.5" fill="#1E1915"/>
      <circle cx="${cx + 6}" cy="${cy - 6}" r="4.3" fill="#FFF9D2" ${INKF}/><circle cx="${cx + 6}" cy="${cy - 6}" r="1.5" fill="#1E1915"/>`;
    mouth = `<ellipse cx="${cx}" cy="${cy + 8.5}" rx="3.4" ry="2.8" fill="#8C2F23" ${INKF}/>`;
  }

  return `
    <g transform="translate(${cx - 10},${cy - 18})"><g class="rig-ear-l">
      <path d="M-4,4 L-2,-11.5 L6,2 Z" fill="#9C6C48" ${INK2}/><path d="M-2,2 L-1,-7.2 L3,1 Z" fill="#D48B76"/>
    </g></g>
    <g transform="translate(${cx + 10},${cy - 18})"><g class="rig-ear-r">
      <path d="M-6,2 L2,-11.5 L4,4 Z" fill="#9C6C48" ${INK2}/><path d="M-3,1 L1,-7.2 L2,2 Z" fill="#D48B76"/>
    </g></g>
    <!-- Fluffy forehead tuft -->
    <path d="M${cx - 5},${cy - 16} L${cx - 2},${cy - 21} L${cx + 1},${cy - 16} L${cx + 4},${cy - 20} L${cx + 6},${cy - 15}" fill="#764D30" ${INKF}/>
    ${eyes}${brows}
    <!-- Rosy cheeks -->
    <ellipse cx="${cx - 11}" cy="${cy + 1}" rx="3.2" ry="1.8" fill="#E68674" opacity=".55"/>
    <ellipse cx="${cx + 11}" cy="${cy + 1}" rx="3.2" ry="1.8" fill="#E68674" opacity=".55"/>
    <!-- Curved ivory tusks -->
    <path d="M${cx - 13},${cy + 6} C${cx - 18},${cy + 5} ${cx - 21},${cy - 1} ${cx - 19},${cy - 5} C${cx - 17},${cy - 1} ${cx - 14},${cy + 2} ${cx - 9},${cy + 3} Z" fill="#F8F5EA" ${INKF}/>
    <path d="M${cx + 13},${cy + 6} C${cx + 18},${cy + 5} ${cx + 21},${cy - 1} ${cx + 19},${cy - 5} C${cx + 17},${cy - 1} ${cx + 14},${cy + 2} ${cx + 9},${cy + 3} Z" fill="#F8F5EA" ${INKF}/>
    <!-- Snout -->
    <ellipse cx="${cx}" cy="${cy + 2}" rx="5.8" ry="4.2" fill="#E4917A" ${INKF}/>
    <ellipse cx="${cx - 2}" cy="${cy + 2.2}" rx="1.15" ry="1.8" fill="#3B211A"/><ellipse cx="${cx + 2}" cy="${cy + 2.2}" rx="1.15" ry="1.8" fill="#3B211A"/>
    ${mouth}`;
}

export function buildBoarInner(p = "b", mood = "normal") {
  return `
    ${boarDefs(p)}
    <ellipse class="rig-shadow" cx="54" cy="90" rx="22" ry="3.8" fill="#2A441A" opacity=".30"/>
    <g class="rig-idle-body">
      <g transform="translate(71,52) rotate(22)">
        <path d="M0,-8 C3,-8 4,-4 2.5,-1 C5,1 6,5 4,8 C2,10 -2,10 -4,8 C-6,5 -5,1 -2.5,-1 C-4,-4 -3,-8 0,-8 Z" fill="url(#${p}-gourd)" ${INK2}/>
        <path d="M-2.5,-1 H2.5" stroke="#9C4835" stroke-width="1.6"/>
      </g>
      <path d="M40,62 H68 L72,85 H59 L55,74 L51,85 H39 Z" fill="url(#${p}-pants)" ${INK}/>
      <ellipse cx="45" cy="87" rx="5.8" ry="2.8" fill="#2C2520" ${INKF}/><ellipse cx="65" cy="87" rx="5.8" ry="2.8" fill="#2C2520" ${INKF}/>
      <g class="rig-idle-arm" style="transform-origin:38% 55%">
        <path d="M11,11 L15,90" fill="none" stroke="#261F1B" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M11,11 L15,90" fill="none" stroke="#7A5B3E" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M2,13 L15,10 L14,13 L11,18 M8,12 L6,18 M5,13 L3,18" fill="none" stroke="#261F1B" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M40,51 L15,52 C12,52 12,57 15,57 L40,57 Z" fill="url(#${p}-fur)" ${INK}/>
        <circle cx="14" cy="54.5" r="3.4" fill="#A6744E" ${INK2}/>
      </g>
      <path d="M39,24 C39,14 69,14 69,24 L70,63 C60,66 48,66 38,63 Z" fill="url(#${p}-fur)" ${INK}/>
      <path d="M44,50 L68,61" stroke="#3B291E" stroke-width="2" stroke-linecap="round"/>
      <path d="M37,48 Q54,56 71,48 Q64,56 54,57 Q44,56 37,48 Z" fill="#328273" ${INK2}/>
      <path d="M51,55 L46,62 L51,61 L54,56 L57,62 L61,60 L56,55 Z" fill="#328273" ${INK2}/>
      <path d="M38,62 Q54,66 70,62" fill="none" stroke="#9C4835" stroke-width="3.2" stroke-linecap="round"/>
      <g class="rig-head" style="transform-origin:57% 36%">${boarFace(54, 34, -0.5, mood)}</g>
    </g>`;
}
export const buildBoarStand = (p = "bs") => scopeSvgIds(wrapSvg(94, 94, buildBoarInner(p)));

export function buildBoarActionInner(p = "ba", action = "run", mood = "cheer") {
  if (action === "run") {
    return `
      ${boarDefs(p)}
      <ellipse class="rig-walk-shd" cx="56" cy="90" rx="22" ry="3.8" fill="#2A441A" opacity=".30"/>
      <g class="rig-leg-b"><path d="M56,63 L61,84 H71 L66,63 Z" fill="#2A5E45" ${INK}/><ellipse cx="66" cy="87" rx="6" ry="3" fill="#2B2622" ${INK2}/></g>
      <g class="rig-leg-a"><path d="M44,63 L39,84 H49 L54,63 Z" fill="url(#${p}-pants)" ${INK}/><ellipse cx="43" cy="87" rx="6" ry="3" fill="#35302B" ${INK2}/></g>
      <g class="rig-walk-body">
        <g transform="translate(74,52) rotate(18)"><g class="rig-sway" style="--ox:50%;--oy:10%;animation-duration:.9s">
          <path d="M0,-8 C3,-8 4,-4 2.5,-1 C5,1 6,5 4,8 C2,10 -2,10 -4,8 C-6,5 -5,1 -2.5,-1 C-4,-4 -3,-8 0,-8 Z" fill="url(#${p}-gourd)" ${INK2}/>
          <path d="M-2.5,-1 H2.5" stroke="#9C4835" stroke-width="1.5"/>
        </g></g>
        <path d="M41,23 C41,14 69,14 69,24 L70,64 C60,67 48,67 39,64 Z" fill="url(#${p}-fur)" ${INK}/>
        <path d="M39,48 Q55,55 70,48 Q64,56 54,56 Q44,56 39,48 Z" fill="#328273" ${INK2}/>
        <g transform="translate(68,49)"><g class="rig-sway" style="--ox:10%;--oy:40%;animation-duration:.75s"><path d="M0,0 L13,-4 L10,4 L0,4 Z" fill="#328273" ${INKF}/></g></g>
        <path d="M39,63 Q55,67 70,63" fill="none" stroke="#9C4835" stroke-width="3.2" stroke-linecap="round"/>
        <g class="rig-head" style="transform-origin:52% 36%">${boarFace(53, 34, -1.3, mood)}</g>
        <g class="rig-arm-a" style="transform-origin:48% 55%">
          <g transform="translate(52,47) rotate(-18)">
            <path d="M-38,0 L36,0" stroke="#261F1B" stroke-width="4.2" stroke-linecap="round"/>
            <path d="M-38,0 L36,0" stroke="#7A5B3E" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M-40,-8 L-36,5 M-40,-7 L-45,-4 M-39,-3 L-44,0 M-38,1 L-43,4" fill="none" stroke="#261F1B" stroke-width="2.2" stroke-linecap="round"/>
          </g>
          <path d="M51,54 C44,57 38,55 37,50 L43,49 C45,51 48,52 52,51 Z" fill="url(#${p}-fur)" ${INK2}/>
          <circle cx="40" cy="51" r="3.4" fill="#9C6C48" ${INK2}/>
        </g>
      </g>
      ${emoteBadge("music", 78, 16)}`;
  }

  if (action === "fan") {
    return `
      ${boarDefs(p)}
      <ellipse class="rig-shadow" cx="54" cy="90" rx="22" ry="3.8" fill="#2A441A" opacity=".30"/>
      <g class="rig-walk-body" style="animation-duration:.9s">
        <path d="M40,62 H68 L72,85 H59 L55,74 L51,85 H39 Z" fill="url(#${p}-pants)" ${INK}/>
        <path d="M39,24 C39,14 69,14 69,24 L70,63 C60,66 48,66 38,63 Z" fill="url(#${p}-fur)" ${INK}/>
        <path d="M37,48 Q54,56 71,48 Q64,56 54,57 Q44,56 37,48 Z" fill="#328273" ${INK2}/>
        <path d="M38,62 Q54,66 70,62" fill="none" stroke="#9C4835" stroke-width="3.2" stroke-linecap="round"/>
        <g class="rig-head" style="transform-origin:54% 36%">${boarFace(54, 34, -0.7, mood || "focused")}</g>
        <!-- Rapid Palm-Leaf Fanning Arm -->
        <g transform="translate(68,54)"><g class="rig-fan-rapid">
          <path d="M-2,0 L20,-6" stroke="#261F1B" stroke-width="4" stroke-linecap="round"/>
          <path d="M-2,0 L20,-6" stroke="#9B6A45" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M18,-6 C26,-26 42,-22 44,-6 C45,9 28,12 18,-6 Z" fill="#63A864" ${INK2}/>
          <path d="M18,-6 L39,-7 M24,-10 L36,-15 M24,-3 L36,2" stroke="#2F6638" stroke-width="1.3"/>
        </g></g>
      </g>
      ${emoteBadge("sweat", 31, 18)}`;
  }

  if (action === "paint") {
    return `
      ${boarDefs(p)}
      <ellipse class="rig-shadow" cx="54" cy="90" rx="22" ry="3.8" fill="#2A441A" opacity=".30"/>
      <g class="rig-idle-body">
        <path d="M40,62 H68 L72,85 H59 L55,74 L51,85 H39 Z" fill="url(#${p}-pants)" ${INK}/>
        <path d="M39,24 C39,14 69,14 69,24 L70,63 C60,66 48,66 38,63 Z" fill="url(#${p}-fur)" ${INK}/>
        <path d="M37,48 Q54,56 71,48 Q64,56 54,57 Q44,56 37,48 Z" fill="#328273" ${INK2}/>
        <path d="M38,62 Q54,66 70,62" fill="none" stroke="#9C4835" stroke-width="3.2" stroke-linecap="round"/>
        <g class="rig-head" style="transform-origin:54% 36%">${boarFace(54, 34, -0.4, mood || "cheer")}</g>
        <!-- Giant Calligraphy Brush Painting Charts -->
        <g transform="translate(67,52)"><g class="rig-brush-paint">
          <path d="M-2,2 L16,-8" stroke="#9B6A45" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M12,-14 L36,-28" stroke="#261F1B" stroke-width="4.4" stroke-linecap="round"/>
          <path d="M12,-14 L36,-28" stroke="#B68246" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M34,-27 C40,-33 48,-31 46,-23 C41,-20 35,-22 34,-27 Z" fill="#262220" ${INKF}/>
          <circle cx="44" cy="-26" r="2.2" fill="#E85A42"/>
        </g></g>
      </g>
      ${emoteBadge("spark", 78, 12)}`;
  }

  /* action === "drum" — Beating War Drum with twin sticks */
  return `
    ${boarDefs(p)}
    <ellipse class="rig-shadow" cx="54" cy="90" rx="22" ry="3.8" fill="#2A441A" opacity=".30"/>
    <g class="rig-walk-body" style="animation-duration:.7s">
      <path d="M40,62 H68 L72,85 H59 L55,74 L51,85 H39 Z" fill="url(#${p}-pants)" ${INK}/>
      <path d="M39,24 C39,14 69,14 69,24 L70,63 C60,66 48,66 38,63 Z" fill="url(#${p}-fur)" ${INK}/>
      <path d="M37,48 Q54,56 71,48 Q64,56 54,57 Q44,56 37,48 Z" fill="#328273" ${INK2}/>
      <path d="M38,62 Q54,66 70,62" fill="none" stroke="#9C4835" stroke-width="3.2" stroke-linecap="round"/>
      <g class="rig-head" style="transform-origin:54% 36%">${boarFace(54, 34, -0.3, "cheer")}</g>
      <g transform="translate(38,52)"><g class="rig-drum-a">
        <path d="M0,0 L-18,-14" stroke="#7A5B3E" stroke-width="3.4" stroke-linecap="round"/>
        <circle cx="-19" cy="-15" r="4" fill="#DC5E32" ${INKF}/>
      </g></g>
      <g transform="translate(70,52)"><g class="rig-drum-b">
        <path d="M0,0 L18,-14" stroke="#7A5B3E" stroke-width="3.4" stroke-linecap="round"/>
        <circle cx="19" cy="-15" r="4" fill="#DC5E32" ${INKF}/>
      </g></g>
    </g>
    ${emoteBadge("spark", 54, 4)}`;
}

/* ==================== 2. ẾCH XANH (STAND + RIDING WHITE PONY + STAMPING SEAL) ==================== */
function frogDefs(p) {
  return `<defs>
    <linearGradient id="${p}-skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#9CB86D"/><stop offset="100%" stop-color="#64803D"/></linearGradient>
    <linearGradient id="${p}-kasaya" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E15A38"/><stop offset="100%" stop-color="#BD3C22"/></linearGradient>
    <linearGradient id="${p}-pony" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#EFF1EA"/><stop offset="65%" stop-color="#D7D9CE"/><stop offset="100%" stop-color="#B9BDB2"/></linearGradient>
  </defs>`;
}

function frogHead(p, cx, cy, delay, mood = "normal") {
  const d = delay ? ` style="animation-delay:${delay}s"` : "";
  let eyes = `<g class="rig-blink"${d}>
    <ellipse cx="-14" cy="-3.5" rx="4.8" ry="6.2" fill="#E6ECE0" ${INK2}/><ellipse cx="-15" cy="-3.2" rx="1.45" ry="2.8" fill="#1E2414"/><circle cx="-15.8" cy="-4.5" r=".7" fill="#FFFFFF"/>
    <ellipse cx="14" cy="-3.5" rx="4.8" ry="6.2" fill="#E6ECE0" ${INK2}/><ellipse cx="15" cy="-3.2" rx="1.45" ry="2.8" fill="#1E2414"/><circle cx="14.2" cy="-4.5" r=".7" fill="#FFFFFF"/>
  </g>`;
  if (mood === "serene" || mood === "cheer") {
    eyes = `
      <ellipse cx="-14" cy="-3.5" rx="4.6" ry="5.8" fill="#E6ECE0" ${INK2}/><path d="M-16.5,-3 Q-14,-6 -11.5,-3" fill="none" stroke="#1E2414" stroke-width="1.6" stroke-linecap="round"/>
      <ellipse cx="14" cy="-3.5" rx="4.6" ry="5.8" fill="#E6ECE0" ${INK2}/><path d="M11.5,-3 Q14,-6 16.5,-3" fill="none" stroke="#1E2414" stroke-width="1.6" stroke-linecap="round"/>`;
  }
  const smile = mood === "cheer"
    ? `<path d="M-11,4 Q0,9.5 11,4" fill="none" stroke="#261F1B" stroke-width="1.6" stroke-linecap="round"/>`
    : `<path d="M-14,3 C-6,-0.2 6,-0.2 14,3" fill="none" stroke="#261F1B" stroke-width="1.4" stroke-linecap="round"/>`;

  return `<g transform="translate(${cx},${cy})"><g class="rig-head">
    <path d="M-14,-4 C-18,6 -19,16 -17,23 L-12,23 C-13,15 -13,6 -10,-3 Z" fill="#C84B35" ${INKF}/>
    <path d="M14,-4 C18,6 19,16 17,23 L12,23 C13,15 13,6 10,-3 Z" fill="#C84B35" ${INKF}/>
    <path d="M-16,4 C-19,-3 -18,-13 -11,-15 C-6,-17 6,-17 11,-15 C18,-13 19,-3 16,4 C17,12 10,17 0,17 C-10,17 -17,12 -16,4 Z" fill="url(#${p}-skin)" ${INK}/>
    <path d="M-15.5,3 C-7,-1 7,-1 15.5,3 C16.5,11 10,17 0,17 C-10,17 -16.5,11 -15.5,3 Z" fill="#E5ECDA" ${INKF}/>
    <circle cx="-10" cy="6" r="2.3" fill="#E69586" opacity=".55"/><circle cx="10" cy="6" r="2.3" fill="#E69586" opacity=".55"/>
    ${eyes}${smile}
    <path d="M-13,-10 L-15,-20 L-8,-16 L-5,-23 L0,-16 L5,-23 L8,-16 L15,-20 L13,-10 Z" fill="#C84B35" ${INK2}/>
    <rect x="-13.5" y="-12.5" width="27" height="3.2" rx="1.2" fill="#E0B046" ${INKF}/>
  </g></g>`;
}

export function buildFrogInner(p = "f", mood = "normal") {
  return `
    ${frogDefs(p)}
    <ellipse class="rig-shadow" cx="39" cy="80" rx="22" ry="3.5" fill="#2A441A" opacity=".30"/>
    <g class="rig-idle-body">
      <path d="M19,44 C17,56 16,69 18,79 C30,82 48,82 60,79 C62,69 61,56 59,44 Z" fill="#C7C284" ${INK}/>
      <path d="M18,45 L28,45 L39,55 L50,45 L60,45 L62,79 L46,79 L39,57 L22,79 L16,79 Z" fill="url(#${p}-kasaya)" ${INK}/>
      <circle cx="39" cy="56" r="3" fill="#F0B85A" ${INKF}/>
      ${frogHead(p, 39, 32, -1.1, mood)}
      <path d="M36.5,51 C36,45 38,39 39.5,39 C41,39 42.5,45 42,51 C40.5,52.5 38,52.5 36.5,51 Z" fill="#85A15A" ${INK2}/>
    </g>`;
}
export const buildFrogStand = (p = "fs") => scopeSvgIds(wrapSvg(78, 84, buildFrogInner(p)));

export function buildFrogOnPonyInner(p = "fp", mood = "serene") {
  return `
    ${frogDefs(p)}
    <ellipse class="rig-walk-shd" cx="68" cy="121" rx="40" ry="5" fill="#2A441A" opacity=".30"/>
    <g transform="translate(103,72)"><g class="rig-sway" style="--ox:10%;--oy:15%;animation-duration:1.1s">
      <path d="M0,0 C11,3 17,15 15,31 L9,26 L6,33 C3,22 3,12 0,6 Z" fill="#8C8B7E" ${INK2}/>
    </g></g>
    <g class="rig-trot-b"><path d="M41,94 L38,116 H45 L48,94 Z" fill="#B9BDB2" ${INK2}/><rect x="37.5" y="114" width="8" height="3.8" rx="1" fill="#3B3530"/></g>
    <g class="rig-trot-a"><path d="M87,94 L84,116 H91 L94,94 Z" fill="#B9BDB2" ${INK2}/><rect x="83.5" y="114" width="8" height="3.8" rx="1" fill="#3B3530"/></g>
    <g class="rig-trot-a"><path d="M49,95 L47,118 H54 L56,95 Z" fill="url(#${p}-pony)" ${INK}/><rect x="46.5" y="116" width="8" height="3.8" rx="1" fill="#3B3530"/></g>
    <g class="rig-trot-b"><path d="M96,95 L99,118 H106 L103,95 Z" fill="url(#${p}-pony)" ${INK}/><rect x="98.5" y="116" width="8" height="3.8" rx="1" fill="#3B3530"/></g>
    <g class="rig-walk-body">
      <path d="M32,74 C34,60 44,56 52,67 C65,71 84,70 98,69 C108,71 110,92 98,98 C84,103 55,103 42,98 C32,94 30,84 32,74 Z" fill="url(#${p}-pony)" ${INK}/>
      <!-- Mane & Head -->
      <g transform="translate(36,64)"><g class="rig-head" style="transform-origin:75% 75%;animation-duration:1.6s">
        <path d="M-3,-13 L-9,-23 L1,-16 Z" fill="#D7D9CE" ${INK2}/><path d="M4,-14 L6,-22 L10,-15 Z" fill="#D7D9CE" ${INK2}/>
        <path d="M-6,-11 C2,-17 12,-12 11,-1 C10,7 -2,14 -14,16 C-22,16 -27,11 -26,4 C-25,-2 -14,-6 -6,-11 Z" fill="url(#${p}-pony)" ${INK}/>
        <path d="M-21,6 L-12,12" stroke="#C84B35" stroke-width="2" stroke-linecap="round"/>
        <circle cx="-8" cy="-2" r="3" fill="#FAF8F0" ${INKF}/><circle cx="-8.6" cy="-1.5" r="1.4" fill="#261F1B"/>
      </g></g>
      <!-- Golden Saddle & Billowing Cape -->
      <path d="M55,70 H92 L95,90 H52 Z" fill="#E0B046" ${INK2}/>
      <g transform="translate(88,54)"><g class="rig-sway" style="--ox:8%;--oy:25%;animation-duration:1.1s">
        <path d="M0,0 C12,2 22,12 24,22 L4,20 Z" fill="#D95232" ${INK2}/>
      </g></g>
      <path d="M56,49 C64,47 80,47 88,49 L92,82 C80,87 64,87 52,82 Z" fill="#C7C284" ${INK}/>
      <path d="M55,50 L64,50 L72,58 L81,50 L89,50 L92,82 L78,82 L72,60 L58,82 L52,82 Z" fill="url(#${p}-kasaya)" ${INK}/>
      ${frogHead(p, 72, 36, -0.8, mood)}
    </g>`;
}

export function buildFrogStampInner(p = "fst", mood = "focused") {
  return `
    ${frogDefs(p)}
    <ellipse class="rig-shadow" cx="39" cy="80" rx="22" ry="3.5" fill="#2A441A" opacity=".30"/>
    <g class="rig-idle-body">
      <path d="M19,44 C17,56 16,69 18,79 C30,82 48,82 60,79 C62,69 61,56 59,44 Z" fill="#C7C284" ${INK}/>
      <path d="M18,45 L28,45 L39,55 L50,45 L60,45 L62,79 L46,79 L39,57 L22,79 L16,79 Z" fill="url(#${p}-kasaya)" ${INK}/>
      ${frogHead(p, 39, 32, -0.9, mood)}
      <!-- Stamping Red Seal Arm -->
      <g transform="translate(56,56)"><g class="rig-stamp-arm">
        <path d="M-2,0 L16,-6" stroke="#85A15A" stroke-width="5" stroke-linecap="round"/>
        <rect x="13" y="-13" width="12" height="14" rx="2" fill="#C84328" ${INK2}/>
        <rect x="15" y="-17" width="8" height="4" rx="1" fill="#E0B046" ${INKF}/>
      </g></g>
    </g>
    ${emoteBadge("spark", 68, 22)}`;
}

/* ==================== 3. CHỒN VÀNG (STAND + WALK + ABACUS + SCROLL) ==================== */
function weaselDefs(p) {
  return `<defs>
    <linearGradient id="${p}-fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#DFCD6B"/><stop offset="100%" stop-color="#A69238"/></linearGradient>
    <linearGradient id="${p}-vest" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6A7F9B"/><stop offset="100%" stop-color="#4A5C74"/></linearGradient>
    <linearGradient id="${p}-bale" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#857D4B"/><stop offset="100%" stop-color="#655E34"/></linearGradient>
  </defs>`;
}

function weaselHead(p, cx, cy, delay, mood = "normal") {
  const d = delay ? ` style="animation-delay:${delay}s"` : "";
  const glasses = mood === "focused"
    ? `<circle cx="-6.5" cy="-1.2" r="4.8" fill="none" stroke="#E0B046" stroke-width="1.3"/><circle cx="6.5" cy="-1.2" r="4.8" fill="none" stroke="#E0B046" stroke-width="1.3"/><line x1="-1.7" y1="-1.2" x2="1.7" y2="-1.2" stroke="#E0B046" stroke-width="1.3"/>`
    : "";
  return `<g transform="translate(${cx},${cy})"><g class="rig-head">
    <path d="M-18,2 C-21,10 -14,17 0,18 C14,17 21,10 18,2 C13,8 -13,8 -18,2 Z" fill="#362E23" ${INK2}/>
    <path d="M-16,-4 C-17,-14 15,-14 16,-4 C18,3 14,12 0,13 C-14,12 -18,3 -16,-4 Z" fill="url(#${p}-fur)" ${INK}/>
    <path d="M-16,-7 C-14,-16 14,-16 16,-7 C8,-10 -8,-10 -16,-7 Z" fill="#ACAA9B" ${INK2}/>
    <g class="rig-blink"${d}>
      <ellipse cx="-6.5" cy="-1.2" rx="3.4" ry="2.6" fill="#EFF09E" ${INKF}/><ellipse cx="-6.5" cy="-1.2" rx="1.1" ry="2.1" fill="#1F1B16"/>
      <ellipse cx="6.5" cy="-1.2" rx="3.4" ry="2.6" fill="#EFF09E" ${INKF}/><ellipse cx="6.5" cy="-1.2" rx="1.1" ry="2.1" fill="#1F1B16"/>
    </g>
    ${glasses}
    <polygon points="-2.5,2.5 2.5,2.5 0,5.2" fill="#261F1B"/>
    <path d="M-14,4 L-20,3 M-14,6 L-19,7 M14,4 L20,3 M14,6 L19,7" stroke="#261F1B" stroke-width="1" stroke-linecap="round"/>
  </g></g>`;
}

export function buildWeaselInner(p = "w", mood = "normal") {
  return `
    ${weaselDefs(p)}
    <ellipse class="rig-shadow" cx="56" cy="94" rx="34" ry="4" fill="#2A441A" opacity=".30"/>
    <rect x="33" y="65" width="49" height="28" rx="5" fill="url(#${p}-bale)" ${INK}/>
    <path d="M33,74 H82 M33,84 H82 M46,65 V93 M60,65 V93 M72,65 V93" stroke="#261F1B" stroke-width="1.5"/>
    <g class="rig-idle-body">
      <path d="M34,47 C32,57 30,68 29,76 C41,80 57,80 65,75 C66,65 65,55 62,46 Z" fill="#BEC0A6" ${INK}/>
      <path d="M36,44 L45,45 L50,55 L56,43 L66,46 L63,68 L53,66 L54,53 L42,66 L35,63 Z" fill="url(#${p}-vest)" ${INK}/>
      <circle cx="39" cy="46" r="3.6" fill="#7C5230" ${INKF}/><circle cx="46" cy="49" r="3.6" fill="#7C5230" ${INKF}/><circle cx="53" cy="49" r="3.6" fill="#7C5230" ${INKF}/><circle cx="60" cy="46" r="3.6" fill="#7C5230" ${INKF}/>
      ${weaselHead(p, 47, 29, -1.8, mood)}
    </g>`;
}
export const buildWeaselStand = (p = "ws") => scopeSvgIds(wrapSvg(102, 98, buildWeaselInner(p)));

export function buildWeaselActionInner(p = "wa", action = "walk", mood = "focused") {
  if (action === "walk") {
    return `
      ${weaselDefs(p)}
      <ellipse class="rig-walk-shd" cx="56" cy="100" rx="28" ry="4" fill="#2A441A" opacity=".30"/>
      <g class="rig-leg-b"><path d="M58,74 L62,94 H70 L66,74 Z" fill="#2E2D2A" ${INK2}/></g>
      <g class="rig-leg-a"><path d="M46,74 L42,94 H50 L54,74 Z" fill="#3A3936" ${INK2}/></g>
      <g class="rig-walk-body">
        <g transform="translate(81,56) rotate(8)"><g class="rig-sway" style="--ox:15%;--oy:55%;animation-duration:.95s">
          <rect x="-14" y="-18" width="32" height="36" rx="5" fill="url(#${p}-bale)" ${INK}/>
          <path d="M-14,-6 H18 M-14,6 H18 M-3,-18 V18 M8,-18 V18" stroke="#261F1B" stroke-width="1.5"/>
        </g></g>
        <path d="M41,47 C42,42 64,42 67,48 L69,78 C59,81 47,81 39,77 Z" fill="#BEC0A6" ${INK}/>
        <path d="M43,46 L52,56 L64,46 L67,68 L41,68 Z" fill="url(#${p}-vest)" ${INK2}/>
        <circle cx="42" cy="48" r="3.4" fill="#7C5230" ${INKF}/><circle cx="49" cy="51" r="3.4" fill="#7C5230" ${INKF}/><circle cx="56" cy="51" r="3.4" fill="#7C5230" ${INKF}/><circle cx="63" cy="48" r="3.4" fill="#7C5230" ${INKF}/>
        ${weaselHead(p, 52, 31, -2.1, mood)}
      </g>`;
  }

  if (action === "abacus") {
    return `
      ${weaselDefs(p)}
      <ellipse class="rig-shadow" cx="50" cy="92" rx="28" ry="4" fill="#2A441A" opacity=".30"/>
      <g class="rig-idle-body">
        <path d="M32,48 C30,60 28,74 30,86 C42,90 58,90 68,86 C70,74 68,60 64,48 Z" fill="#BEC0A6" ${INK}/>
        <path d="M34,46 L45,48 L50,58 L56,46 L66,48 L63,70 L36,70 Z" fill="url(#${p}-vest)" ${INK}/>
        ${weaselHead(p, 49, 30, -1.3, "focused")}
        <!-- Wooden Abacus with Sliding Golden Beads -->
        <g transform="translate(10,56)">
          <rect x="0" y="0" width="44" height="28" rx="3" fill="#7A5230" ${INK2}/>
          <rect x="4" y="4" width="36" height="20" fill="#F8EED3" stroke="#261F1B" stroke-width="1"/>
          <line x1="4" y1="10" x2="40" y2="10" stroke="#7A5230" stroke-width="1.2"/>
          <line x1="4" y1="18" x2="40" y2="18" stroke="#7A5230" stroke-width="1.2"/>
          <g class="rig-abacus-slide">
            <circle cx="12" cy="10" r="3.2" fill="#E0A526" ${INKF}/><circle cx="19" cy="10" r="3.2" fill="#E0A526" ${INKF}/>
            <circle cx="28" cy="18" r="3.2" fill="#DC5E32" ${INKF}/><circle cx="35" cy="18" r="3.2" fill="#DC5E32" ${INKF}/>
          </g>
        </g>
      </g>
      ${emoteBadge("spark", 22, 40)}`;
  }

  /* action === "scroll" — Unrolling Glowing Data Scroll */
  return `
    ${weaselDefs(p)}
    <ellipse class="rig-shadow" cx="50" cy="92" rx="28" ry="4" fill="#2A441A" opacity=".30"/>
    <g class="rig-idle-body">
      <path d="M32,48 C30,60 28,74 30,86 C42,90 58,90 68,86 C70,74 68,60 64,48 Z" fill="#BEC0A6" ${INK}/>
      <path d="M34,46 L45,48 L50,58 L56,46 L66,48 L63,70 L36,70 Z" fill="url(#${p}-vest)" ${INK}/>
      ${weaselHead(p, 49, 30, -1.5, "focused")}
      <g transform="translate(8,52)" class="rig-orb">
        <rect x="0" y="0" width="46" height="32" rx="3" fill="#FFF7DE" ${INK2}/>
        <rect x="-4" y="-2" width="6" height="36" rx="2" fill="#C89B54" ${INKF}/>
        <rect x="44" y="-2" width="6" height="36" rx="2" fill="#C89B54" ${INKF}/>
        <path d="M8,10 H36 M8,17 H30 M8,24 L18,19 L27,23 L38,12" fill="none" stroke="#2D6A4F" stroke-width="1.8" stroke-linecap="round"/>
      </g>
    </g>`;
}

/* ==================== 4. KHỈ ĐỘT (STAND + MARCH + LIFT BOULDER + CHEER) ==================== */
function gorillaDefs(p) {
  return `<defs>
    <linearGradient id="${p}-fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#483F37"/><stop offset="100%" stop-color="#27211C"/></linearGradient>
    <linearGradient id="${p}-mask" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#EE793D"/><stop offset="100%" stop-color="#CF5B24"/></linearGradient>
  </defs>`;
}

function gorillaHead(p, cx, cy, delay, faceLeft = false, mood = "normal") {
  const d = delay ? ` style="animation-delay:${delay}s"` : "";
  const eyes = mood === "cheer"
    ? `<path d="M-8,-2 Q-4.8,-6 -1.6,-2 M1.6,-2 Q4.8,-6 8,-2" fill="none" stroke="#1A1614" stroke-width="2" stroke-linecap="round"/>`
    : `<g class="rig-blink"${d}>
        <circle cx="-4.8" cy="-2" r="3.4" fill="#FFFFFF" ${INKF}/><circle cx="-4.8" cy="-2" r="1.1" fill="#1A1614"/>
        <circle cx="4.8" cy="-2" r="3.4" fill="#FFFFFF" ${INKF}/><circle cx="4.8" cy="-2" r="1.1" fill="#1A1614"/>
      </g>`;
  const mouth = mood === "cheer"
    ? `<path d="M-7,6 Q0,11.5 7,6" fill="none" stroke="#2B1810" stroke-width="1.8" stroke-linecap="round"/>`
    : `<path d="M-8.5,6.8 Q0,6.2 8.5,6.8" fill="none" stroke="#2B1810" stroke-width="1.5" stroke-linecap="round"/>`;

  return `<g transform="translate(${cx},${cy}) scale(${faceLeft ? -1 : 1},1)"><g class="rig-head">
    <g transform="translate(0,-19)"><g class="rig-sway" style="--ox:50%;--oy:95%;animation-duration:1.9s">
      <path d="M-1,0 C-10,-21 -30,-22 -42,-3 C-30,-14 -14,-14 -3,1 Z" fill="#DFC97A" ${INK2}/>
      <path d="M1,0 C11,-20 31,-21 44,-4 C32,-14 15,-13 3,1 Z" fill="#DFC97A" ${INK2}/>
    </g></g>
    <path d="M-7,-17 L-5,-23 L0,-21 L5,-23 L7,-17 Z" fill="#C84328" ${INKF}/>
    <path d="M-8,-15 Q0,-19 8,-15 L7,-12 Q0,-15 -7,-12 Z" fill="#E0B046" ${INKF}/>
    <path d="M-16,-2 C-17,-14 -8,-18 0,-18 C8,-18 17,-14 16,-2 C18,6 15,15 0,17 C-15,15 -18,6 -16,-2 Z" fill="url(#${p}-fur)" ${INK}/>
    <path d="M0,-8 C-4,-13 -12,-10 -12,-3 C-12,2 -14,5 -11,8 L0,15 L11,8 C14,5 12,2 12,-3 C12,-10 4,-13 0,-8 Z" fill="url(#${p}-mask)" stroke="#E4DFD3" stroke-width="2"/>
    ${eyes}${mouth}
  </g></g>`;
}

export function buildGorillaInner(p = "g", mood = "normal") {
  return `
    ${gorillaDefs(p)}
    <ellipse class="rig-shadow" cx="58" cy="128" rx="34" ry="4.5" fill="#2A441A" opacity=".30"/>
    <g class="rig-idle-body">
      <path d="M32,104 H84 C84,115 79,123 72,124 L61,123 L58,116 L55,123 L44,124 C37,123 32,115 32,104 Z" fill="#638389" ${INK}/>
      <path d="M28,83 H88 L90,106 H26 Z" fill="#E3B548" ${INK}/>
      <path d="M18,74 C16,52 33,43 58,43 C83,43 100,52 98,74 C98,87 92,94 86,96 L30,96 C24,94 18,87 18,74 Z" fill="url(#${p}-fur)" ${INK}/>
      <path d="M30,48 C40,56 76,56 86,48 C83,59 73,63 58,63 C43,63 33,59 30,48 Z" fill="#A6A87D" ${INK2}/>
      ${gorillaHead(p, 58, 38, -0.4, false, mood)}
    </g>`;
}
export const buildGorillaStand = (p = "gs") => scopeSvgIds(wrapSvg(116, 132, buildGorillaInner(p)));

export function buildGorillaActionInner(p = "ga", action = "march", mood = "cheer") {
  if (action === "march") {
    return `
      ${gorillaDefs(p)}
      <ellipse class="rig-walk-shd" cx="64" cy="128" rx="34" ry="4.5" fill="#2A441A" opacity=".30"/>
      <g class="rig-leg-b"><path d="M68,104 L73,124 H84 L80,104 Z" fill="#466066" ${INK}/></g>
      <g class="rig-leg-a"><path d="M46,104 L42,124 H54 L58,104 Z" fill="#6D8E94" ${INK}/></g>
      <g class="rig-walk-body">
        <path d="M36,84 H92 L95,107 H34 Z" fill="#E3B548" ${INK}/>
        <path d="M32,68 C31,48 47,42 68,43 C88,44 98,55 95,74 C94,84 90,91 84,94 L40,94 C35,89 32,80 32,68 Z" fill="url(#${p}-fur)" ${INK}/>
        <path d="M38,49 Q62,59 86,50 Q78,61 60,61 Q44,61 38,49 Z" fill="#A6A87D" ${INK2}/>
        ${gorillaHead(p, 58, 39, -1.1, true, mood)}
        <g class="rig-arm-a" style="transform-origin:54% 55%">
          <g transform="translate(64,67) rotate(-20)">
            <rect x="-52" y="-4" width="104" height="8" rx="3.5" fill="#7A5B3E" ${INK}/>
            <rect x="-46" y="-4.5" width="11" height="9" rx="1.5" fill="#E0B046" ${INK2}/><rect x="33" y="-4.5" width="11" height="9" rx="1.5" fill="#E0B046" ${INK2}/>
          </g>
          <circle cx="47" cy="73" r="5.5" fill="#362F29" ${INK2}/>
        </g>
      </g>`;
  }

  if (action === "lift") {
    return `
      ${gorillaDefs(p)}
      <ellipse class="rig-shadow" cx="58" cy="128" rx="36" ry="4.5" fill="#2A441A" opacity=".32"/>
      <g class="rig-lift-bob">
        <!-- Raised Giant Arms Holding Parquet Data Boulder -->
        <path d="M24,62 C10,44 12,24 24,14 L34,20 C24,30 24,44 34,56 Z" fill="url(#${p}-fur)" ${INK}/>
        <path d="M92,62 C106,44 104,24 92,14 L82,20 C92,30 92,44 82,56 Z" fill="url(#${p}-fur)" ${INK}/>
        <g transform="translate(58,-2)">
          <path d="M-38,14 C-42,-4 -26,-16 0,-16 C26,-16 42,-4 38,14 C24,20 -24,20 -38,14 Z" fill="#5A727A" ${INK}/>
          <path d="M-22,-6 L-4,2 L18,-8" fill="none" stroke="#A6D9E8" stroke-width="2" opacity=".7"/>
          <text x="0" y="7" text-anchor="middle" font-family="${FONT}" font-size="9.5" font-weight="800" fill="#FCE99F">PARQUET 19M</text>
        </g>
        <path d="M32,104 H84 C84,115 79,123 72,124 L61,123 L58,116 L55,123 L44,124 C37,123 32,115 32,104 Z" fill="#638389" ${INK}/>
        <path d="M28,83 H88 L90,106 H26 Z" fill="#E3B548" ${INK}/>
        <path d="M18,74 C16,52 33,43 58,43 C83,43 100,52 98,74 C98,87 92,94 86,96 L30,96 C24,94 18,87 18,74 Z" fill="url(#${p}-fur)" ${INK}/>
        <path d="M30,48 C40,56 76,56 86,48 C83,59 73,63 58,63 C43,63 33,59 30,48 Z" fill="#A6A87D" ${INK2}/>
        ${gorillaHead(p, 58, 40, -0.6, false, "focused")}
      </g>
      ${emoteBadge("sweat", 98, 22)}`;
  }

  /* action === "cheer" */
  return `
    ${gorillaDefs(p)}
    <ellipse class="rig-shadow" cx="58" cy="128" rx="34" ry="4.5" fill="#2A441A" opacity=".30"/>
    <g class="rig-walk-body" style="animation-duration:1.1s">
      <path d="M24,62 C10,48 6,30 14,20 L25,26 C18,35 20,46 31,56 Z" fill="url(#${p}-fur)" ${INK}/>
      <path d="M92,62 C106,48 110,30 102,20 L91,26 C98,35 96,46 85,56 Z" fill="url(#${p}-fur)" ${INK}/>
      <path d="M32,104 H84 C84,115 79,123 72,124 L61,123 L58,116 L55,123 L44,124 C37,123 32,115 32,104 Z" fill="#638389" ${INK}/>
      <path d="M28,83 H88 L90,106 H26 Z" fill="#E3B548" ${INK}/>
      <path d="M18,74 C16,52 33,43 58,43 C83,43 100,52 98,74 C98,87 92,94 86,96 L30,96 C24,94 18,87 18,74 Z" fill="url(#${p}-fur)" ${INK}/>
      <path d="M30,48 C40,56 76,56 86,48 C83,59 73,63 58,63 C43,63 33,59 30,48 Z" fill="#A6A87D" ${INK2}/>
      ${gorillaHead(p, 58, 38, -0.3, false, "cheer")}
    </g>
    ${emoteBadge("spark", 14, 10)}${emoteBadge("spark", 102, 10)}`;
}

/* ==================== 5-11. HỒ LÔ, QUẠ ĐỐC, HỔ PHÁP SƯ, THỔ ĐỊA, CHÓ VÀNG, MẸ HEO, PHẬT TỔ ==================== */
export function buildGourdOracleRig() {
  return scopeSvgIds(wrapSvg(72, 72, `
    <defs><linearGradient id="go-b" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FCE283"/><stop offset="55%" stop-color="#E4B545"/><stop offset="100%" stop-color="#B97B1E"/></linearGradient></defs>
    <g class="rig-cloud" transform="translate(36,56)"><path d="M-24,2 C-27,-4 -19,-8 -12,-6 C-9,-12 2,-13 7,-7 C14,-11 23,-7 23,-1 C28,0 29,6 22,9 C14,12 -15,12 -24,2 Z" fill="#FBE59B" ${INK2}/></g>
    <g class="spin-cw" transform="translate(36,34)"><circle cx="0" cy="0" r="27" fill="none" stroke="#E0B046" stroke-width="1.6" stroke-dasharray="6 7"/></g>
    <g class="rig-orb">
      <path d="M32,8 H40 M36,8 V14" stroke="#5A3A1A" stroke-width="3" stroke-linecap="round"/>
      <path d="M36,14 C27,14 23,20 23,26 C23,30 26,33 29,35 C22,38 18,44 18,51 C18,59 26,63 36,63 C46,63 54,59 54,51 C54,44 50,38 43,35 C46,33 49,30 49,26 C49,20 45,14 36,14 Z" fill="url(#go-b)" ${INK}/>
      <path d="M28,35 H44" stroke="#C4452C" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M44,35 Q50,40 48,47" fill="none" stroke="#C4452C" stroke-width="2.4" stroke-linecap="round"/>
    </g>`));
}

export function buildCrowInner(p = "cr") {
  return `
    <defs>
      <linearGradient id="${p}-feath" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#424C5C"/><stop offset="55%" stop-color="#282E3A"/><stop offset="100%" stop-color="#171B24"/></linearGradient>
      <linearGradient id="${p}-vest" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#CF4F34"/><stop offset="100%" stop-color="#9A341E"/></linearGradient>
    </defs>
    <ellipse class="rig-shadow" cx="48" cy="88" rx="22" ry="3.6" fill="#2A441A" opacity=".28"/>
    <g class="rig-crow-hover">
      <path d="M62,62 L84,72 L76,78 L60,72 Z" fill="#232833" ${INK2}/>
      <path d="M40,74 L38,85 M34,85 H43 M54,74 L56,85 M51,85 H60" stroke="#D49A2A" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M30,38 C28,22 64,22 64,40 C66,58 60,74 47,76 C34,74 28,58 30,38 Z" fill="url(#${p}-feath)" ${INK}/>
      <path d="M31,45 Q47,53 63,45 L61,66 Q47,72 33,66 Z" fill="url(#${p}-vest)" ${INK2}/>
      <g class="rig-idle-arm" style="transform-origin:34% 46%">
        <path d="M32,42 C14,44 10,60 22,68 C29,63 32,54 33,46 Z" fill="#262C38" ${INK}/>
        <g transform="translate(8,52) rotate(-10)">
          <rect x="0" y="0" width="22" height="28" rx="4" fill="#F6E5B8" ${INK2}/>
          <rect x="4" y="4" width="14" height="5" rx="1.5" fill="#C4452C"/>
          <text x="11" y="21" text-anchor="middle" font-family="${FONT}" font-size="9.5" font-weight="800" fill="#261F1B">GV</text>
        </g>
      </g>
      <g transform="translate(47,25)"><g class="rig-head">
        <circle cx="0" cy="0" r="14.5" fill="url(#${p}-feath)" ${INK}/>
        <path d="M-13,-5 Q0,-10 13,-5 L12,-1 Q0,-5 -12,-1 Z" fill="#DC5E32" ${INKF}/>
        <path d="M12,-4 L21,-10 L19,-3 Z" fill="#DC5E32" ${INKF}/>
        <g class="rig-blink" style="animation-delay:-0.9s">
          <circle cx="-5" cy="1" r="3.4" fill="#FCE16B" ${INKF}/><circle cx="-5.5" cy="1" r="1.3" fill="#181513"/>
          <circle cx="5" cy="1" r="3.4" fill="#FCE16B" ${INKF}/><circle cx="4.5" cy="1" r="1.3" fill="#181513"/>
        </g>
        <path d="M-4,5 L0,14 L5,6 Z" fill="#E8AE38" ${INK2}/>
      </g></g>
    </g>`;
}
export const buildCrowStand = (p = "crs") => scopeSvgIds(wrapSvg(94, 94, buildCrowInner(p)));

export function buildCrowFlyInner(p = "crf") {
  return `
    <defs>
      <linearGradient id="${p}-f" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3E4756"/><stop offset="100%" stop-color="#1A1E28"/></linearGradient>
    </defs>
    <g class="rig-crow-glide">
      <!-- Back Wing -->
      <g class="wing-flap" style="animation-delay:-.12s"><path d="M36,28 C20,4 52,0 60,24 Z" fill="#202530" ${INK2}/></g>
      <!-- Torso & Red Ribbon -->
      <path d="M16,32 L4,24 L9,35 L2,41 L18,38 Z" fill="#232833" ${INK2}/>
      <ellipse cx="42" cy="34" rx="22" ry="12" fill="url(#${p}-f)" ${INK}/>
      <path d="M28,32 Q42,39 55,32 L52,42 Q41,46 30,42 Z" fill="#C84B31" ${INK2}/>
      <!-- Front Wing -->
      <g class="wing-flap"><path d="M34,32 C10,12 46,-2 58,28 C48,34 40,34 34,32 Z" fill="#323947" ${INK}/></g>
      <!-- Head & Beak -->
      <circle cx="64" cy="28" r="11" fill="url(#${p}-f)" ${INK}/>
      <path d="M55,23 Q64,19 73,24" fill="none" stroke="#DC5E32" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="67" cy="27" r="3" fill="#FCE16B" ${INKF}/><circle cx="68" cy="27" r="1.2" fill="#181513"/>
      <path d="M73,27 L86,31 L73,34 Z" fill="#E8AE38" ${INK2}/>
      <!-- Carried Wooden GV Command Tag -->
      <g transform="translate(46,45)"><g class="rig-lantern">
        <path d="M0,-3 V6" stroke="#D49A2A" stroke-width="2"/>
        <rect x="-13" y="6" width="26" height="28" rx="4" fill="#FFF4D2" ${INK2}/>
        <rect x="-9" y="10" width="18" height="5" rx="1.5" fill="#C4452C"/>
        <text x="0" y="27" text-anchor="middle" font-family="${FONT}" font-size="9.5" font-weight="800" fill="#261F1B">GV</text>
      </g></g>
    </g>`;
}

export function buildTigerSageInner(p = "ts") {
  return `
    <defs>
      <linearGradient id="${p}-fur" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#EE9F48"/><stop offset="100%" stop-color="#C47427"/></linearGradient>
      <linearGradient id="${p}-cloak" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#C03E2A"/><stop offset="100%" stop-color="#7E2316"/></linearGradient>
    </defs>
    <ellipse class="rig-shadow" cx="50" cy="96" rx="28" ry="4" fill="#2A441A" opacity=".32"/>
    <g class="rig-idle-body">
      <path d="M22,48 C20,66 17,84 22,93 C40,97 62,97 78,93 C83,84 80,66 78,48 Z" fill="url(#${p}-cloak)" ${INK}/>
      <path d="M36,48 L50,62 L64,48 L67,92 H33 Z" fill="#F2E2BA" ${INK2}/>
      <path d="M40,66 H60 M40,74 H60" stroke="#C4452C" stroke-width="2.2" stroke-linecap="round"/>
      <g transform="translate(17,56)">
        <g class="spin-cw"><circle cx="0" cy="0" r="14" fill="none" stroke="#F4CE5C" stroke-width="2.2" stroke-dasharray="5 3"/></g>
        <circle cx="0" cy="0" r="10" fill="#FCEAA8" stroke="#261F1B" stroke-width="1.8"/>
        <text x="0" y="3.5" text-anchor="middle" font-family="${FONT}" font-size="8.5" font-weight="800" fill="#B83B28">7T</text>
      </g>
      <g transform="translate(50,31)"><g class="rig-head">
        <circle cx="-14" cy="-14" r="5.5" fill="url(#${p}-fur)" ${INK2}/><circle cx="14" cy="-14" r="5.5" fill="url(#${p}-fur)" ${INK2}/>
        <ellipse cx="0" cy="0" rx="18" ry="16" fill="url(#${p}-fur)" ${INK}/>
        <path d="M-12,5 C-7,15 7,15 12,5 C9,2 -9,2 -12,5 Z" fill="#FAF0D8" ${INKF}/>
        <path d="M-6,-13 H6 M-4,-9 H4 M0,-14 V-7 M-15,-2 H-10 M10,-2 H15" stroke="#261F1B" stroke-width="2" stroke-linecap="round"/>
        <g class="rig-blink" style="animation-delay:-1.4s">
          <ellipse cx="-6.5" cy="-2" rx="3.3" ry="2.6" fill="#FFF8E2" ${INKF}/><circle cx="-6.5" cy="-2" r="1.3" fill="#1F1915"/>
          <ellipse cx="6.5" cy="-2" rx="3.3" ry="2.6" fill="#FFF8E2" ${INKF}/><circle cx="6.5" cy="-2" r="1.3" fill="#1F1915"/>
        </g>
        <polygon points="-3.2,3 3.2,3 0,6.5" fill="#C4452C" ${INKF}/>
        <path d="M-5,11 Q0,14 5,11" fill="none" stroke="#261F1B" stroke-width="1.5" stroke-linecap="round"/>
      </g></g>
    </g>`;
}
export const buildTigerSageStand = (p = "tss") => scopeSvgIds(wrapSvg(100, 102, buildTigerSageInner(p)));

export function buildTigerCastInner(p = "tsc") {
  return `
    ${buildTigerSageInner(p)}
    <!-- Raised Right Casting Arm + Floating Rune -->
    <g transform="translate(76,52)"><g class="rig-idle-arm" style="animation-duration:1.1s">
      <path d="M-4,4 L18,-14" stroke="#B83B28" stroke-width="8" stroke-linecap="round"/>
      <circle cx="20" cy="-16" r="5" fill="#E79C46" ${INK2}/>
      <circle class="magic-mote" cx="24" cy="-26" r="3.5" fill="#FFE066"/>
    </g></g>`;
}

export function buildEarthElderInner(p = "ee") {
  return `
    <defs>
      <linearGradient id="${p}-robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4F9470"/><stop offset="100%" stop-color="#2B5B42"/></linearGradient>
      <linearGradient id="${p}-hat" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#EBD082"/><stop offset="100%" stop-color="#B89448"/></linearGradient>
    </defs>
    <ellipse class="rig-shadow" cx="48" cy="92" rx="25" ry="3.8" fill="#2A441A" opacity=".30"/>
    <g class="rig-idle-body">
      <g class="rig-idle-arm" style="transform-origin:78% 60%">
        <path d="M77,20 Q82,52 76,89" fill="none" stroke="#261F1B" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M77,20 Q82,52 76,89" fill="none" stroke="#8C6D46" stroke-width="2.2" stroke-linecap="round"/>
        <circle class="rig-orb" cx="77" cy="18" r="7.5" fill="#7CE0B5" stroke="#261F1B" stroke-width="1.6"/>
        <circle cx="77" cy="18" r="3.2" fill="#FFFDF6"/>
        <circle class="magic-mote" cx="77" cy="8" r="2.2" fill="#FFE88A"/>
      </g>
      <path d="M24,48 C20,66 20,82 26,90 C40,94 56,94 70,90 C76,82 74,66 70,48 Z" fill="url(#${p}-robe)" ${INK}/>
      <path d="M24,68 Q48,74 72,68" fill="none" stroke="#E0B046" stroke-width="3.6" stroke-linecap="round"/>
      <g transform="translate(48,34)"><g class="rig-head">
        <circle cx="0" cy="0" r="14" fill="#F2D0B1" ${INK}/>
        <path d="M-24,-6 Q0,-22 24,-6 Q0,-2 -24,-6 Z" fill="url(#${p}-hat)" ${INK}/>
        <ellipse cx="0" cy="-12" rx="8" ry="4" fill="#C9A252" ${INK2}/>
        <path d="M-8,-1 Q-5,-4 -2,-1 M2,-1 Q5,-4 8,-1" fill="none" stroke="#261F1B" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="-9" cy="3" r="2.4" fill="#E69A8D" opacity=".75"/><circle cx="9" cy="3" r="2.4" fill="#E69A8D" opacity=".75"/>
        <path d="M-12,5 C-14,18 -6,28 0,30 C6,28 14,18 12,5 C7,9 -7,9 -12,5 Z" fill="#FAF8F2" ${INK2}/>
      </g></g>
    </g>`;
}
export const buildEarthElderStand = (p = "ees") => scopeSvgIds(wrapSvg(96, 98, buildEarthElderInner(p)));

export function buildGuardDogInner(p = "gd", action = "stand") {
  const legB = action === "patrol" ? ' class="rig-leg-b"' : "";
  const legA = action === "patrol" ? ' class="rig-leg-a"' : "";
  const bodyCls = action === "patrol" ? "rig-walk-body" : "rig-idle-body";
  const shield = action === "salute"
    ? `<g transform="translate(72,48)" class="rig-orb">
        <path d="M0,-12 L11,-7 V3 C11,10 6,15 0,18 C-6,15 -11,10 -11,3 V-7 Z" fill="#2DA44E" ${INK2}/>
        <path d="M-4,2 L-1,6 L6,-2" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </g>`
    : "";
  return `
    <defs>
      <linearGradient id="${p}-coat" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ECC068"/><stop offset="100%" stop-color="#BA8B36"/></linearGradient>
    </defs>
    <ellipse class="rig-shadow" cx="48" cy="92" rx="24" ry="3.8" fill="#2A441A" opacity=".30"/>
    <g${legB}><path d="M51,64 L54,88 H64 L62,64 Z" fill="#C4943C" ${INK}/></g>
    <g${legA}><path d="M34,64 L32,88 H42 L45,64 Z" fill="url(#${p}-coat)" ${INK}/></g>
    <g class="${bodyCls}">
      <g transform="translate(68,62)"><g class="rig-sway" style="--ox:10%;--oy:80%;animation-duration:.65s">
        <path d="M0,4 C10,-6 16,-14 10,-20 C4,-14 2,-6 -2,0 Z" fill="#D5A448" ${INK2}/>
      </g></g>
      <path d="M30,42 C30,30 66,30 66,42 L67,67 C55,70 41,70 29,67 Z" fill="url(#${p}-coat)" ${INK}/>
      <path d="M30,44 Q48,52 66,44 L64,51 Q48,58 32,51 Z" fill="#C4452C" ${INK2}/>
      <circle cx="48" cy="54" r="4.8" fill="#F4CC52" ${INK2}/>
      <g transform="translate(15,44)">
        <path d="M16,6 L0,6" stroke="#261F1B" stroke-width="2.4" stroke-linecap="round"/>
        <g class="rig-lantern">
          <line x1="0" y1="6" x2="0" y2="13" stroke="#261F1B" stroke-width="1.6"/>
          <circle cx="0" cy="22" r="14" fill="#FFE58F" opacity=".28"/>
          <ellipse cx="0" cy="22" rx="8.5" ry="10" fill="#FBE187" stroke="#C4452C" stroke-width="2"/>
          <rect x="-5" y="11" width="10" height="3" fill="#261F1B"/><rect x="-5" y="31" width="10" height="3" fill="#261F1B"/>
        </g>
      </g>
      ${shield}
      <g transform="translate(48,29)"><g class="rig-head">
        <path d="M-14,-4 C-22,2 -22,14 -14,15 C-11,10 -10,2 -11,-4 Z" fill="#A67628" ${INK2}/>
        <path d="M14,-4 C22,2 22,14 14,15 C11,10 10,2 11,-4 Z" fill="#A67628" ${INK2}/>
        <circle cx="0" cy="0" r="14.5" fill="url(#${p}-coat)" ${INK}/>
        <ellipse cx="0" cy="5.5" rx="8.5" ry="6" fill="#FBF2D8" ${INKF}/>
        <g class="rig-blink" style="animation-delay:-1.7s">
          <circle cx="-5.5" cy="-2" r="2.8" fill="#261F1B"/><circle cx="-6" cy="-2.8" r=".9" fill="#FFFDF6"/>
          <circle cx="5.5" cy="-2" r="2.8" fill="#261F1B"/><circle cx="5" cy="-2.8" r=".9" fill="#FFFDF6"/>
        </g>
        <ellipse cx="0" cy="3" rx="3.8" ry="2.6" fill="#261F1B"/>
        <path d="M-4,8 Q0,11.5 4,8" fill="none" stroke="#261F1B" stroke-width="1.4" stroke-linecap="round"/>
      </g></g>
    </g>`;
}
export const buildGuardDogStand = (p = "gds") => scopeSvgIds(wrapSvg(96, 98, buildGuardDogInner(p)));

export function buildMotherBoarInner(p = "mb", waving = false) {
  const waveArm = waving
    ? `<g transform="translate(26,56)"><g class="rig-idle-arm" style="animation-duration:.8s">
        <path d="M0,0 L-16,-16" stroke="#B88762" stroke-width="6.5" stroke-linecap="round"/>
        <circle cx="-17" cy="-17" r="4" fill="#B88762" ${INKF}/>
      </g></g>${emoteBadge("heart", 14, 24)}`
    : "";
  return `
    <defs>
      <linearGradient id="${p}-fur" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#C08F69"/><stop offset="100%" stop-color="#8A5E3E"/></linearGradient>
      <linearGradient id="${p}-apron" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4D8094"/><stop offset="100%" stop-color="#335868"/></linearGradient>
    </defs>
    <ellipse class="rig-shadow" cx="48" cy="92" rx="25" ry="3.8" fill="#2A441A" opacity=".28"/>
    <g class="rig-idle-body">
      ${waveArm}
      <path d="M24,48 C21,66 20,82 24,90 C40,94 56,94 72,90 C76,82 75,66 72,48 Z" fill="#C9B28B" ${INK}/>
      <path d="M31,51 H65 L68,89 H28 Z" fill="url(#${p}-apron)" ${INK2}/>
      <rect x="35" y="70" width="9" height="8" rx="1.5" fill="#E6C994" ${INKF}/>
      <g transform="translate(65,58)">
        <path d="M0,10 H24 L20,26 H4 Z" fill="#C89B54" ${INK2}/>
        <path d="M3,10 Q12,-2 21,10" fill="none" stroke="#7A5B3E" stroke-width="2.2"/>
        <circle cx="9" cy="9" r="4.5" fill="#FFF8E8" ${INKF}/><circle cx="16" cy="9" r="4.5" fill="#FFF8E8" ${INKF}/>
      </g>
      <g transform="translate(48,31)"><g class="rig-head">
        <path d="M-16,-6 C-18,-18 18,-18 16,-6 L18,6 L-18,6 Z" fill="#C8634B" ${INK2}/>
        <ellipse cx="0" cy="1" rx="15" ry="13.5" fill="url(#${p}-fur)" ${INK}/>
        <path d="M-15,-6 Q0,-14 15,-6 Q0,-9 -15,-6 Z" fill="#E89D7A"/>
        <path d="M-9,-2 Q-6,-5 -3,-2 M3,-2 Q6,-5 9,-2" fill="none" stroke="#261F1B" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="-10" cy="3" r="2.2" fill="#E69A8D" opacity=".6"/><circle cx="10" cy="3" r="2.2" fill="#E69A8D" opacity=".6"/>
        <ellipse cx="0" cy="4" rx="5.2" ry="3.7" fill="#E49682" ${INKF}/>
        <circle cx="-1.8" cy="4" r="1" fill="#3B211A"/><circle cx="1.8" cy="4" r="1" fill="#3B211A"/>
        <path d="M-5,9.5 Q0,12.5 5,9.5" fill="none" stroke="#261F1B" stroke-width="1.4" stroke-linecap="round"/>
      </g></g>
    </g>`;
}
export const buildMotherBoarStand = (p = "mbs") => scopeSvgIds(wrapSvg(98, 98, buildMotherBoarInner(p)));

export function buildBuddhaInner(p = "bd") {
  return `
    <defs>
      <radialGradient id="${p}-halo" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFF7CE"/><stop offset="68%" stop-color="#F7D572"/><stop offset="100%" stop-color="#E2A936" stop-opacity="0.15"/></radialGradient>
      <linearGradient id="${p}-skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FCE0B2"/><stop offset="100%" stop-color="#E8B876"/></linearGradient>
      <linearGradient id="${p}-robe" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#EEAF3C"/><stop offset="100%" stop-color="#CA7F1B"/></linearGradient>
      <linearGradient id="${p}-kasaya" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#D85232"/><stop offset="100%" stop-color="#A8321A"/></linearGradient>
      <linearGradient id="${p}-hair" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#375C7D"/><stop offset="100%" stop-color="#1E354A"/></linearGradient>
    </defs>
    <g transform="translate(48,38)">
      <circle cx="0" cy="0" r="30" fill="url(#${p}-halo)"/>
      <g class="spin-cw"><circle cx="0" cy="0" r="28" fill="none" stroke="#DFA42B" stroke-width="1.6" stroke-dasharray="5 5"/></g>
    </g>
    <g transform="translate(48,82)">
      <path d="M-28,4 C-24,-6 -14,-8 -8,2 C-4,-10 4,-10 8,2 C14,-8 24,-6 28,4 C16,10 -16,10 -28,4 Z" fill="#F29B9E" ${INK2}/>
      <path d="M-19,5 C-14,-4 -6,-5 0,4 C6,-5 14,-4 19,5 C10,9 -10,9 -19,5 Z" fill="#FAD2D2" ${INKF}/>
    </g>
    <g class="rig-orb">
      <path d="M22,64 C24,52 34,47 48,47 C62,47 72,52 74,64 C76,75 68,82 48,82 C28,82 20,75 22,64 Z" fill="url(#${p}-robe)" ${INK}/>
      <path d="M26,52 L54,81 C42,82 30,80 23,74 C21,67 23,58 26,52 Z" fill="url(#${p}-kasaya)" ${INK2}/>
      <path d="M36,48 Q48,57 60,48" fill="none" stroke="#8C4A12" stroke-width="1.5"/>
      <ellipse cx="48" cy="72" rx="10" ry="5" fill="url(#${p}-skin)" ${INK2}/>
      <circle cx="48" cy="70.5" r="3.4" fill="#FCE283" stroke="#C4452C" stroke-width="1.2"/>
      <g transform="translate(48,34)"><g class="rig-head">
        <ellipse cx="-16" cy="4" rx="3.4" ry="7.2" fill="url(#${p}-skin)" ${INK2}/>
        <ellipse cx="16" cy="4" rx="3.4" ry="7.2" fill="url(#${p}-skin)" ${INK2}/>
        <circle cx="0" cy="1" r="15" fill="url(#${p}-skin)" ${INK}/>
        <path d="M-15,-4 C-16,-14 -7,-18 0,-18 C7,-18 16,-14 15,-4 C11,-9 -11,-9 -15,-4 Z" fill="url(#${p}-hair)" ${INK}/>
        <circle cx="0" cy="-19" r="6.2" fill="url(#${p}-hair)" ${INK2}/>
        <circle cx="-7" cy="-13" r="3.2" fill="#2E4F6D"/><circle cx="0" cy="-14" r="3.2" fill="#2E4F6D"/><circle cx="7" cy="-13" r="3.2" fill="#2E4F6D"/>
        <circle cx="0" cy="-5.2" r="1.9" fill="#C4452C"/>
        <path d="M-8.5,0.5 Q-5.5,3.2 -2.5,0.5 M2.5,0.5 Q5.5,3.2 8.5,0.5" fill="none" stroke="#261F1B" stroke-width="1.75" stroke-linecap="round"/>
        <circle cx="-9" cy="4.2" r="2.2" fill="#E89384" opacity=".55"/><circle cx="9" cy="4.2" r="2.2" fill="#E89384" opacity=".55"/>
        <path d="M-4.5,7.2 Q0,10.2 4.5,7.2" fill="none" stroke="#261F1B" stroke-width="1.5" stroke-linecap="round"/>
      </g></g>
    </g>`;
}
export const buildBuddhaStand = (p = "bds") => scopeSvgIds(wrapSvg(96, 96, buildBuddhaInner(p)));

export const CHARACTER_BUILDERS = {
  buddha: buildBuddhaStand,
  boar: buildBoarStand,
  frog: buildFrogStand,
  weasel: buildWeaselStand,
  gorilla: buildGorillaStand,
  gourd: buildGourdOracleRig,
  crow: buildCrowStand,
  tiger: buildTigerSageStand,
  elder: buildEarthElderStand,
  dog: buildGuardDogStand,
  mother: buildMotherBoarStand,
};

/* ==================== DYNAMIC TIME-OF-DAY ATMOSPHERE & HOLIDAY OVERLAY ENGINE ==================== */
const TIME_PALETTES = {
  morning: {
    sky: ["#66A8B8", "#9BD3CE", "#F8DFB2"],
    cloud: ["#FFF9EC", "#DFEDE7"],
    mtn: "#7A9E9C",
    h1: ["#B8D178", "#8AB24C", "#567E36"],
    h2: ["#78A344", "#4F7532"],
    road: "#D8BE82",
    celestial: "morning",
  },
  noon: {
    sky: ["#4E9EC9", "#87C7D8", "#CFEAE8"],
    cloud: ["#FFFFFF", "#DCEEEB"],
    mtn: "#6C979E",
    h1: ["#C1D87A", "#8CB846", "#588532"],
    h2: ["#7AA83E", "#4E782C"],
    road: "#D6BB7A",
    celestial: "noon",
  },
  afternoon: {
    sky: ["#586C94", "#C98566", "#F7C57C"],
    cloud: ["#FFEAD0", "#E3B998"],
    mtn: "#7B6F7D",
    h1: ["#B9B55C", "#8E933D", "#58682C"],
    h2: ["#7A8238", "#4D5A28"],
    road: "#D4A868",
    celestial: "afternoon",
  },
  night: {
    sky: ["#13203A", "#22385B", "#3B5672"],
    cloud: ["#425C7A", "#2A3E59"],
    mtn: "#24374F",
    h1: ["#385B46", "#274736", "#1A3227"],
    h2: ["#234433", "#152B21"],
    road: "#525B54",
    celestial: "night",
  },
};

function resolveMoodOptions(extra = {}) {
  const tod = extra.timeOfDay && TIME_PALETTES[extra.timeOfDay] ? extra.timeOfDay : detectTimeOfDay();
  const hol = extra.holiday && HOLIDAY_META[extra.holiday] ? extra.holiday : detectHoliday();
  return { tod, hol };
}

export function buildSkyAtmosphere(tod, hol, opts = {}) {
  const pal = TIME_PALETTES[tod] || TIME_PALETTES.morning;
  const scroll = Boolean(opts.scrollHills);
  const cavern = Boolean(opts.cavern);
  const celestialX = opts.sunX || 745;

  let celestialSvg = "";
  if (tod === "morning") {
    celestialSvg = `
      <g transform="translate(${celestialX}, -16)">
        <circle cx="0" cy="0" r="32" fill="#FFE8A3" opacity=".32"/>
        <circle cx="0" cy="0" r="17" fill="#FFF3B8" stroke="#F4BE42" stroke-width="1.6"/>
        <g class="spin-cw" style="animation-duration:28s" stroke="#FFE599" stroke-width="1.8" stroke-linecap="round" opacity=".7">
          <line x1="0" y1="-26" x2="0" y2="-21"/><line x1="0" y1="21" x2="0" y2="26"/>
          <line x1="-26" y1="0" x2="-21" y2="0"/><line x1="21" y1="0" x2="26" y2="0"/>
          <line x1="-18" y1="-18" x2="-15" y2="-15"/><line x1="15" y1="15" x2="18" y2="18"/>
          <line x1="18" y1="-18" x2="15" y2="-15"/><line x1="-15" y1="15" x2="-18" y2="18"/>
        </g>
      </g>`;
  } else if (tod === "noon") {
    celestialSvg = `
      <g transform="translate(${celestialX - 180}, -32)">
        <circle cx="0" cy="0" r="36" fill="#FFF9D6" opacity=".35"/>
        <circle cx="0" cy="0" r="16" fill="#FFFBE0"/>
      </g>`;
  } else if (tod === "afternoon") {
    celestialSvg = `
      <g transform="translate(${celestialX - 40}, 8)">
        <circle cx="0" cy="0" r="42" fill="#FFBE73" opacity=".34"/>
        <circle cx="0" cy="0" r="22" fill="#FF9E57" opacity=".78"/>
        <circle cx="0" cy="0" r="15" fill="#FFE09E"/>
      </g>`;
  } else {
    const fullMoon = hol === "midautumn";
    const stars = [
      [58, -42, 1.8, 0], [142, -26, 1.3, 0.7], [244, -46, 2.0, 1.3], [348, -32, 1.4, 0.4],
      [452, -48, 1.9, 1.8], [568, -28, 1.5, 0.9], [652, -44, 2.1, 1.5], [786, -34, 1.6, 0.2],
      [194, -10, 1.2, 2.0], [516, -8, 1.3, 1.1],
    ].map(([sx, sy, sr, sd]) =>
      `<circle class="star-twinkle" style="animation-delay:${sd}s" cx="${sx}" cy="${sy}" r="${sr}" fill="#FFF9D6"/>`
    ).join("");
    const moon = fullMoon
      ? `<g transform="translate(${celestialX - 18}, -14)">
          <circle cx="0" cy="0" r="36" fill="#FFF2A8" opacity=".24"/>
          <circle cx="0" cy="0" r="22" fill="#FFF4B8" stroke="#E8C75A" stroke-width="1.5"/>
          <circle cx="-6" cy="-5" r="4.5" fill="#EBD37A" opacity=".45"/><circle cx="7" cy="5" r="3.2" fill="#EBD37A" opacity=".4"/>
        </g>`
      : `<g transform="translate(${celestialX - 10}, -18)">
          <circle cx="0" cy="0" r="26" fill="#D9ECFF" opacity=".16"/>
          <path d="M5,-15 A15,15 0 1,0 16,10 A12,12 0 1,1 5,-15 Z" fill="#FFF6C4"/>
        </g>`;
    const fireflies = [
      [96, 108, 0], [218, 92, 0.9], [362, 114, 1.7], [520, 96, 0.4], [690, 106, 1.3], [780, 90, 2.1],
    ].map(([fx, fy, fd]) =>
      `<circle class="firefly-drift" style="animation-delay:${fd}s" cx="${fx}" cy="${fy}" r="2.6" fill="#FFE97D"/>`
    ).join("");
    celestialSvg = `${stars}
      <line class="meteor-streak" x1="300" y1="-52" x2="355" y2="-22" stroke="#FFF9D6" stroke-width="1.6" stroke-linecap="round"/>
      ${moon}${fireflies}`;
  }

  /* Drifting Decorative Clouds */
  const driftClouds = `
    <g class="cloud-bob" opacity="${tod === "night" ? ".35" : ".85"}">
      <path d="M62,22 C56,14 68,8 78,12 C84,4 102,4 108,12 C118,9 128,16 122,24 Z" fill="url(#st-cl)"/>
      <path d="M582,14 C576,6 588,1 598,5 C604,-3 624,-3 630,6 C640,3 650,10 644,18 Z" fill="url(#st-cl)"/>
    </g>`;

  const hillBlock = cavern
    ? `<path d="M-420,162 V-66 H1260 V162 Z" fill="${tod === "night" ? "#1B1E28" : "#322A28"}" opacity=".45"/>
       <path d="M-40,-66 H880 L880,162 H760 C772,72 720,8 420,8 C120,8 68,72 80,162 H-40 Z" fill="${tod === "night" ? "#1E222E" : "#3E332D"}" stroke="#261F1B" stroke-width="2"/>
       <path d="M160,12 L176,42 L192,14 M640,12 L658,48 L674,14 M310,8 L322,30 L334,9" fill="${tod === "night" ? "#2A3040" : "#56473E"}" stroke="#261F1B" stroke-width="1.4"/>
       <path d="M-120,128 Q210,118 420,126 T960,128 V162 H-120 Z" fill="${tod === "night" ? "#3A322C" : "#6B5644"}" stroke="#261F1B" stroke-width="1.8"/>`
    : `<g class="${scroll ? "p-far" : ""}">
         <path d="M-360,126 C-260,82 -140,74 -20,96 C40,76 130,68 215,90 C280,38 380,18 470,48 C545,16 665,12 760,46 C845,22 960,20 1060,48 C1140,28 1260,38 1420,66 V142 H-360 Z" fill="url(#st-cl)" opacity="${tod === "night" ? ".42" : ".9"}"/>
         <path d="M-360,132 C-240,86 -120,78 0,98 C80,68 180,72 280,96 C380,68 460,132 460,132 C540,78 630,66 720,86 C795,52 870,56 950,86 C1040,56 1180,62 1420,96 V142 H-360 Z" fill="${pal.mtn}" opacity=".62"/>
       </g>
       <g class="${scroll ? "p-mid" : ""}"><path d="M-420,114 Q-315,102 -210,114 T0,114 T210,114 T420,114 T630,114 T840,114 T1050,114 T1260,114 T1470,114 T1680,114 V162 H-420 Z" fill="url(#st-h1)"/></g>
       <g class="${scroll ? "p-gnd" : ""}">
         <path d="M-420,132 Q-315,126 -210,132 T0,132 T210,132 T420,132 T630,132 T840,132 T1050,132 T1260,132 T1470,132 T1680,132 V162 H-420 Z" fill="url(#st-h2)"/>
         <path d="M-420,141 Q-210,136 0,141 T420,141 T840,141 T1260,141 T1680,141 V152 Q1470,156 1260,152 T840,152 T420,152 T0,152 T-420,152 Z" fill="${pal.road}" opacity=".48"/>
       </g>`;

  return `
    <defs>
      <linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${pal.sky[0]}"/><stop offset="56%" stop-color="${pal.sky[1]}"/><stop offset="100%" stop-color="${pal.sky[2]}"/></linearGradient>
      <linearGradient id="st-cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${pal.cloud[0]}"/><stop offset="100%" stop-color="${pal.cloud[1]}"/></linearGradient>
      <linearGradient id="st-h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${pal.h1[0]}"/><stop offset="55%" stop-color="${pal.h1[1]}"/><stop offset="100%" stop-color="${pal.h1[2]}"/></linearGradient>
      <linearGradient id="st-h2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${pal.h2[0]}"/><stop offset="100%" stop-color="${pal.h2[1]}"/></linearGradient>
    </defs>
    <rect x="-420" y="-68" width="1680" height="232" fill="url(#st-sky)"/>
    ${celestialSvg}
    ${cavern ? "" : driftClouds}
    ${hillBlock}`;
}

export function buildHolidayOverlay(hol) {
  if (!hol || hol === "normal") return "";

  if (hol === "xmas_yearend") {
    const flakes = [
      [48, -50, 3.1, 0], [126, -34, 2.2, 1.1], [214, -56, 2.8, 0.5], [308, -42, 2.0, 2.2],
      [404, -52, 3.2, 0.8], [496, -38, 2.4, 1.7], [592, -55, 2.9, 0.3], [684, -44, 2.3, 2.5],
      [772, -50, 3.0, 1.3], [818, -32, 2.1, 0.9],
    ].map(([x, y, r, d]) =>
      `<circle class="snow-drift" style="animation-delay:${d}s" cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" opacity=".9"/>`
    ).join("");
    return `
      <!-- Decorated Holiday Pine Tree on far right ridge -->
      <g transform="translate(796, 86)">
        <rect x="-4" y="42" width="8" height="16" fill="#6D4B32" ${INKF}/>
        <polygon points="0,-16 -22,12 22,12" fill="#236B43" ${INK2}/>
        <polygon points="0,0 -26,28 26,28" fill="#1D5C39" ${INK2}/>
        <polygon points="0,14 -30,44 30,44" fill="#184C2F" ${INK2}/>
        <path d="M0,-24 L2.5,-17 L9,-17 L3.8,-13 L5.8,-7 L0,-11 L-5.8,-7 L-3.8,-13 L-9,-17 L-2.5,-17 Z" fill="#FFE066" stroke="#B87A14" stroke-width="1"/>
        <circle cx="-8" cy="10" r="2.6" fill="#E85A42"/><circle cx="9" cy="18" r="2.6" fill="#FCE06B"/>
        <circle cx="-12" cy="30" r="2.8" fill="#7CE0FF"/><circle cx="11" cy="35" r="2.8" fill="#E85A42"/>
        <circle cx="0" cy="24" r="2.4" fill="#FFF7DE"/>
      </g>
      <!-- Festive Corner Garland -->
      <g transform="translate(24, 96)">
        <ellipse cx="0" cy="32" rx="14" ry="12" fill="#F2F7FA" ${INK2}/>
        <circle cx="0" cy="16" r="9.5" fill="#FFFFFF" ${INK2}/>
        <path d="M-8,21 Q0,26 8,21" fill="none" stroke="#CF222E" stroke-width="3" stroke-linecap="round"/>
        <circle cx="-3" cy="14" r="1.2" fill="#261F1B"/><circle cx="3" cy="14" r="1.2" fill="#261F1B"/>
        <polygon points="0,16 7,17.5 0,19" fill="#E87138"/>
      </g>
      ${flakes}`;
  }

  if (hol === "tet") {
    const petals = [
      [74, -48, "#FF9EB5", 0], [188, -36, "#FFD84D", 0.8], [322, -52, "#FF9EB5", 1.5],
      [464, -40, "#FFD84D", 0.4], [612, -50, "#FF9EB5", 1.9], [748, -38, "#FFD84D", 1.1],
    ].map(([x, y, c, d]) =>
      `<g class="leaf-drift" style="animation-delay:${d}s" transform="translate(${x},${y})">
        <circle cx="0" cy="-3" r="2.3" fill="${c}"/><circle cx="3" cy="0" r="2.3" fill="${c}"/>
        <circle cx="0" cy="3" r="2.3" fill="${c}"/><circle cx="-3" cy="0" r="2.3" fill="${c}"/>
        <circle cx="0" cy="0" r="1.2" fill="#FFF4B8"/>
      </g>`
    ).join("");
    return `
      <!-- Tet Firework Bursts -->
      <g class="firework-pop" transform="translate(154, -22)">
        <g stroke="#FFE066" stroke-width="1.8" stroke-linecap="round">
          <line x1="0" y1="-16" x2="0" y2="-6"/><line x1="0" y1="6" x2="0" y2="16"/>
          <line x1="-16" y1="0" x2="-6" y2="0"/><line x1="6" y1="0" x2="16" y2="0"/>
          <line x1="-11" y1="-11" x2="-4" y2="-4"/><line x1="4" y1="4" x2="11" y2="11"/>
          <line x1="11" y1="-11" x2="4" y2="-4"/><line x1="-4" y1="4" x2="-11" y2="11"/>
        </g>
      </g>
      <g class="firework-pop d2" transform="translate(692, -26)">
        <g stroke="#FF829E" stroke-width="1.8" stroke-linecap="round">
          <line x1="0" y1="-14" x2="0" y2="-5"/><line x1="0" y1="5" x2="0" y2="14"/>
          <line x1="-14" y1="0" x2="-5" y2="0"/><line x1="5" y1="0" x2="14" y2="0"/>
          <line x1="-10" y1="-10" x2="-4" y2="-4"/><line x1="4" y1="4" x2="10" y2="10"/>
        </g>
      </g>
      <!-- Hanging Red Tet Lanterns (Vietnamese Only) -->
      <g transform="translate(36, 46)"><g class="rig-lantern">
        <line x1="0" y1="-16" x2="0" y2="0" stroke="#9C381E" stroke-width="1.6"/>
        <ellipse cx="0" cy="14" rx="12" ry="14" fill="#D93B2B" stroke="#E8B848" stroke-width="1.8"/>
        <text x="0" y="17.5" text-anchor="middle" font-family="${FONT}" font-size="8.2" font-weight="800" fill="#FFE88A">TẾT</text>
        <line x1="0" y1="28" x2="0" y2="38" stroke="#E8B848" stroke-width="2"/>
      </g></g>
      <g transform="translate(804, 46)"><g class="rig-lantern" style="animation-delay:.5s">
        <line x1="0" y1="-16" x2="0" y2="0" stroke="#9C381E" stroke-width="1.6"/>
        <ellipse cx="0" cy="14" rx="12" ry="14" fill="#D93B2B" stroke="#E8B848" stroke-width="1.8"/>
        <text x="0" y="17.5" text-anchor="middle" font-family="${FONT}" font-size="7.4" font-weight="800" fill="#FFE88A">XUÂN</text>
        <line x1="0" y1="28" x2="0" y2="38" stroke="#E8B848" stroke-width="2"/>
      </g></g>
      ${petals}`;
  }

  if (hol === "midautumn") {
    return `
      <!-- Floating Sky Wish Lanterns & Star Lanterns -->
      <g class="magic-mote" transform="translate(110, 48)">
        <path d="M-8,12 L-10,-8 Q0,-15 10,-8 L8,12 Z" fill="#FFB347" stroke="#C4452C" stroke-width="1.2"/>
        <ellipse cx="0" cy="12" rx="6" ry="2.2" fill="#FFF3B8"/>
      </g>
      <g class="magic-mote d2" transform="translate(716, 40)">
        <path d="M-7,10 L-9,-6 Q0,-12 9,-6 L7,10 Z" fill="#FFC259" stroke="#C4452C" stroke-width="1.2"/>
        <ellipse cx="0" cy="10" rx="5" ry="2" fill="#FFF3B8"/>
      </g>
      <!-- 5-Pointed Star Lantern -->
      <g transform="translate(38, 62)"><g class="rig-lantern">
        <circle cx="0" cy="14" r="14" fill="none" stroke="#E85A42" stroke-width="1.6"/>
        <polygon points="0,1 3.6,10 13,10 5.4,15.8 8.2,25 0,19.4 -8.2,25 -5.4,15.8 -13,10 -3.6,10" fill="#FFE066" stroke="#C4452C" stroke-width="1.2"/>
      </g></g>`;
  }

  if (hol === "national") {
    return `
      <g class="firework-pop" transform="translate(160, -24)">
        <g stroke="#FFE066" stroke-width="2" stroke-linecap="round">
          <line x1="0" y1="-15" x2="0" y2="-5"/><line x1="0" y1="5" x2="0" y2="15"/>
          <line x1="-15" y1="0" x2="-5" y2="0"/><line x1="5" y1="0" x2="15" y2="0"/>
        </g>
      </g>
      <g transform="translate(788, 68)">
        <line x1="0" y1="0" x2="0" y2="76" stroke="#5A3A1A" stroke-width="3.2" stroke-linecap="round"/>
        <g class="rig-sway" style="--ox:0%;--oy:20%;animation-duration:1.4s">
          <rect x="0" y="2" width="36" height="24" rx="2" fill="#DA251D" ${INKF}/>
          <polygon points="18,7 19.8,12.5 25.5,12.5 21,15.8 22.7,21 18,17.8 13.3,21 15,15.8 10.5,12.5 16.2,12.5" fill="#FFFF00"/>
        </g>
      </g>`;
  }

  /* closing_day — Hội Chốt Kỳ Đầu Tháng */
  return `
    <g transform="translate(34, 58)"><g class="rig-lantern">
      <rect x="-14" y="0" width="28" height="34" rx="6" fill="#008C3C" stroke="#FFE066" stroke-width="1.8"/>
      <text x="0" y="15" text-anchor="middle" font-family="${FONT}" font-size="6.8" font-weight="800" fill="#FFFDF6">CHỐT</text>
      <text x="0" y="25" text-anchor="middle" font-family="${FONT}" font-size="7.4" font-weight="800" fill="#FFE066">KỲ</text>
    </g></g>
    <circle class="magic-mote" cx="148" cy="108" r="3" fill="#FFE066"/>
    <circle class="magic-mote d2" cx="692" cy="102" r="3" fill="#7CE0B5"/>`;
}

export function buildSparrowBanner(tagText = "BÁO MỐC", loop = false) {
  const safeTag = escHtml(tagText.slice(0, 18));
  return `
    <g class="${loop ? "sparrow-loop" : "sparrow-flight"}" transform="translate(0, 18)">
      <path d="M-54,6 Q-28,2 -4,8" fill="none" stroke="#FFF4B8" stroke-width="4.2" stroke-linecap="round" opacity=".76"/>
      <path d="M-6,12 L-18,6 L-14,14 L-19,18 L-6,15 Z" fill="#D4952A" ${INKF}/>
      <ellipse cx="4" cy="12" rx="12.5" ry="8" fill="#F6CA52" ${INK2}/>
      <g class="wing-flap"><path d="M0,9 C-6,-8 8,-14 14,2 C10,7 4,9 0,9 Z" fill="#E6A932" ${INK2}/></g>
      <circle cx="15" cy="9" r="5.2" fill="#F8D765" ${INK2}/>
      <circle cx="17" cy="8" r="1.4" fill="#261F1B"/>
      <polygon points="20,8 27,10.5 20,12.5" fill="#DC5E32" ${INKF}/>
      <g transform="translate(4, 22)">
        <rect x="-26" y="-6" width="66" height="16" rx="4" fill="#FFF7DE" stroke="#C4452C" stroke-width="1.5"/>
        <text x="7" y="5" text-anchor="middle" font-family="${FONT}" font-size="8.2" font-weight="800" fill="#C4452C">${safeTag}</text>
      </g>
    </g>`;
}

export function buildHeroFlag(label = "FC") {
  return `
    <path d="M20,6 L18,142" fill="none" stroke="#261F1B" stroke-width="5.2" stroke-linecap="round"/>
    <path d="M20,6 L18,142" fill="none" stroke="#7A5C3E" stroke-width="2.8" stroke-linecap="round"/>
    <g class="rig-sway" style="--ox:22%;--oy:8%;animation-duration:2.2s">
      <path d="M8,16 L54,11" fill="none" stroke="#261F1B" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M12,17 L50,12 C54,32 63,56 72,82 L58,76 L46,84 L38,76 L26,82 C20,56 15,34 12,17 Z" fill="#DC5E32" ${INK2}/>
      <circle cx="38" cy="40" r="9.5" fill="#F8D765" ${INKF}/>
      <text x="41" y="64" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="11" fill="#FFF7E0" transform="rotate(-6 41 64)">${escHtml(label)}</text>
    </g>`;
}

/* ==================== 10 COMPLETELY DISTINCT FILM CHAPTERS (LANGLANG CINEMA) ==================== */
export const RISK_OS_SCENES = {
  /* HỒI 1: ĐỈNH TÙNG ĐIỂM DANH (Tổng quan) */
  command_patrol: {
    chapter: "Hồi 1",
    label: "Tổng quan",
    badge: "Hồi 1 · Đỉnh Tùng Điểm Danh",
    caption: "Đội hình Núi Lãng Lãng xuất quân đầu ngày — Chó Vàng tuần tra, Ếch Xanh cưỡi Bạch Mã, Tiểu Trư cầm cào điểm danh 14 khối.",
    svg: (_t = "", extra = {}) => {
      const { tod, hol } = resolveMoodOptions(extra);
      return scopeSvgIds(`
      <svg viewBox="0 -62 840 224" overflow="visible" style="width:100%;height:100%;display:block" preserveAspectRatio="xMidYMid meet">
        ${buildSkyAtmosphere(tod, hol)}
        <!-- Cliff Pine Tree on Left & Banner Flag -->
        <g transform="translate(8, 38)">
          <path d="M22,122 C24,90 22,64 14,42 M20,76 C36,68 48,66 64,62" fill="none" stroke="#5A3F2B" stroke-width="7.5" stroke-linecap="round"/>
          <ellipse cx="18" cy="36" rx="34" ry="15" fill="#2D6A4F" ${INK2}/>
          <ellipse cx="52" cy="54" rx="28" ry="12" fill="#3D8560" ${INK2}/>
        </g>
        <g transform="translate(394, 24) scale(.76)">${buildHeroFlag("OS")}</g>
        <!-- Active Patrol & Cheer Cast -->
        <g transform="translate(60, 62) scale(.90)">${buildGuardDogInner("cp-gd", "patrol")}</g>
        <g transform="translate(182, 62) scale(.94)">${buildBoarActionInner("cp-b", "run", "cheer")}</g>
        <g transform="translate(308, 60) scale(.92)">${buildEarthElderInner("cp-ee")}</g>
        <g transform="translate(426, 36) scale(.92)">${buildFrogOnPonyInner("cp-fp", "cheer")}</g>
        <g transform="translate(566, 58) scale(.92)">${buildWeaselActionInner("cp-w", "abacus", "focused")}</g>
        <g transform="translate(686, 40) scale(.84)">${buildGorillaActionInner("cp-g", "cheer", "cheer")}</g>
        ${buildSparrowBanner(extra.birdTag || "TIN MỚI", true)}
        ${buildHolidayOverlay(hol)}
      </svg>`);
    },
  },

  /* HỒI 2: LẦU TRANH BÊN THÁC BẠC (Báo cáo & Tracking) */
  reporting_pavilion: {
    chapter: "Hồi 2",
    label: "Báo cáo & Tracking",
    badge: "Hồi 2 · Lầu Tranh Bên Thác Bạc",
    caption: "Tiểu Trư múa bút vẽ biểu đồ bên thác nước, Chồn Vàng soi cuộn KPI, Ếch Xanh đóng dấu duyệt 14 báo cáo & 7 Dashboard.",
    svg: (_t = "", extra = {}) => {
      const { tod, hol } = resolveMoodOptions(extra);
      return scopeSvgIds(`
      <svg viewBox="0 -62 840 224" overflow="visible" style="width:100%;height:100%;display:block" preserveAspectRatio="xMidYMid meet">
        ${buildSkyAtmosphere(tod, hol)}
        <!-- Cascading Silver Waterfall & Lotus Pond on Left -->
        <g transform="translate(36, 18)">
          <path d="M0,122 L28,28 H94 L122,122 Z" fill="#6D7F85" ${INK2}/>
          <rect x="40" y="28" width="42" height="94" fill="#9CE0EA" opacity=".88"/>
          <path class="waterfall-drop" d="M48,28 V122 M60,28 V122 M72,28 V122" stroke="#FFFFFF" stroke-width="3.2" stroke-dasharray="14 10" stroke-linecap="round"/>
          <ellipse cx="62" cy="126" rx="74" ry="14" fill="#70C2CF" stroke="#2D6A78" stroke-width="1.6"/>
          <ellipse cx="32" cy="128" rx="14" ry="4" fill="#529B62" ${INKF}/>
          <circle cx="32" cy="125" r="3.6" fill="#F6A4B0"/>
        </g>
        <!-- Wooden Chart Pavilion & Hanging Pastel Dashboard Scroll -->
        <g transform="translate(278, 28)">
          <rect x="14" y="28" width="8" height="92" fill="#7A5230" ${INK2}/>
          <rect x="254" y="28" width="8" height="92" fill="#7A5230" ${INK2}/>
          <path d="M-8,30 L138,-6 L284,30 Z" fill="#2D6A4F" ${INK}/>
          <path d="M8,28 H268" stroke="#E0B046" stroke-width="3"/>
          <!-- Hanging Dashboard Board -->
          <rect x="64" y="34" width="146" height="62" rx="5" fill="#FFFDF6" ${INK2}/>
          <rect x="74" y="42" width="126" height="8" rx="2" fill="#E6F4EC"/>
          <rect x="78" y="64" width="14" height="24" rx="2" fill="#2DA44E"/>
          <rect x="98" y="56" width="14" height="32" rx="2" fill="#0969DA"/>
          <rect x="118" y="70" width="14" height="18" rx="2" fill="#D4A72C"/>
          <path d="M144,82 L158,68 L172,74 L192,54" fill="none" stroke="#CF222E" stroke-width="2.4" stroke-linecap="round"/>
        </g>
        <!-- Active Characters Painting, Inspecting & Stamping -->
        <g transform="translate(178, 60) scale(.94)">${buildBoarActionInner("rp-b", "paint", "cheer")}</g>
        <g transform="translate(362, 60) scale(.94)">${buildWeaselActionInner("rp-w", "scroll", "focused")}</g>
        <g transform="translate(506, 68) scale(.96)">${buildFrogStampInner("rp-f", "cheer")}</g>
        <g transform="translate(642, 58) scale(.94)">${buildEarthElderInner("rp-ee")}</g>
        ${buildHolidayOverlay(hol)}
      </svg>`);
    },
  },

  /* HỒI 3: HANG LỬA CHÀ NỒI LUYỆN DATA (Vận hành định kỳ) */
  monthly_cauldron: {
    chapter: "Hồi 3",
    label: "Vận hành định kỳ",
    badge: "Hồi 3 · Hang Lửa Chà Nồi Luyện Data",
    caption: "Khỉ Đột vác khối Parquet 19M dòng, Tiểu Trư quạt lửa dữ dội, Chồn Vàng bấm bàn tính đối soát chuỗi Daily & Đầu tháng M00–M20.",
    svg: (_target = "", extra = {}) => {
      const { tod, hol } = resolveMoodOptions(extra);
      return scopeSvgIds(`
      <svg viewBox="0 -62 840 224" overflow="visible" style="width:100%;height:100%;display:block" preserveAspectRatio="xMidYMid meet">
        ${buildSkyAtmosphere(tod, hol, { cavern: true })}
        <!-- Blazing Hearth Glow & Rising Sparks -->
        <ellipse cx="416" cy="112" rx="145" ry="44" fill="#F8A93C" opacity=".24"/>
        <g transform="translate(96, 36) scale(.86)">${buildGorillaActionInner("mc-g", "lift", "focused")}</g>
        <g transform="translate(226, 62) scale(.94)">${buildBoarActionInner("mc-b", "fan", "focused")}</g>
        <g transform="translate(364, 58)">
          <circle class="spark" cx="28" cy="24" r="3.4" fill="#FFE066"/>
          <circle class="spark d2" cx="56" cy="18" r="2.8" fill="#FF8C42"/>
          <circle class="spark d3" cx="76" cy="26" r="3.2" fill="#FFF4B8"/>
          <path class="flame" d="M18,94 Q32,48 46,94 Q32,82 18,94 Z" fill="#DC5E32"/>
          <path class="flame d2" d="M38,94 Q52,38 66,94 Q52,78 38,94 Z" fill="#F6C84C"/>
          <path class="flame" d="M56,94 Q70,50 84,94 Q70,82 56,94 Z" fill="#C4452C"/>
          <path d="M10,38 H94 C97,68 78,82 52,82 C26,82 7,68 10,38 Z" fill="#2E2B28" stroke="#181513" stroke-width="2.4"/>
          <ellipse cx="52" cy="38" rx="42" ry="8" fill="#E0B046" stroke="#261F1B" stroke-width="2"/>
          <text x="52" y="65" text-anchor="middle" font-family="${FONT}" font-size="12.5" font-weight="800" fill="#F8D765">DATA</text>
        </g>
        <g transform="translate(520, 58) scale(.94)">${buildWeaselActionInner("mc-w", "abacus", "focused")}</g>
        <g transform="translate(658, 58) scale(.92)">${buildMotherBoarInner("mc-m", true)}</g>
        ${extra.birdFlight ? buildSparrowBanner(extra.birdTag || "BÁO TIẾN ĐỘ") : ""}
        ${buildHolidayOverlay(hol)}
      </svg>`);
    },
  },

  /* HỒI 4: CỔ THỤ LINH TUYỀN ĐÀM ĐẠO (Kho tri thức & Danh mục chuẩn) */
  knowledge_banyan: {
    chapter: "Hồi 4",
    label: "Kho tri thức",
    badge: "Hồi 4 · Cổ Thụ Linh Tuyền Đàm Đạo",
    caption: "Cây Đa Tri Thức tỏa mạng 687 nút sáng bên suối ngọc — Ông Thổ Địa truyền đạo, Chồn Vàng mở cuộn 139 chỉ số, Tiểu Trư chép bài học.",
    svg: (_t = "", extra = {}) => {
      const { tod, hol } = resolveMoodOptions(extra);
      return scopeSvgIds(`
      <svg viewBox="0 -62 840 224" overflow="visible" style="width:100%;height:100%;display:block" preserveAspectRatio="xMidYMid meet">
        ${buildSkyAtmosphere(tod, hol)}
        <!-- Reflective Spirit Spring & Stone Lantern -->
        <ellipse cx="420" cy="144" rx="180" ry="16" fill="#7AC8D4" opacity=".55"/>
        <g transform="translate(88, 92)">
          <rect x="6" y="22" width="16" height="32" rx="2" fill="#8C8B84" ${INK2}/>
          <rect x="2" y="10" width="24" height="14" rx="2" fill="#FFF4B8" stroke="#5A5852" stroke-width="2"/>
          <polygon points="14,-2 -4,12 32,12" fill="#6E6D66" ${INK2}/>
        </g>
        <!-- Ancient Giant Banyan with Glowing Knowledge Graph -->
        <g transform="translate(320, 26)">
          <path d="M88,122 C84,90 80,74 68,56 M102,122 C106,90 110,74 122,56 M95,122 V52" stroke="#6E4E32" stroke-width="10" stroke-linecap="round"/>
          <!-- Hanging Banyan Vines -->
          <path d="M36,64 Q34,88 38,108 M152,64 Q156,86 150,106" fill="none" stroke="#4D7E58" stroke-width="2.2" stroke-dasharray="4 2"/>
          <ellipse cx="95" cy="46" rx="98" ry="38" fill="#32704D" stroke="#261F1B" stroke-width="2"/>
          <ellipse cx="56" cy="40" rx="48" ry="26" fill="#4B9264" opacity=".90"/>
          <ellipse cx="136" cy="42" rx="46" ry="24" fill="#276042" opacity=".88"/>
          <path class="banyan-pulse" d="M36,46 L95,28 L154,46 L95,64 Z M95,28 L95,64 M36,46 L154,46" fill="none" stroke="#FFE57F" stroke-width="2.2"/>
          <circle cx="36" cy="46" r="6.5" fill="#F6D05C" ${INKF}/><circle cx="95" cy="28" r="7.5" fill="#DC5E32" ${INKF}/>
          <circle cx="154" cy="46" r="6.5" fill="#7CE0B5" ${INKF}/><circle cx="95" cy="64" r="6.5" fill="#E1ECF5" ${INKF}/>
        </g>
        <!-- Drifting Autumn/Spring Leaves -->
        <ellipse class="leaf-drift" cx="350" cy="46" rx="4.5" ry="2.4" fill="#98D47C"/>
        <ellipse class="leaf-drift" style="animation-delay:1.4s" cx="468" cy="52" rx="4.5" ry="2.4" fill="#F6D05C"/>
        <g transform="translate(174, 58) scale(.96)">${buildEarthElderInner("kb-ee")}</g>
        <g transform="translate(558, 58) scale(.95)">${buildWeaselActionInner("kb-w", "scroll", "focused")}</g>
        <g transform="translate(676, 62) scale(.92)">${buildBoarActionInner("kb-b", "paint", "cheer")}</g>
        ${buildHolidayOverlay(hol)}
      </svg>`);
    },
  },

  /* HỒI 5: BỐN TIỂU YÊU ĐẠP MÂY THỈNH KINH FC (Dự báo) */
  fc_pilgrimage: {
    chapter: "Hồi 5",
    label: "Dự báo",
    badge: "Hồi 5 · Bốn Tiểu Yêu Đạp Mây Thỉnh Kinh FC",
    caption: "Bốn thầy trò rảo bước trên đồi gió — Khỉ Đột vác gậy đi đầu, Ếch Xanh cưỡi Bạch Mã, Tiểu Trư chạy theo cờ FC, Chồn Vàng gánh kho số.",
    svg: (_t = "", extra = {}) => {
      const { tod, hol } = resolveMoodOptions(extra);
      return scopeSvgIds(`
      <svg viewBox="0 -62 840 224" overflow="visible" style="width:100%;height:100%;display:block" preserveAspectRatio="xMidYMid meet">
        ${buildSkyAtmosphere(tod, hol, { scrollHills: true })}
        <!-- Golden Insight Arrow & Fluttering FC Banner -->
        <g class="arrow-flight" transform="translate(500, 42)">
          <path d="M-38,0 L28,0" stroke="#261F1B" stroke-width="3.4" stroke-linecap="round"/>
          <polygon points="-44,0 -30,-6 -33,0 -30,6" fill="#F4C430" ${INKF}/>
          <path d="M18,0 L28,-8 L35,-7 L26,0 L35,7 L28,8 Z" fill="#DC5E32" ${INKF}/>
        </g>
        <g transform="translate(684, 24) scale(.86)">${buildHeroFlag("FC")}</g>
        <!-- Full Marching Cast (All Articulated Moving Rigs!) -->
        <g transform="translate(110, 34) scale(.88)">${buildGorillaActionInner("fc-g", "march", "cheer")}</g>
        <g transform="translate(262, 34) scale(.96)">${buildFrogOnPonyInner("fc-fp", "serene")}</g>
        <g transform="translate(422, 60) scale(.96)">${buildBoarActionInner("fc-b", "run", "cheer")}</g>
        <g transform="translate(556, 54) scale(.96)">${buildWeaselActionInner("fc-w", "walk", "focused")}</g>
        ${buildHolidayOverlay(hol)}
      </svg>`);
    },
  },

  /* HỒI 6: ĐÀI TRỐNG SƯỜN MÂY PHÁT THẺ LỆNH (Giao việc) */
  dispatch_cliff: {
    chapter: "Hồi 6",
    label: "Giao việc",
    badge: "Hồi 6 · Đài Trống Sườn Mây Phát Thẻ Lệnh",
    caption: "Tiểu Trư nổi trống lệnh vang đồi, Quạ Đốc Công sải cánh thả thẻ GV-*, Ếch Xanh đóng dấu nhận bài, Chồn Vàng bấm bàn tính hạn nộp.",
    svg: (_t = "", extra = {}) => {
      const { tod, hol } = resolveMoodOptions(extra);
      return scopeSvgIds(`
      <svg viewBox="0 -62 840 224" overflow="visible" style="width:100%;height:100%;display:block" preserveAspectRatio="xMidYMid meet">
        ${buildSkyAtmosphere(tod, hol)}
        <!-- Wooden Watchtower & Crimson War Drum with Sound Rings -->
        <g transform="translate(54, 52)">
          <rect x="6" y="76" width="128" height="12" rx="3" fill="#7A5230" ${INK2}/>
          <rect x="20" y="88" width="10" height="24" fill="#5A3C22"/><rect x="108" y="88" width="10" height="24" fill="#5A3C22"/>
          <!-- Giant Crimson War Drum -->
          <g transform="translate(40, 26)">
            <circle class="drum-ring" cx="28" cy="24" r="24" fill="none" stroke="#FFE066" stroke-width="2.4"/>
            <ellipse cx="28" cy="24" rx="26" ry="20" fill="#C4452C" ${INK}/>
            <ellipse cx="28" cy="24" rx="18" ry="14" fill="#FFF3D2" ${INK2}/>
            <text x="28" y="28" text-anchor="middle" font-family="${FONT}" font-size="9.5" font-weight="800" fill="#B83B28">LỆNH</text>
          </g>
        </g>
        <!-- Magic Delivery Arc -->
        <path class="magic-stream" d="M265,58 C345,26 435,34 510,70" fill="none" stroke="#E0B046" stroke-width="3.6" stroke-linecap="round"/>
        <!-- Swooping Crow Carrying GV Tag Overhead -->
        <g transform="translate(290, 22) scale(.96)">${buildCrowFlyInner("dc-crf")}</g>
        <!-- Drumming Boar, Stamping Frog, Abacus Weasel -->
        <g transform="translate(152, 60) scale(.92)">${buildBoarActionInner("dc-b", "drum", "cheer")}</g>
        <g transform="translate(504, 68) scale(.98)">${buildFrogStampInner("dc-f", "focused")}</g>
        <g transform="translate(658, 58) scale(.94)">${buildWeaselActionInner("dc-w", "abacus", "focused")}</g>
        ${buildHolidayOverlay(hol)}
      </svg>`);
    },
  },

  /* HỒI 7: PHÁP ĐÀI KÍNH CHIẾU YÊU 7 TRỤC (Phản biện) */
  debate_arena: {
    chapter: "Hồi 7",
    label: "Phản biện",
    badge: "Hồi 7 · Pháp Đài Kính Chiếu Yêu 7 Trục",
    caption: "Pháp Sư Sơn Quân kết ấn chiếu Kính Đồng 7 Trục trên thạch đài, Ếch Xanh cầm ấn đối chứng, Chồn Vàng soi công thức bắt điểm hở.",
    svg: (_t = "", extra = {}) => {
      const { tod, hol } = resolveMoodOptions(extra);
      return scopeSvgIds(`
      <svg viewBox="0 -62 840 224" overflow="visible" style="width:100%;height:100%;display:block" preserveAspectRatio="xMidYMid meet">
        ${buildSkyAtmosphere(tod, hol)}
        <!-- Stone Debate Terrace & Twin Torch Braziers -->
        <path d="M110,148 L140,126 H700 L730,148 Z" fill="#9E9A8E" ${INK2}/>
        <g transform="translate(118, 72)">
          <rect x="0" y="24" width="16" height="40" fill="#7D7A70" ${INK2}/>
          <path class="flame" d="M2,24 Q8,2 14,24 Z" fill="#F4A836"/>
        </g>
        <g transform="translate(706, 72)">
          <rect x="0" y="24" width="16" height="40" fill="#7D7A70" ${INK2}/>
          <path class="flame d2" d="M2,24 Q8,2 14,24 Z" fill="#F4A836"/>
        </g>
        <!-- Golden 7-Axis Beam & Dual Rotating Mandala -->
        <polygon class="mirror-beam" points="282,84 532,38 532,126" fill="#FCE88B" opacity=".38"/>
        <g transform="translate(425, 82)">
          <g class="spin-cw"><circle cx="0" cy="0" r="46" fill="none" stroke="#F4CE5C" stroke-width="2.4" stroke-dasharray="10 6"/></g>
          <g class="spin-ccw"><circle cx="0" cy="0" r="31" fill="#FCF9F2" fill-opacity=".90" stroke="#C4452C" stroke-width="2" stroke-dasharray="12 5"/></g>
          <text x="0" y="4" text-anchor="middle" font-family="${FONT}" font-size="10.5" font-weight="800" fill="#C4452C">7 Trục</text>
        </g>
        <!-- Floating Verification Talismans -->
        <g class="talisman-fly" transform="translate(360, 48)"><rect x="-10" y="-12" width="20" height="24" rx="3" fill="#FFF3B8" stroke="#C4452C" stroke-width="1.4"/></g>
        <g class="talisman-fly d2" transform="translate(470, 56)"><rect x="-10" y="-12" width="20" height="24" rx="3" fill="#DAFBE1" stroke="#1A7F37" stroke-width="1.4"/></g>
        <g transform="translate(178, 52) scale(.96)">${buildTigerCastInner("da-ts")}</g>
        <g transform="translate(550, 66) scale(.96)">${buildFrogStampInner("da-f", "focused")}</g>
        <g transform="translate(652, 56) scale(.94)">${buildWeaselActionInner("da-w", "scroll", "focused")}</g>
        ${buildHolidayOverlay(hol)}
      </svg>`);
    },
  },

  /* HỒI 8: CẦU TREO ĐÈN LỒNG ĐƯA THƯ BÌNH AN (Xuất bản & Git) */
  git_relay: {
    chapter: "Hồi 8",
    label: "Xuất bản & Git",
    badge: "Hồi 8 · Cầu Treo Đèn Lồng Đưa Thư Bình An",
    caption: "Chó Vàng giơ khiên gác cổng PR xanh, Tiểu Trư chạy qua cầu đèn lồng đưa bản ký, Mẹ Heo vẫy tay tiễn Chim Sẻ gửi tin về đội.",
    svg: (_target = "", extra = {}) => {
      const { tod, hol } = resolveMoodOptions(extra);
      return scopeSvgIds(`
      <svg viewBox="0 -62 840 224" overflow="visible" style="width:100%;height:100%;display:block" preserveAspectRatio="xMidYMid meet">
        ${buildSkyAtmosphere(tod, hol)}
        <!-- Canyon River & Wooden Suspension Bridge with Hanging Lanterns -->
        <path d="M260,134 Q420,148 580,134 V162 H260 Z" fill="#5CB4C8" opacity=".68"/>
        <g transform="translate(274, 42)">
          <rect x="6" y="10" width="12" height="92" rx="3" fill="#7A5B3E" ${INK2}/>
          <rect x="242" y="10" width="12" height="92" rx="3" fill="#7A5B3E" ${INK2}/>
          <path d="M-4,18 L264,18 L250,6 L10,6 Z" fill="#C4452C" ${INK}/>
          <path d="M18,22 Q130,52 242,22" fill="none" stroke="#5A3C22" stroke-width="2.2"/>
          <path class="magic-stream" d="M18,86 H242" stroke="#F4CE5C" stroke-width="4.5" stroke-linecap="round"/>
          <!-- Swaying Bridge Lanterns -->
          <g transform="translate(82, 34)"><g class="rig-lantern"><ellipse cx="0" cy="10" rx="6.5" ry="8" fill="#FFE07D" stroke="#C4452C" stroke-width="1.6"/></g></g>
          <g transform="translate(178, 34)"><g class="rig-lantern" style="animation-delay:.6s"><ellipse cx="0" cy="10" rx="6.5" ry="8" fill="#FFE07D" stroke="#C4452C" stroke-width="1.6"/></g></g>
        </g>
        <g transform="translate(128, 58) scale(.96)">${buildGuardDogInner("gr-gd", "salute")}</g>
        <g transform="translate(362, 60) scale(.94)">${buildBoarActionInner("gr-b", "run", "cheer")}</g>
        <g transform="translate(566, 58) scale(.96)">${buildMotherBoarInner("gr-m", true)}</g>
        <g transform="translate(684, 68) scale(.94)">${buildFrogStampInner("gr-f", "cheer")}</g>
        ${buildSparrowBanner(extra.birdTag || "GỬI MAIL ĐỘI", !extra.birdFlight)}
        ${buildHolidayOverlay(hol)}
      </svg>`);
    },
  },

  /* HỒI 9: LIÊN HOA VÂN ĐÀI PHẬT TỔ ĐIỂM HÓA (Trợ lý AI & Quản trị) */
  ai_magic: {
    chapter: "Hồi 9",
    label: "Trợ lý AI & Quản trị",
    badge: "Hồi 9 · Liên Hoa Vân Đài Phật Tổ Điểm Hóa",
    caption: "Phật Tổ Như Lai tọa liên hoa giữa biển mây, Hồ Lô Tiên rót luồng sáng trí tuệ điểm hóa bộ ba thực thi 15 công cụ AI.",
    svg: (_t = "", extra = {}) => {
      const { tod, hol } = resolveMoodOptions(extra);
      return scopeSvgIds(`
      <svg viewBox="0 -62 840 224" overflow="visible" style="width:100%;height:100%;display:block" preserveAspectRatio="xMidYMid meet">
        ${buildSkyAtmosphere(tod, hol)}
        <!-- Radiant Celestial Aura & Sea of Auspicious Clouds -->
        <ellipse cx="260" cy="76" rx="220" ry="64" fill="#FFF2B8" opacity=".32"/>
        <g class="cloud-bob">
          <path d="M20,148 C34,126 78,122 104,136 C132,118 192,118 220,136 C250,122 308,124 336,144 V162 H20 Z" fill="#FFF8E2" opacity=".82"/>
          <path d="M470,148 C492,126 544,124 576,138 C606,122 666,120 698,136 C734,122 790,126 820,146 V162 H470 Z" fill="#FFF8E2" opacity=".76"/>
        </g>
        <g class="feather-orbit" transform="translate(188, 18)"><path d="M0,12 Q18,-6 40,-2" fill="none" stroke="#F4BE37" stroke-width="3" stroke-linecap="round"/></g>
        <g class="feather-orbit d2" transform="translate(556, 22)"><path d="M0,12 Q16,-5 36,-1" fill="none" stroke="#E0A526" stroke-width="3" stroke-linecap="round"/></g>
        <path class="magic-stream" d="M292,72 C355,44 415,52 496,74" fill="none" stroke="#F7D154" stroke-width="5.2" stroke-linecap="round" opacity=".88"/>
        <!-- Buddha on Lotus Throne + Floating Golden Gourd -->
        <g transform="translate(72, 36) scale(1.12)">${buildBuddhaInner("am-bd")}</g>
        <g class="rig-orb" transform="translate(220, 38)">
          <path d="M32,8 H40 M36,8 V14" stroke="#5A3A1A" stroke-width="3" stroke-linecap="round"/>
          <path d="M36,14 C27,14 23,20 23,26 C23,30 26,33 29,35 C22,38 18,44 18,51 C18,59 26,63 36,63 C46,63 54,59 54,51 C54,44 50,38 43,35 C46,33 49,30 49,26 C49,20 45,14 36,14 Z" fill="#F2C84B" ${INK}/>
          <path d="M28,35 H44" stroke="#C4452C" stroke-width="3.6" stroke-linecap="round"/>
        </g>
        <g transform="translate(362, 62) scale(.92)">${buildBoarActionInner("am-b", "paint", "cheer")}</g>
        <g transform="translate(508, 68) scale(.96)">${buildFrogInner("am-f", "serene")}</g>
        <g transform="translate(632, 58) scale(.94)">${buildWeaselActionInner("am-w", "scroll", "focused")}</g>
        ${buildHolidayOverlay(hol)}
      </svg>`);
    },
  },

  /* HỒI 10: ĐỒI THÔNG LỬA TRẠI CANH 7 NGỌC (Chạy ngầm) */
  bg_watch: {
    chapter: "Hồi 10",
    label: "Chạy ngầm",
    badge: "Hồi 10 · Đồi Thông Lửa Trại Canh 7 Ngọc",
    caption: "Bếp lửa ấm giữa đồi thông canh tiến trình chạy ngầm — 7 viên ngọc tiến độ bay quanh nồi, Chó Vàng tuần tra và Chim Sẻ báo mốc.",
    svg: (_target = "", extra = {}) => {
      const { tod, hol } = resolveMoodOptions(extra);
      const orbs = [
        [292, 48, "#FFE066", 0], [336, 30, "#7CE0B5", 0.4], [392, 20, "#9CE5FF", 0.8],
        [454, 20, "#FF9E8A", 1.2], [508, 32, "#FFE066", 1.6], [546, 52, "#C7A6FF", 2.0], [422, 42, "#FFFFFF", 0.2],
      ].map(([ox, oy, oc, od]) =>
        `<circle class="rig-orb" style="animation-delay:${od}s" cx="${ox}" cy="${oy}" r="4.6" fill="${oc}" opacity=".9"/>`
      ).join("");
      return scopeSvgIds(`
      <svg viewBox="0 -62 840 224" overflow="visible" style="width:100%;height:100%;display:block" preserveAspectRatio="xMidYMid meet">
        ${buildSkyAtmosphere(tod, hol)}
        <!-- Pine Ridge Silhouette & Cozy Camp Tent -->
        <g transform="translate(32, 72)">
          <polygon points="36,0 4,66 68,66" fill="#D89E54" ${INK2}/>
          <polygon points="36,24 22,66 50,66" fill="#4A3520"/>
        </g>
        <ellipse cx="421" cy="126" rx="126" ry="34" fill="#FFAF40" opacity=".24"/>
        ${orbs}
        <g transform="translate(168, 62) scale(.94)">${buildBoarActionInner("bg-b", "fan", "cheer")}</g>
        <g transform="translate(370, 68)">
          <circle class="spark" cx="30" cy="18" r="3" fill="#FFE066"/>
          <circle class="spark d2" cx="68" cy="16" r="2.6" fill="#FF8C42"/>
          <path class="flame" d="M18,84 Q32,48 46,84 Q32,74 18,84 Z" fill="#DC5E32"/>
          <path class="flame d2" d="M36,84 Q51,40 66,84 Q51,72 36,84 Z" fill="#F6C84C"/>
          <path d="M12,32 H90 C93,60 76,74 51,74 C26,74 9,60 12,32 Z" fill="#2E2B28" stroke="#181513" stroke-width="2.2"/>
          <ellipse cx="51" cy="32" rx="39" ry="7.5" fill="#E0B046" stroke="#261F1B" stroke-width="1.8"/>
          <text x="51" y="57" text-anchor="middle" font-family="${FONT}" font-size="13.5" font-weight="800" fill="#F8D765">${escHtml(String(extra.pct || 78))}%</text>
        </g>
        <g transform="translate(544, 68) scale(.96)">${buildFrogInner("bg-f", "serene")}</g>
        <g transform="translate(656, 58) scale(.92)">${buildGuardDogInner("bg-gd", "patrol")}</g>
        ${extra.birdFlight ? buildSparrowBanner(extra.birdTag || "CẬP NHẬT") : ""}
        ${buildHolidayOverlay(hol)}
      </svg>`);
    },
  },
};
