/* FC Workbench Production App — Live Flask API + SSE Jobs + Claude CLI + 60fps Langlang SVG Rigs */
import {
  TIME_OF_DAY_META,
  HOLIDAY_META,
  detectTimeOfDay,
  detectHoliday,
  buildSkyAtmosphere,
  buildHolidayOverlay,
  buildSparrowBanner,
  buildHeroFlag,
  buildBoarActionInner,
  buildFrogStampInner,
  buildFrogOnPonyInner,
  buildWeaselActionInner,
  buildGorillaActionInner,
  buildTigerCastInner,
  buildEarthElderInner,
  buildGuardDogInner,
  buildTigerSageStand,
  buildEarthElderStand,
  buildGuardDogStand,
} from "./mockup/characters_and_scenes.js?v=17";
import { IS_STATIC_DEMO, installFcStaticDemoFetch } from "./fc_static_demo.js?v=12";

installFcStaticDemoFetch();

(() => {
  "use strict";

  const $ = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => [...p.querySelectorAll(s)];
  const ic = (id, lg = false) => `<svg class="${lg ? "ll-ic-lg" : "ll-ic"}"><use href="#${id}"/></svg>`;

  function escHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = null;
  function showToast(msg, isErr = false) {
    const box = $("#toast-box");
    box.textContent = msg;
    box.style.borderColor = isErr ? "var(--ll-cinnabar)" : "var(--ll-pine)";
    box.style.background = isErr ? "var(--ll-cinnabar-soft)" : "var(--ll-panel)";
    box.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => box.classList.add("hidden"), 4200);
  }

  // ==================== 0. 60FPS ARTICULATED 2D VECTOR SVG RIGS (ZERO CJK) ====================
  let svgUid = 0;
  function scopeSvgIds(svgStr) {
    if (!svgStr || svgStr.indexOf('id="') < 0) return svgStr;
    const suffix = "__u" + (++svgUid);
    const ids = {};
    const out = svgStr.replace(/\bid="([^"]+)"/g, (_, id) => {
      ids[id] = id + suffix;
      return 'id="' + ids[id] + '"';
    });
    return out
      .replace(/url\(#([^)]+)\)/g, (m, id) => (ids[id] ? "url(#" + ids[id] + ")" : m))
      .replace(/((?:xlink:)?href=")#([^"]+)"/g, (m, pfx, id) => (ids[id] ? pfx + "#" + ids[id] + '"' : m));
  }

  const INK = 'stroke="#261F1B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  const INK2 = 'stroke="#261F1B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"';
  const INKF = 'stroke="#261F1B" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"';
  const wrapSvg = (w, h, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" height="100%" overflow="visible">${inner}</svg>`;

  function boarDefs(p) {
    return `<defs>
      <linearGradient id="${p}-fur" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#AD7B54"/><stop offset="52%" stop-color="#9C6C48"/><stop offset="100%" stop-color="#7D5335"/></linearGradient>
      <linearGradient id="${p}-pants" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4FA078"/><stop offset="55%" stop-color="#448764"/><stop offset="100%" stop-color="#2E654B"/></linearGradient>
      <linearGradient id="${p}-gourd" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E8D06B"/><stop offset="100%" stop-color="#D8BC55"/></linearGradient>
    </defs>`;
  }
  function boarFace(cx, cy, delay) {
    const d = delay ? ` style="animation-delay:${delay}s"` : "";
    return `
      <g transform="translate(${cx - 10},${cy - 18})"><g class="rig-ear-l">
        <path d="M-4,4 L-2,-11 L6,2 Z" fill="#9C6C48" ${INK2}/><path d="M-2,2 L-1,-7 L3,1 Z" fill="#C68572"/>
      </g></g>
      <g transform="translate(${cx + 10},${cy - 18})"><g class="rig-ear-r">
        <path d="M-6,2 L2,-11 L4,4 Z" fill="#9C6C48" ${INK2}/><path d="M-3,1 L1,-7 L2,2 Z" fill="#C68572"/>
      </g></g>
      <path d="M${cx - 5},${cy - 19} L${cx - 6},${cy - 22} M${cx},${cy - 19} L${cx},${cy - 23} M${cx + 5},${cy - 19} L${cx + 6},${cy - 22}" stroke="#2A2018" stroke-width="1.2" stroke-linecap="round"/>
      <g class="rig-blink"${d}>
        <circle cx="${cx - 6}" cy="${cy - 6}" r="3.6" fill="#E8DF52" ${INKF}/><circle cx="${cx - 6}" cy="${cy - 5.8}" r="1.15" fill="#1E1915"/>
        <circle cx="${cx + 6}" cy="${cy - 6}" r="3.6" fill="#E8DF52" ${INKF}/><circle cx="${cx + 6}" cy="${cy - 5.8}" r="1.15" fill="#1E1915"/>
      </g>
      <path d="M${cx - 13},${cy + 6} C${cx - 18},${cy + 5} ${cx - 21},${cy - 1} ${cx - 19},${cy - 5} C${cx - 17},${cy - 1} ${cx - 14},${cy + 2} ${cx - 9},${cy + 3} Z" fill="#F6F3E6" ${INKF}/>
      <path d="M${cx + 13},${cy + 6} C${cx + 18},${cy + 5} ${cx + 21},${cy - 1} ${cx + 19},${cy - 5} C${cx + 17},${cy - 1} ${cx + 14},${cy + 2} ${cx + 9},${cy + 3} Z" fill="#F6F3E6" ${INKF}/>
      <ellipse cx="${cx}" cy="${cy + 2}" rx="5.5" ry="4" fill="#DF8B75" ${INKF}/>
      <ellipse cx="${cx - 2}" cy="${cy + 2.2}" rx="1.1" ry="1.8" fill="#3B211A"/><ellipse cx="${cx + 2}" cy="${cy + 2.2}" rx="1.1" ry="1.8" fill="#3B211A"/>
      <path d="M${cx - 8},${cy + 6.5} Q${cx},${cy + 5} ${cx + 8},${cy + 6.5}" fill="none" stroke="#261F1B" stroke-width="1.35" stroke-linecap="round"/>`;
  }
  function buildBoarStand(p = "b-s") {
    return scopeSvgIds(wrapSvg(94, 94, `
      ${boarDefs(p)}
      <ellipse class="rig-shadow" cx="54" cy="90" rx="22" ry="3.8" fill="#2A441A" opacity=".32"/>
      <g class="rig-idle-body">
        <g transform="translate(71,52) rotate(24)">
          <path d="M0,-8 C3,-8 4,-4 2.5,-1 C5,1 6,5 4,8 C2,10 -2,10 -4,8 C-6,5 -5,1 -2.5,-1 C-4,-4 -3,-8 0,-8 Z" fill="url(#${p}-gourd)" ${INK2}/>
          <path d="M-2.5,-1 H2.5" stroke="#9C4835" stroke-width="1.6"/>
        </g>
        <path d="M40,62 H68 L72,85 H59 L55,74 L51,85 H39 Z" fill="url(#${p}-pants)" ${INK}/>
        <ellipse cx="45" cy="87.5" rx="6.2" ry="3" fill="#35302B" ${INK2}/><ellipse cx="66" cy="87.5" rx="6.5" ry="3" fill="#35302B" ${INK2}/>
        <g class="rig-idle-arm" style="transform-origin:38% 55%">
          <path d="M11,11 L15,90" fill="none" stroke="#261F1B" stroke-width="4.4" stroke-linecap="round"/>
          <path d="M11,11 L15,90" fill="none" stroke="#7A5B3E" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M2,13 L15,10 L14,13 L11,18 M8,12 L6,18 M5,13 L3,18 M2,13 L1,17" fill="none" stroke="#261F1B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M40,51 L15,52 C12,52 12,57 15,57 L40,57 Z" fill="url(#${p}-fur)" ${INK}/>
          <circle cx="13.5" cy="54.5" r="3.4" fill="#9C6C48" ${INK2}/>
        </g>
        <path d="M39,24 C39,14 69,14 69,24 L70,63 C60,66 48,66 38,63 Z" fill="url(#${p}-fur)" ${INK}/>
        <path d="M68,50 C77,53 81,58 75,63 L67,64 L66,58 L71,58 C73,57 71,55 68,54 Z" fill="url(#${p}-fur)" ${INK}/>
        <path d="M43,49 L68,61" stroke="#38281D" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M37,48 Q54,56 71,48 Q64,56 54,57 Q44,56 37,48 Z" fill="#328273" ${INK2}/>
        <path d="M51,55 L46,62 L51,61 L54,56 L57,62 L61,60 L56,55 Z" fill="#328273" ${INK2}/>
        <path d="M38,62 Q54,66 70,62" fill="none" stroke="#9C4835" stroke-width="3.2" stroke-linecap="round"/>
        <g class="rig-head" style="transform-origin:57% 36%">${boarFace(54, 34, -0.5)}</g>
      </g>`));
  }
  function buildBoarWalkInner(p = "b-w") {
    return `
      ${boarDefs(p)}
      <ellipse class="rig-walk-shd" cx="56" cy="90" rx="22" ry="3.8" fill="#2A441A" opacity=".32"/>
      <g class="rig-leg-b"><path d="M56,63 L60,84 H70 L66,63 Z" fill="#2E654B" ${INK}/><ellipse cx="65" cy="87" rx="6" ry="3" fill="#2B2622" ${INK2}/></g>
      <g class="rig-leg-a"><path d="M44,63 L40,84 H50 L54,63 Z" fill="url(#${p}-pants)" ${INK}/><ellipse cx="44" cy="87" rx="6" ry="3" fill="#35302B" ${INK2}/></g>
      <g class="rig-walk-body">
        <g transform="translate(74,52) rotate(18)"><g class="rig-sway" style="--ox:50%;--oy:10%;animation-duration:1.1s">
          <path d="M0,-8 C3,-8 4,-4 2.5,-1 C5,1 6,5 4,8 C2,10 -2,10 -4,8 C-6,5 -5,1 -2.5,-1 C-4,-4 -3,-8 0,-8 Z" fill="url(#${p}-gourd)" ${INK2}/>
          <path d="M-2.5,-1 H2.5" stroke="#9C4835" stroke-width="1.5"/>
        </g></g>
        <g class="rig-arm-b"><path d="M66,51 C74,56 76,64 72,69 L66,66 C69,62 67,58 63,55 Z" fill="#7D5335" ${INK2}/></g>
        <path d="M41,23 C41,14 69,14 69,24 L70,64 C60,67 48,67 39,64 Z" fill="url(#${p}-fur)" ${INK}/>
        <path d="M39,48 Q55,55 70,48 Q64,56 54,56 Q44,56 39,48 Z" fill="#328273" ${INK2}/>
        <g transform="translate(68,49)"><g class="rig-sway" style="--ox:10%;--oy:40%;animation-duration:.9s"><path d="M0,0 L11,-3 L9,4 L0,4 Z" fill="#328273" ${INKF}/></g></g>
        <path d="M39,63 Q55,67 70,63" fill="none" stroke="#9C4835" stroke-width="3.2" stroke-linecap="round"/>
        <g class="rig-head" style="transform-origin:52% 36%">${boarFace(53, 34, -1.6)}</g>
        <g class="rig-arm-a" style="transform-origin:48% 55%">
          <g transform="translate(52,48) rotate(-18)">
            <path d="M-40,0 L36,0" stroke="#261F1B" stroke-width="4.4" stroke-linecap="round"/>
            <path d="M-40,0 L36,0" stroke="#7A5B3E" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M-42,-8 L-38,5 M-42,-7 L-47,-4 M-41,-3 L-46,0 M-40,1 L-45,4 M-39,4 L-44,7" fill="none" stroke="#261F1B" stroke-width="2.3" stroke-linecap="round"/>
          </g>
          <path d="M51,54 C44,57 38,55 37,50 L43,49 C45,51 48,52 52,51 Z" fill="url(#${p}-fur)" ${INK2}/>
          <circle cx="40" cy="51" r="3.4" fill="#9C6C48" ${INK2}/>
        </g>
      </g>`;
  }

  function frogDefs(p) {
    return `<defs>
      <linearGradient id="${p}-skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#92AD66"/><stop offset="60%" stop-color="#839E59"/><stop offset="100%" stop-color="#66803F"/></linearGradient>
      <linearGradient id="${p}-throat" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E7EFE0"/><stop offset="55%" stop-color="#DCE4CE"/><stop offset="100%" stop-color="#CFC9AF"/></linearGradient>
      <linearGradient id="${p}-robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#C5C184"/><stop offset="100%" stop-color="#B4AF6F"/></linearGradient>
      <linearGradient id="${p}-kasaya" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#D95232"/><stop offset="100%" stop-color="#C84328"/></linearGradient>
    </defs>`;
  }
  function frogHead(p, cx, cy, delay) {
    const d = delay ? ` style="animation-delay:${delay}s"` : "";
    return `<g transform="translate(${cx},${cy})"><g class="rig-head">
      <path d="M-14,-4 C-18,6 -19,16 -17,24 L-12,24 C-13,15 -13,6 -10,-3 Z" fill="#C84B35" ${INKF}/>
      <path d="M14,-4 C18,6 19,16 17,24 L12,24 C13,15 13,6 10,-3 Z" fill="#C84B35" ${INKF}/>
      <path d="M-16,4 C-19,-3 -18,-13 -11,-15 C-6,-17 6,-17 11,-15 C18,-13 19,-3 16,4 C17,12 10,17 0,17 C-10,17 -17,12 -16,4 Z" fill="url(#${p}-skin)" ${INK}/>
      <path d="M-15.5,3 C-7,-1 7,-1 15.5,3 C16.5,11 10,17 0,17 C-10,17 -16.5,11 -15.5,3 Z" fill="url(#${p}-throat)" ${INKF}/>
      <g class="rig-blink"${d}>
        <ellipse cx="-14" cy="-3.5" rx="4.8" ry="6.2" fill="#DCE2D3" ${INK2}/><ellipse cx="-15.2" cy="-3.2" rx="1.5" ry="2.9" fill="#1E2414"/>
        <ellipse cx="14" cy="-3.5" rx="4.8" ry="6.2" fill="#DCE2D3" ${INK2}/><ellipse cx="15.2" cy="-3.2" rx="1.5" ry="2.9" fill="#1E2414"/>
      </g>
      <path d="M-15,3 C-6,-0.5 6,-0.5 15,3" fill="none" stroke="#261F1B" stroke-width="1.5" stroke-linecap="round"/>
      <g transform="translate(0,-14)">
        <path d="M-13,4 L-15,-7 L-9,-3 L-7,-11 L-2,-4 L0,-13 L2,-4 L7,-11 L9,-3 L15,-7 L13,4 Z" fill="#C84B35" ${INK2}/>
        <rect x="-13.5" y="1.5" width="27" height="3.2" rx="1.2" fill="#D4A24C" ${INKF}/>
      </g>
    </g></g>`;
  }
  function buildFrogStandInner(p = "f-s") {
    return `
      ${frogDefs(p)}
      <ellipse class="rig-shadow" cx="39" cy="80" rx="22" ry="3.5" fill="#2A441A" opacity=".32"/>
      <g class="rig-idle-body">
        <path d="M19,44 C17,56 16,69 18,79 C30,82 48,82 60,79 C62,69 61,56 59,44 Z" fill="url(#${p}-robe)" ${INK}/>
        <path d="M18,45 L28,45 L39,55 L50,45 L60,45 L62,79 L46,79 L39,57 L22,79 L16,79 Z" fill="url(#${p}-kasaya)" ${INK}/>
        <circle cx="39" cy="56" r="3" fill="#E08E5B" ${INKF}/>
        ${frogHead(p, 39, 32, -1.2)}
        <path d="M36.5,51 C36,45 38,39 39.5,39 C41,39 42.5,45 42,51 C40.5,52.5 38,52.5 36.5,51 Z" fill="#839E59" ${INK2}/>
      </g>`;
  }
  const buildFrogStand = (p = "f-s") => scopeSvgIds(wrapSvg(78, 84, buildFrogStandInner(p)));

  function ponyDefs(p) {
    return `<defs><linearGradient id="${p}-coat" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E5E7DF"/><stop offset="62%" stop-color="#D5D7CC"/><stop offset="100%" stop-color="#B9BDB4"/></linearGradient></defs>`;
  }
  function buildPonyStandInner(p = "p-s") {
    return `
      ${ponyDefs(p)}
      <ellipse class="rig-shadow" cx="49" cy="74" rx="34" ry="4" fill="#2A441A" opacity=".28"/>
      <g transform="translate(75,32)"><g class="rig-sway" style="--ox:10%;--oy:12%;animation-duration:1.6s">
        <path d="M0,0 C11,2 17,15 15,32 L10,27 L7,34 C4,23 4,12 0,6 Z" fill="#78766A" ${INK2}/>
      </g></g>
      <path d="M31,52 L29,71 H35 L37,52 Z" fill="#B9BDB4" ${INK2}/><rect x="28.5" y="69" width="7" height="3.8" rx="1" fill="#3A3531" ${INKF}/>
      <path d="M63,52 L65,71 H71 L69,52 Z" fill="#B9BDB4" ${INK2}/><rect x="64.5" y="69" width="7" height="3.8" rx="1" fill="#3A3531" ${INKF}/>
      <path d="M38,53 L36,72 H43 L44,53 Z" fill="url(#${p}-coat)" ${INK}/><rect x="35.5" y="70" width="8" height="4" rx="1" fill="#3A3531" ${INKF}/>
      <path d="M70,52 L73,72 H80 L76,52 Z" fill="url(#${p}-coat)" ${INK}/><rect x="72.5" y="70" width="8" height="4" rx="1" fill="#3A3531" ${INKF}/>
      <g class="rig-idle-body">
        <path d="M23,36 C25,24 34,21 41,28 C51,30 65,28 74,28 C82,30 83,49 74,55 C62,59 42,59 31,54 C23,50 21,43 23,36 Z" fill="url(#${p}-coat)" ${INK}/>
        <g transform="translate(26,27)"><g class="rig-head" style="transform-origin:70% 70%;animation-duration:2.2s">
          <path d="M-2,-11 L-7,-20 L2,-14 Z" fill="#D5D7CC" ${INK2}/><path d="M4,-12 L5,-20 L9,-13 Z" fill="#D5D7CC" ${INK2}/>
          <path d="M-5,-10 C3,-15 11,-11 10,-1 C9,6 -2,12 -12,14 C-19,14 -23,10 -22,4 C-21,-2 -12,-5 -5,-10 Z" fill="url(#${p}-coat)" ${INK}/>
          <g class="rig-blink" style="animation-delay:-2.1s"><circle cx="-7" cy="-2" r="2.8" fill="#FAF8F0" ${INKF}/><circle cx="-7.5" cy="-1.6" r="1.35" fill="#261F1B"/></g>
        </g></g>
      </g>`;
  }
  function buildFrogOnPonyWalkInner(p = "fp-w") {
    return `
      ${frogDefs(p)}${ponyDefs(p + "-h")}
      <ellipse class="rig-walk-shd" cx="68" cy="121" rx="40" ry="5" fill="#2A441A" opacity=".32"/>
      <g class="rig-trot-b"><path d="M41,94 L38,116 H45 L48,94 Z" fill="#B9BDB4" ${INK2}/></g>
      <g class="rig-trot-a"><path d="M87,94 L84,116 H91 L94,94 Z" fill="#B9BDB4" ${INK2}/></g>
      <g class="rig-trot-a"><path d="M49,95 L47,118 H54 L56,95 Z" fill="url(#${p}-h-coat)" ${INK}/></g>
      <g class="rig-trot-b"><path d="M96,95 L99,118 H106 L103,95 Z" fill="url(#${p}-h-coat)" ${INK}/></g>
      <g class="rig-walk-body">
        <path d="M32,74 C34,60 44,56 52,67 C65,71 84,70 98,69 C108,71 110,92 98,98 C84,103 55,103 42,98 C32,94 30,84 32,74 Z" fill="url(#${p}-h-coat)" ${INK}/>
        <g transform="translate(36,64)"><g class="rig-head" style="transform-origin:75% 75%;animation-duration:1.7s">
          <path d="M-3,-13 L-9,-23 L1,-16 Z" fill="#D5D7CC" ${INK2}/>
          <path d="M-6,-11 C2,-17 12,-12 11,-1 C10,7 -2,14 -14,16 C-22,16 -27,11 -26,4 C-25,-2 -14,-6 -6,-11 Z" fill="url(#${p}-h-coat)" ${INK}/>
          <circle cx="-8" cy="-2" r="3" fill="#FAF8F0" ${INKF}/><circle cx="-8.6" cy="-1.5" r="1.4" fill="#261F1B"/>
        </g></g>
        <path d="M55,70 H92 L95,90 H52 Z" fill="#D1A04E" ${INK2}/>
        <path d="M56,49 C64,47 80,47 88,49 L92,82 C80,87 64,87 52,82 Z" fill="url(#${p}-robe)" ${INK}/>
        <path d="M55,50 L64,50 L72,58 L81,50 L89,50 L92,82 L78,82 L72,60 L58,82 L52,82 Z" fill="url(#${p}-kasaya)" ${INK}/>
        ${frogHead(p, 72, 36, -0.8)}
      </g>`;
  }

  function gorillaDefs(p) {
    return `<defs>
      <linearGradient id="${p}-fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#433B34"/><stop offset="50%" stop-color="#362F29"/><stop offset="100%" stop-color="#29231E"/></linearGradient>
      <linearGradient id="${p}-mask" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E87138"/><stop offset="100%" stop-color="#DC682F"/></linearGradient>
      <linearGradient id="${p}-scarf" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#B0B387"/><stop offset="100%" stop-color="#9D9C70"/></linearGradient>
      <linearGradient id="${p}-skirt" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E3B548"/><stop offset="100%" stop-color="#D5A438"/></linearGradient>
      <linearGradient id="${p}-pants" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6F9096"/><stop offset="100%" stop-color="#5B7A80"/></linearGradient>
    </defs>`;
  }
  function gorillaHead(p, cx, cy, delay, faceLeft) {
    const d = delay ? ` style="animation-delay:${delay}s"` : "";
    return `<g transform="translate(${cx},${cy}) scale(${faceLeft ? -1 : 1},1)"><g class="rig-head">
      <g transform="translate(0,-19)"><g class="rig-sway" style="--ox:50%;--oy:95%;animation-duration:2.1s">
        <path d="M-1,0 C-10,-21 -30,-22 -44,-3 C-32,-14 -14,-14 -3,1 Z" fill="#D8C374" ${INK2}/>
        <path d="M1,0 C11,-20 33,-21 48,-4 C34,-14 15,-13 3,1 Z" fill="#D8C374" ${INK2}/>
      </g></g>
      <path d="M-7,-17 L-5,-23 L0,-21 L5,-23 L7,-17 Z" fill="#C84328" ${INKF}/>
      <path d="M-8,-15 Q0,-19 8,-15 L7,-12 Q0,-15 -7,-12 Z" fill="#E0B046" ${INKF}/>
      <path d="M-16,-2 C-17,-14 -8,-18 0,-18 C8,-18 17,-14 16,-2 C18,6 15,15 0,17 C-15,15 -18,6 -16,-2 Z" fill="url(#${p}-fur)" ${INK}/>
      <path d="M0,-8 C-4,-13 -12,-10 -12,-3 C-12,2 -14,5 -11,8 L0,15 L11,8 C14,5 12,2 12,-3 C12,-10 4,-13 0,-8 Z" fill="url(#${p}-mask)" stroke="#E4DFD3" stroke-width="2.1" stroke-linejoin="round"/>
      <g class="rig-blink"${d}>
        <circle cx="-4.8" cy="-2" r="3.4" fill="#FFFFFF" ${INKF}/><circle cx="-4.8" cy="-2" r="0.95" fill="#1A1614"/>
        <circle cx="4.8" cy="-2" r="3.4" fill="#FFFFFF" ${INKF}/><circle cx="4.8" cy="-2" r="0.95" fill="#1A1614"/>
      </g>
      <path d="M-9.5,6.8 Q0,6.2 9.5,6.8" fill="none" stroke="#2B1810" stroke-width="1.5" stroke-linecap="round"/>
    </g></g>`;
  }
  function buildGorillaStand(p = "g-s") {
    return scopeSvgIds(wrapSvg(116, 132, `
      ${gorillaDefs(p)}
      <ellipse class="rig-shadow" cx="58" cy="128" rx="34" ry="4.5" fill="#2A441A" opacity=".32"/>
      <g class="rig-idle-body">
        <path d="M32,104 H84 C84,115 79,123 72,124 L61,123 L58,116 L55,123 L44,124 C37,123 32,115 32,104 Z" fill="url(#${p}-pants)" ${INK}/>
        <path d="M28,83 H88 L90,106 H26 Z" fill="url(#${p}-skirt)" ${INK}/>
        <path d="M18,74 C16,52 33,43 58,43 C83,43 100,52 98,74 C98,87 92,94 86,96 L30,96 C24,94 18,87 18,74 Z" fill="url(#${p}-fur)" ${INK}/>
        <path d="M30,48 C40,56 76,56 86,48 C83,59 73,63 58,63 C43,63 33,59 30,48 Z" fill="url(#${p}-scarf)" ${INK2}/>
        <path d="M54,60 L49,76 L55,75 L58,63 L61,75 L67,76 L62,60 Z" fill="url(#${p}-scarf)" ${INK2}/>
        ${gorillaHead(p, 58, 38, -0.4, false)}
      </g>`));
  }
  function buildGorillaWalkInner(p = "g-w") {
    return `
      ${gorillaDefs(p)}
      <ellipse class="rig-walk-shd" cx="64" cy="128" rx="34" ry="4.5" fill="#2A441A" opacity=".32"/>
      <g class="rig-leg-b"><path d="M68,104 L73,124 H84 L80,104 Z" fill="#466066" ${INK}/></g>
      <g class="rig-leg-a"><path d="M46,104 L42,124 H54 L58,104 Z" fill="url(#${p}-pants)" ${INK}/></g>
      <g class="rig-walk-body">
        <path d="M36,84 H92 L95,107 H34 Z" fill="url(#${p}-skirt)" ${INK}/>
        <path d="M32,68 C31,48 47,42 68,43 C88,44 98,55 95,74 C94,84 90,91 84,94 L40,94 C35,89 32,80 32,68 Z" fill="url(#${p}-fur)" ${INK}/>
        <path d="M38,49 Q62,59 86,50 Q78,61 60,61 Q44,61 38,49 Z" fill="url(#${p}-scarf)" ${INK2}/>
        ${gorillaHead(p, 58, 39, -1.3, true)}
        <g class="rig-arm-a" style="transform-origin:54% 55%">
          <g transform="translate(64,67) rotate(-20)">
            <rect x="-52" y="-4" width="104" height="8" rx="3.5" fill="#7A5B3E" ${INK}/>
            <rect x="-46" y="-4.5" width="11" height="9" rx="1.5" fill="#D5A438" ${INK2}/><rect x="33" y="-4.5" width="11" height="9" rx="1.5" fill="#D5A438" ${INK2}/>
          </g>
          <circle cx="47" cy="73" r="5.5" fill="#362F29" ${INK2}/>
        </g>
      </g>`;
  }

  function weaselDefs(p) {
    return `<defs>
      <linearGradient id="${p}-fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D4C162"/><stop offset="60%" stop-color="#C4B051"/><stop offset="100%" stop-color="#A8943B"/></linearGradient>
      <linearGradient id="${p}-vest" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#647791"/><stop offset="100%" stop-color="#54657D"/></linearGradient>
      <linearGradient id="${p}-robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#BEC0AD"/><stop offset="100%" stop-color="#ACAE99"/></linearGradient>
      <linearGradient id="${p}-bale" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7B7345"/><stop offset="100%" stop-color="#686135"/></linearGradient>
    </defs>`;
  }
  function weaselHead(p, cx, cy, delay) {
    const d = delay ? ` style="animation-delay:${delay}s"` : "";
    return `<g transform="translate(${cx},${cy})"><g class="rig-head">
      <path d="M-19,2 C-22,10 -15,17 0,18 C15,17 22,10 19,2 C14,8 -14,8 -19,2 Z" fill="#362E23" ${INK2}/>
      <path d="M-16,-4 C-17,-14 15,-14 16,-4 C18,3 14,12 0,13 C-14,12 -18,3 -16,-4 Z" fill="url(#${p}-fur)" ${INK}/>
      <path d="M-16,-7 C-14,-16 14,-16 16,-7 C8,-10 -8,-10 -16,-7 Z" fill="#A6A497" ${INK2}/>
      <g class="rig-blink"${d}>
        <ellipse cx="-6.5" cy="-1.2" rx="3.4" ry="2.6" fill="#E6E896" ${INKF}/><ellipse cx="-6.5" cy="-1.2" rx="1.05" ry="2.2" fill="#1F1B16"/>
        <ellipse cx="6.5" cy="-1.2" rx="3.4" ry="2.6" fill="#E6E896" ${INKF}/><ellipse cx="6.5" cy="-1.2" rx="1.05" ry="2.2" fill="#1F1B16"/>
      </g>
      <polygon points="-2.5,2.5 2.5,2.5 0,5.2" fill="#261F1B"/>
    </g></g>`;
  }
  function bigBeads(cx, cy) {
    return [[-13,-1],[-9,3],[-4,5.5],[2,6],[8,4.5],[13,1.5],[16,-2.5]].map(pt =>
      `<circle cx="${cx + pt[0]}" cy="${cy + pt[1]}" r="3.9" fill="#7C5230" ${INKF}/>`
    ).join("");
  }
  function buildWeaselStandInner(p = "w-s") {
    return `
      ${weaselDefs(p)}
      <ellipse class="rig-shadow" cx="56" cy="94" rx="36" ry="4" fill="#2A441A" opacity=".32"/>
      <rect x="33" y="65" width="49" height="28" rx="5" fill="url(#${p}-bale)" ${INK}/>
      <path d="M33,74 H82 M33,84 H82 M46,65 V93 M60,65 V93 M72,65 V93" stroke="#261F1B" stroke-width="1.6"/>
      <g class="rig-idle-body">
        <path d="M34,47 C32,57 30,68 29,76 C41,80 57,80 65,75 C66,65 65,55 62,46 Z" fill="url(#${p}-robe)" ${INK}/>
        <path d="M36,44 L45,45 L50,55 L56,43 L66,46 L63,68 L53,66 L54,53 L42,66 L35,63 Z" fill="url(#${p}-vest)" ${INK}/>
        ${bigBeads(49, 44)}
        ${weaselHead(p, 47, 29, -1.8)}
      </g>`;
  }
  const buildWeaselStand = (p = "w-s") => scopeSvgIds(wrapSvg(102, 98, buildWeaselStandInner(p)));

  function buildWeaselWalkInner(p = "w-w") {
    return `
      ${weaselDefs(p)}
      <ellipse class="rig-walk-shd" cx="56" cy="102" rx="28" ry="4" fill="#2A441A" opacity=".32"/>
      <g class="rig-leg-b"><path d="M58,76 L62,96 H70 L66,76 Z" fill="#2E2D2A" ${INK2}/></g>
      <g class="rig-leg-a"><path d="M46,76 L42,96 H50 L54,76 Z" fill="#3A3936" ${INK2}/></g>
      <g class="rig-walk-body">
        <g transform="translate(81,58) rotate(8)"><g class="rig-sway" style="--ox:15%;--oy:55%;animation-duration:1s">
          <rect x="-14" y="-18" width="32" height="36" rx="5" fill="url(#${p}-bale)" ${INK}/>
          <path d="M-14,-6 H18 M-14,6 H18 M-3,-18 V18 M8,-18 V18" stroke="#261F1B" stroke-width="1.5"/>
        </g></g>
        <path d="M41,49 C42,44 64,44 67,50 L69,80 C59,83 47,83 39,79 Z" fill="url(#${p}-robe)" ${INK}/>
        <path d="M43,48 L52,58 L64,48 L67,70 L41,70 Z" fill="url(#${p}-vest)" ${INK2}/>
        ${bigBeads(53, 49)}
        ${weaselHead(p, 52, 33, -2.3)}
      </g>`;
  }

  function buildHeroFlagInner(p = "fl") {
    return `
      <defs>
        <linearGradient id="${p}-cloth" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E46939"/><stop offset="55%" stop-color="#DC5E32"/><stop offset="100%" stop-color="#C65C34"/></linearGradient>
        <linearGradient id="${p}-trim" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D2C095"/><stop offset="100%" stop-color="#C4B082"/></linearGradient>
      </defs>
      <path d="M24,6 L22,193" fill="none" stroke="#261F1B" stroke-width="6.2" stroke-linecap="round"/>
      <path d="M24,6 L22,193" fill="none" stroke="#7A5C3E" stroke-width="3.4" stroke-linecap="round"/>
      <g class="rig-sway" style="--ox:25%;--oy:6%;animation-duration:2.5s">
        <path d="M6,20 L62,13" fill="none" stroke="#261F1B" stroke-width="4.4" stroke-linecap="round"/>
        <path d="M12,20 L56,15 C60,36 73,67 86,100 C90,113 92,126 90,138 L82,128 L76,138 L69,129 L62,138 L56,128 L50,137 L47,123 L41,114 L45,102 L37,92 L42,81 L32,71 L36,60 L26,51 L29,40 L19,33 L21,25 Z" fill="url(#${p}-trim)" stroke="#261F1B" stroke-width="1.7" stroke-linejoin="round"/>
        <path d="M15,21 L54,16 C58,36 70,67 82,99 C85,110 87,120 85,128 L52,125 C50,104 43,82 34,63 C24,46 17,33 15,21 Z" fill="url(#${p}-cloth)" stroke="#261F1B" stroke-width="1.5" stroke-linejoin="round"/>
        <circle cx="48" cy="52" r="11" fill="#F6D686" stroke="#261F1B" stroke-width="1.5"/>
        <path d="M36,76 L47,58 L54,68 L61,60 L72,82 Z" fill="#261F1B" opacity=".82"/>
        <text x="61" y="106" text-anchor="middle" font-family="Nunito, 'Be Vietnam Pro', sans-serif" font-weight="800" font-size="14" fill="#FFF7E0" transform="rotate(-7 61 106)">FC</text>
      </g>`;
  }

  function buildGourdOracleRig() {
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

  function resolveFcMood(extra = {}) {
    const tod = (extra && extra.timeOfDay && TIME_OF_DAY_META[extra.timeOfDay])
      ? extra.timeOfDay
      : (state.sceneTimeOverride && state.sceneTimeOverride !== "auto" && TIME_OF_DAY_META[state.sceneTimeOverride]
          ? state.sceneTimeOverride
          : detectTimeOfDay());
    const hol = (extra && extra.holiday && HOLIDAY_META[extra.holiday])
      ? extra.holiday
      : (state.sceneHolidayOverride && state.sceneHolidayOverride !== "auto" && HOLIDAY_META[state.sceneHolidayOverride]
          ? state.sceneHolidayOverride
          : detectHoliday());
    return { tod, hol };
  }

  const FC_SCENE_ORDER = ["quickwin", "engine", "solver", "stress", "gate", "ai_think", "bg_watch"];

  const FC_SCENE_CHAR_META = {
    quickwin: { char: "boar", name: "Tiểu Trư Yêu", selectKey: "quickwin" },
    engine: { char: "gorilla", name: "Khỉ Đột", selectKey: "engine" },
    solver: { char: "weasel", name: "Chồn Vàng", selectKey: "solver" },
    stress: { char: "tiger", name: "Hổ Pháp Sư", selectKey: "stress" },
    gate: { char: "frog", name: "Ếch Xanh", selectKey: "gate" },
    ai_think: { char: "gourd", name: "Hồ Lô Tiên", selectKey: "ai_think" },
    ai_craft: { char: "gourd", name: "Hồ Lô Tiên", selectKey: "ai_think" },
    ai_exec: { char: "gourd", name: "Hồ Lô Tiên", selectKey: "ai_think" },
    ai_verify: { char: "gourd", name: "Hồ Lô Tiên", selectKey: "ai_think" },
    bg_watch: { char: "boar", name: "Tiểu Trư Yêu", selectKey: "bg_watch" },
  };

  const SCENES = {
    quickwin: {
      badgeHtml: `${ic("ic-arrow-feather")} Hồi 1 · Đường Tắt Replay 35s (quick_fc.py)`,
      caption: "Tiểu Trư Yêu chạy đường tắt replay P_snapshots không qua Engine · Chó Vàng kiểm cổng fc_gate_replay & Chồn Vàng soi 108 ô...",
      svg: (_target = "", extra = {}) => {
        const { tod, hol } = resolveFcMood(extra);
        return scopeSvgIds(`
        <svg viewBox="0 -62 840 224" overflow="visible" style="width:100%;height:100%;display:block" preserveAspectRatio="xMidYMid meet">
          ${buildSkyAtmosphere(tod, hol, { scrollHills: true })}
          <g transform="translate(26, 20) scale(0.72)">${buildHeroFlag("FC")}</g>
          ${buildSparrowBanner("REPLAY 35s", true)}
          <!-- Golden Shortcut Arc & Streaking Feather Arrow -->
          <path d="M196,74 Q326,48 456,70" fill="none" stroke="#F4D35E" stroke-width="2.6" stroke-dasharray="9 6" opacity=".88"/>
          <g transform="translate(392, 58)"><g class="arrow-flight">
            <path d="M-38,0 L28,0" stroke="#261F1B" stroke-width="3.6" stroke-linecap="round"/>
            <polygon points="-44,0 -30,-6 -33,0 -30,6" fill="#F4C430" ${INKF}/>
            <path d="M18,0 L28,-8 L35,-7 L26,0 L35,7 L28,8 Z" fill="#DC5E32" ${INKF}/>
          </g></g>
          <g transform="translate(468, 134)">
            <circle class="puff" cx="0" cy="0" r="8" fill="#E8DFC8"/><circle class="puff d2" cx="12" cy="4" r="6" fill="#D5CCB2"/>
          </g>
          <!-- Guard Dog Checking Gate + Boar Sprinting + Weasel Holding Live Snapshot Scroll -->
          <g transform="translate(86, 62) scale(0.92)">${buildGuardDogInner("s1-gd", "salute")}</g>
          <g transform="translate(342, 62) scale(1.02)">${buildBoarActionInner("s1-bw", "run", "cheer")}</g>
          <g transform="translate(612, 58) scale(0.96)">${buildWeaselActionInner("s1-ws", "scroll", "focused")}</g>
          ${buildHolidayOverlay(hol)}
        </svg>`);
      }
    },

    engine: {
      badgeHtml: `${ic("ic-flag")} Hồi 2 · Thỉnh Kinh Pipeline 7 Bước (run_headless.py)`,
      caption: "Đoàn 4 tiểu yêu & Bạch Mã kế thừa bước đầu, chạy tiếp Engine & Report và xuất báo cáo chuẩn vào runs/...",
      svg: (_target = "", extra = {}) => {
        const { tod, hol } = resolveFcMood(extra);
        return scopeSvgIds(`
        <svg viewBox="0 -62 840 224" overflow="visible" style="width:100%;height:100%;display:block" preserveAspectRatio="xMidYMid meet">
          ${buildSkyAtmosphere(tod, hol, { scrollHills: true })}
          <g transform="translate(215, 16)"><g class="hair-float"><path d="M0,10 Q12,-4 26,-2" fill="none" stroke="#F8D765" stroke-width="3" stroke-linecap="round"/></g></g>
          <g transform="translate(430, 12)"><g class="hair-float d2"><path d="M0,10 Q12,-4 26,-2" fill="none" stroke="#F2B83B" stroke-width="3" stroke-linecap="round"/></g></g>
          <g transform="translate(724, 18) scale(0.72)">${buildHeroFlag("7 BƯỚC")}</g>
          <!-- 4 Pilgrims Marching Across the Ridge -->
          <g transform="translate(92, 26) scale(0.94)">${buildGorillaActionInner("s2-gw", "march", "cheer")}</g>
          <g transform="translate(268, 30) scale(0.94)">${buildFrogOnPonyInner("s2-fp", "serene")}</g>
          <g transform="translate(454, 60) scale(0.96)">${buildBoarActionInner("s2-bw", "run", "cheer")}</g>
          <g transform="translate(590, 50) scale(0.94)">${buildWeaselActionInner("s2-ww", "walk", "focused")}</g>
          ${buildHolidayOverlay(hol)}
        </svg>`);
      }
    },

    solver: {
      badgeHtml: `${ic("ic-cauldron")} Hồi 3 · Luyện Đan Giải Phasing Mục Tiêu`,
      caption: "Tiểu Trư quạt lửa lò, Chồn Vàng gảy bàn tính hội tụ RFW · Close · Roll B3→B4 trong biên 24T do Thổ Địa canh giữ...",
      svg: (_target = "", extra = {}) => {
        const { tod, hol } = resolveFcMood(extra);
        return scopeSvgIds(`
        <svg viewBox="0 -62 840 224" overflow="visible" style="width:100%;height:100%;display:block" preserveAspectRatio="xMidYMid meet">
          ${buildSkyAtmosphere(tod, hol)}
          <ellipse cx="420" cy="118" rx="185" ry="44" fill="#F6C84C" opacity=".24"/>
          <g transform="translate(128, 60) scale(0.98)">${buildBoarActionInner("s3-bf", "fan", "focused")}</g>
          <!-- Alchemy Solver Cauldron -->
          <g transform="translate(342, 54)">
            <path class="flame" d="M22,94 Q34,62 46,94 Q34,86 22,94 Z" fill="#DC5E32"/>
            <path class="flame d2" d="M38,94 Q52,56 66,94 Q52,84 38,94 Z" fill="#F6C84C"/>
            <path class="flame" d="M56,94 Q68,64 80,94 Q68,86 56,94 Z" fill="#C4452C"/>
            <path d="M10,44 H92 C95,74 77,88 51,88 C25,88 7,74 10,44 Z" fill="#2E2B28" stroke="#181513" stroke-width="2.4"/>
            <ellipse cx="51" cy="44" rx="41" ry="8" fill="#E0B046" stroke="#261F1B" stroke-width="2"/>
            <g class="spark"><rect x="12" y="18" width="38" height="19" rx="4" fill="#FCF2D6" stroke="#C4452C" stroke-width="1.5"/><text x="31" y="32" text-anchor="middle" font-family="Nunito, 'Be Vietnam Pro', sans-serif" font-size="11.5" font-weight="800" fill="#C4452C">RFW</text></g>
            <g class="spark d2"><rect x="46" y="10" width="34" height="19" rx="4" fill="#DFECE4" stroke="#2D6A4F" stroke-width="1.5"/><text x="63" y="24" text-anchor="middle" font-family="Nunito, 'Be Vietnam Pro', sans-serif" font-size="11.5" font-weight="800" fill="#2D6A4F">B3→4</text></g>
            <g class="spark d3"><rect x="68" y="22" width="34" height="19" rx="4" fill="#F7EBD5" stroke="#B87822" stroke-width="1.5"/><text x="85" y="36" text-anchor="middle" font-family="Nunito, 'Be Vietnam Pro', sans-serif" font-size="11.5" font-weight="800" fill="#B87822">WO</text></g>
          </g>
          <g transform="translate(502, 56) scale(0.96)">${buildWeaselActionInner("s3-wa", "abacus", "focused")}</g>
          <g transform="translate(658, 56) scale(0.94)">${buildEarthElderInner("s3-ee")}</g>
          ${buildHolidayOverlay(hol)}
        </svg>`);
      }
    },

    stress: {
      badgeHtml: `${ic("ic-stress")} Hồi 4 · Phong Ba Độ Nhạy &amp; Stress Test`,
      caption: "Hổ Pháp Sư tạo cơn gió sốc ±5% bốn đòn bẩy, Khỉ Đột gánh tải 19 triệu dòng Parquet & Chồn Vàng đo độ lệch New WO...",
      svg: (_target = "", extra = {}) => {
        const { tod, hol } = resolveFcMood(extra);
        return scopeSvgIds(`
        <svg viewBox="0 -62 840 224" overflow="visible" style="width:100%;height:100%;display:block" preserveAspectRatio="xMidYMid meet">
          ${buildSkyAtmosphere(tod, hol, { scrollHills: true })}
          <!-- Swirling Shock Wind Streaks -->
          <g transform="translate(680, 22)"><g class="wind-streak"><line x1="0" y1="0" x2="105" y2="0" stroke="#FFFDF6" stroke-width="2.5" stroke-linecap="round" opacity=".82"/></g></g>
          <g transform="translate(740, 62)"><g class="wind-streak d2"><line x1="0" y1="0" x2="120" y2="0" stroke="#F8D765" stroke-width="2.5" stroke-linecap="round" opacity=".82"/></g></g>
          <g transform="translate(660, 102)"><g class="wind-streak d3"><line x1="0" y1="0" x2="88" y2="0" stroke="#E8805A" stroke-width="2.2" stroke-linecap="round" opacity=".75"/></g></g>
          <!-- Levitating Sensitivity Shock Pillars -->
          <g transform="translate(242, 46)"><g class="rig-orb">
            <rect x="0" y="0" width="70" height="24" rx="5" fill="#FBE4E2" stroke="#C4452C" stroke-width="1.6"/>
            <text x="35" y="16" text-anchor="middle" font-family="Nunito, 'Be Vietnam Pro', sans-serif" font-size="10.5" font-weight="800" fill="#B82025">RFW ±5%</text>
          </g></g>
          <g transform="translate(514, 44)"><g class="rig-orb" style="animation-delay:.45s">
            <rect x="0" y="0" width="76" height="24" rx="5" fill="#FAF0CC" stroke="#B87822" stroke-width="1.6"/>
            <text x="38" y="16" text-anchor="middle" font-family="Nunito, 'Be Vietnam Pro', sans-serif" font-size="10.5" font-weight="800" fill="#8A5800">Roll3→4</text>
          </g></g>
          <!-- Tiger Sage Casting Stress Wave + Gorilla Lifting Parquet 19M + Weasel Measuring -->
          <g transform="translate(106, 56) scale(0.92)">${buildTigerCastInner("s4-tc")}</g>
          <g transform="translate(372, 46) scale(0.84)">${buildGorillaActionInner("s4-gl", "lift", "focused")}</g>
          <g transform="translate(620, 58) scale(0.92)">${buildWeaselActionInner("s4-ws", "scroll", "focused")}</g>
          ${buildHolidayOverlay(hol)}
        </svg>`);
      }
    },

    gate: {
      badgeHtml: `${ic("ic-check")} Hồi 5 · Thẩm Định 14 Chuẩn Cổng FCS`,
      caption: "Ếch Xanh đóng triện đỏ kiểm 14 chuẩn FCS-01..FCS-14, Chó Vàng giương khiên PASS & Thổ Địa soi từng ô Cohort × MOB...",
      svg: (_target = "", extra = {}) => {
        const { tod, hol } = resolveFcMood(extra);
        return scopeSvgIds(`
        <svg viewBox="0 -62 840 224" overflow="visible" style="width:100%;height:100%;display:block" preserveAspectRatio="xMidYMid meet">
          ${buildSkyAtmosphere(tod, hol)}
          <g transform="translate(46, 20) scale(0.70)">${buildHeroFlag("FCS")}</g>
          <!-- Sacred Dual-Ring FCS Audit Mandala -->
          <g transform="translate(420, 82)">
            <g class="spin-cw"><circle cx="0" cy="0" r="52" fill="none" stroke="#E0B046" stroke-width="2.6" stroke-dasharray="10 7"/></g>
            <g class="spin-ccw"><circle cx="0" cy="0" r="36" fill="#FCF9F2" fill-opacity=".90" stroke="#2D6A4F" stroke-width="2.4" stroke-dasharray="16 6"/></g>
            <rect x="-28" y="-15" width="56" height="30" rx="5" fill="#FBF0D1" stroke="#261F1B" stroke-width="1.8"/>
            <text x="0" y="5" text-anchor="middle" font-family="Nunito, 'Be Vietnam Pro', sans-serif" font-size="12.5" font-weight="800" fill="#2D6A4F">14 FCS</text>
          </g>
          <g transform="translate(272, 42)"><g class="rig-orb"><rect x="0" y="0" width="62" height="28" rx="5" fill="#DFECE4" stroke="#261F1B" stroke-width="1.6"/><text x="31" y="18" text-anchor="middle" font-family="Nunito, 'Be Vietnam Pro', sans-serif" font-size="11" font-weight="800" fill="#2D6A4F">FCS-01</text></g></g>
          <g transform="translate(502, 42)"><g class="rig-orb" style="animation-delay:.5s"><rect x="0" y="0" width="62" height="28" rx="5" fill="#F9E4DE" stroke="#261F1B" stroke-width="1.6"/><text x="31" y="18" text-anchor="middle" font-family="Nunito, 'Be Vietnam Pro', sans-serif" font-size="11" font-weight="800" fill="#C4452C">FCS-02</text></g></g>
          <!-- Frog Stamping Seal + Guard Dog PASS Shield + Earth Elder -->
          <g transform="translate(152, 68) scale(1.02)">${buildFrogStampInner("s5-fs", "focused")}</g>
          <g transform="translate(534, 58) scale(0.92)">${buildGuardDogInner("s5-gd", "salute")}</g>
          <g transform="translate(668, 56) scale(0.94)">${buildEarthElderInner("s5-ee")}</g>
          ${buildHolidayOverlay(hol)}
        </svg>`);
      }
    },

    // ==================== 4 LANGLANG MAGIC SPELL SCENES FOR LIVE AI CHAT ====================
    ai_think: {
      isAi: true,
      badgeHtml: `${ic("ic-gourd")} Hồi 6 · Liên Hoa Trợ Lý AI · Phép Hồ Lô &amp; 4 Sợi Lông Kim Quang`,
      caption: "Hồ Lô phun mây vàng cùng 4 sợi lông kim quang soi bản đồ dữ liệu FC, đọc file & lập lộ trình xử lý...",
      svg: (target = "", extra = {}) => {
        const { tod, hol } = resolveFcMood(extra);
        const tag = escHtml((target || "Soi dữ liệu & lập bước").slice(0, 22));
        return scopeSvgIds(`
        <svg viewBox="0 -62 840 224" overflow="visible" style="width:100%;height:100%;display:block" preserveAspectRatio="xMidYMid meet">
          ${buildSkyAtmosphere(tod, hol)}
          <ellipse cx="420" cy="80" rx="220" ry="62" fill="#FFF1B5" opacity=".26"/>
          <g transform="translate(215, 28)"><g class="feather-orbit"><path d="M0,12 Q18,-6 40,-2" fill="none" stroke="#FFF4B8" stroke-width="6" stroke-linecap="round" opacity=".55"/><path d="M0,12 Q18,-6 40,-2" fill="none" stroke="#F4BE37" stroke-width="2.8" stroke-linecap="round"/></g></g>
          <g transform="translate(335, 20)"><g class="feather-orbit d2"><path d="M0,10 Q20,-8 42,-1" fill="none" stroke="#FFF4B8" stroke-width="6" stroke-linecap="round" opacity=".55"/><path d="M0,10 Q20,-8 42,-1" fill="none" stroke="#F8D24C" stroke-width="2.8" stroke-linecap="round"/></g></g>
          <g transform="translate(468, 22)"><g class="feather-orbit d3"><path d="M0,10 Q18,-7 38,0" fill="none" stroke="#FFF4B8" stroke-width="6" stroke-linecap="round" opacity=".55"/><path d="M0,10 Q18,-7 38,0" fill="none" stroke="#F4BE37" stroke-width="2.8" stroke-linecap="round"/></g></g>
          <g transform="translate(580, 32)"><g class="feather-orbit d4"><path d="M0,12 Q16,-5 36,-1" fill="none" stroke="#FFF4B8" stroke-width="6" stroke-linecap="round" opacity=".55"/><path d="M0,12 Q16,-5 36,-1" fill="none" stroke="#E0A526" stroke-width="2.8" stroke-linecap="round"/></g></g>
          <path class="magic-stream" d="M174,68 C244,48 316,58 394,78" fill="none" stroke="#F7D154" stroke-width="6" stroke-linecap="round" opacity=".82"/>
          <path class="magic-stream-slow" d="M174,72 C246,58 318,70 396,84" fill="none" stroke="#DC5E32" stroke-width="2.2" stroke-linecap="round" opacity=".75"/>
          <g transform="translate(114, 44) scale(0.92) rotate(20)"><g class="rig-orb">
            <circle cx="28" cy="30" r="28" fill="#FCE588" opacity=".32"/>
            <path d="M24,6 H32 M28,6 V12" stroke="#5A3A1A" stroke-width="3" stroke-linecap="round"/>
            <path d="M28,12 C19,12 15,18 15,24 C15,28 18,31 21,33 C14,36 10,42 10,49 C10,57 18,61 28,61 C38,61 46,57 46,49 C46,42 42,36 35,33 C38,31 41,28 41,24 C41,18 37,12 28,12 Z" fill="#F2C84B" ${INK}/>
            <path d="M20,33 H36" stroke="#C4452C" stroke-width="3.6" stroke-linecap="round"/>
          </g></g>
          <g transform="translate(332, 50)">
            <rect x="10" y="10" width="156" height="72" rx="6" fill="#FBF2D5" stroke="#261F1B" stroke-width="2"/>
            <rect x="2" y="5" width="11" height="82" rx="4" fill="#7A5B3E" stroke="#261F1B" stroke-width="1.7"/>
            <rect x="163" y="5" width="11" height="82" rx="4" fill="#7A5B3E" stroke="#261F1B" stroke-width="1.7"/>
            <path d="M26,28 H148 M26,42 H132 M26,56 H142" stroke="#A99678" stroke-width="2" stroke-linecap="round"/>
            <rect x="22" y="58" width="132" height="19" rx="4" fill="#DFECE4" stroke="#2D6A4F" stroke-width="1.3"/>
            <text x="88" y="71" text-anchor="middle" font-family="Nunito, 'Be Vietnam Pro', sans-serif" font-size="11" font-weight="800" fill="#2D6A4F">${tag}</text>
            <g transform="translate(88, 36)">
              <g class="spin-cw"><circle cx="0" cy="0" r="24" fill="none" stroke="#E0B046" stroke-width="2.2" stroke-dasharray="8 5"/></g>
              <g class="spin-ccw"><circle cx="0" cy="0" r="14" fill="#2D6A4F" fill-opacity=".14" stroke="#2D6A4F" stroke-width="1.8" stroke-dasharray="6 4"/></g>
            </g>
          </g>
          <g transform="translate(356, 90)"><g class="magic-mote"><circle cx="0" cy="0" r="4" fill="#F8D765"/></g></g>
          <g transform="translate(420, 78)"><g class="magic-mote d2"><circle cx="0" cy="0" r="5" fill="#DC5E32"/></g></g>
          <g transform="translate(474, 92)"><g class="magic-mote d3"><circle cx="0" cy="0" r="3.6" fill="#2D6A4F"/></g></g>
          <g transform="translate(205, 62) scale(0.96)">${buildBoarStand("ait-b").replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g>
          <g transform="translate(520, 68) scale(1.0)">${buildFrogStampInner("ait-f", "focused")}</g>
          <g transform="translate(612, 56) scale(0.96)">${buildWeaselActionInner("ait-w", "scroll", "focused")}</g>
          <g transform="translate(700, 30) scale(0.86)">${buildGorillaStand("ait-g").replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g>
          ${buildHolidayOverlay(hol)}
        </svg>`);
      }
    },

    ai_craft: {
      isAi: true,
      badgeHtml: `${ic("ic-cauldron")} Hồi 6 · Liên Hoa Trợ Lý AI · Chế Tác Config &amp; Code`,
      caption: "Tiểu Trư vung cọ vẽ thẻ sáng bay vào nồi phép, Chồn Vàng gảy bàn tính chế tác code & cấu hình FC...",
      svg: (target = "", extra = {}) => {
        const { tod, hol } = resolveFcMood(extra);
        const tag = escHtml((target || "Chỉnh file / Config").slice(0, 18));
        return scopeSvgIds(`
        <svg viewBox="0 -62 840 224" overflow="visible" style="width:100%;height:100%;display:block" preserveAspectRatio="xMidYMid meet">
          ${buildSkyAtmosphere(tod, hol)}
          <path class="magic-stream" d="M230,72 C295,22 360,28 415,66" fill="none" stroke="#DC5E32" stroke-width="6.5" stroke-linecap="round" opacity=".82"/>
          <path class="magic-stream-slow" d="M235,78 C300,36 355,38 412,72" fill="none" stroke="#F6D05C" stroke-width="3" stroke-linecap="round"/>
          <g transform="translate(155, 58) scale(1.0)">${buildBoarActionInner("aic-b", "paint", "cheer")}</g>
          <g transform="translate(328, 48)"><g class="talisman-fly">
            <rect x="-56" y="-13" width="112" height="26" rx="6" fill="#FFF7DA" stroke="#C4452C" stroke-width="2"/>
            <text x="0" y="4" text-anchor="middle" font-family="Nunito, 'Be Vietnam Pro', sans-serif" font-size="11" font-weight="800" fill="#C4452C">${tag}</text>
          </g></g>
          <g transform="translate(382, 52)">
            <ellipse cx="51" cy="40" rx="58" ry="22" fill="#F6C84C" opacity=".28"/>
            <path class="flame" d="M18,96 Q32,58 46,96 Q32,86 18,96 Z" fill="#DC5E32"/>
            <path class="flame d2" d="M36,96 Q51,50 66,96 Q51,84 36,96 Z" fill="#F6C84C"/>
            <path class="flame" d="M56,96 Q70,60 84,96 Q70,86 56,96 Z" fill="#C4452C"/>
            <path d="M10,44 H92 C95,74 77,88 51,88 C25,88 7,74 10,44 Z" fill="#2E2B28" stroke="#181513" stroke-width="2.4"/>
            <ellipse cx="51" cy="44" rx="41" ry="8" fill="#E0B046" stroke="#261F1B" stroke-width="2"/>
            <g transform="translate(34, 34)"><g class="magic-mote"><circle cx="0" cy="0" r="5" fill="#F6D05C"/></g></g>
            <g transform="translate(54, 28)"><g class="magic-mote d2"><circle cx="0" cy="0" r="6" fill="#DC5E32"/></g></g>
            <g transform="translate(72, 36)"><g class="magic-mote d3"><circle cx="0" cy="0" r="4.5" fill="#57A67A"/></g></g>
          </g>
          <g transform="translate(534, 54) scale(0.98)">${buildWeaselActionInner("aic-w", "abacus", "focused")}</g>
          <g transform="translate(668, 56) scale(0.92)">${buildEarthElderInner("aic-e")}</g>
          ${buildHolidayOverlay(hol)}
        </svg>`);
      }
    },

    ai_exec: {
      isAi: true,
      badgeHtml: `${ic("ic-stress")} Hồi 6 · Liên Hoa Trợ Lý AI · Đạp Mây Chạy Lệnh`,
      caption: "Đoàn 4 tiểu yêu đạp mây vàng phi nước đại thực thi lệnh Python / DWH, phóng mũi tên lông vũ...",
      svg: (target = "", extra = {}) => {
        const { tod, hol } = resolveFcMood(extra);
        const tag = escHtml((target || "Đang thực thi lệnh").slice(0, 22));
        return scopeSvgIds(`
        <svg viewBox="0 -62 840 224" overflow="visible" style="width:100%;height:100%;display:block" preserveAspectRatio="xMidYMid meet">
          ${buildSkyAtmosphere(tod, hol, { scrollHills: true })}
          <g transform="translate(680, 38)"><g class="wind-streak"><line x1="0" y1="0" x2="90" y2="0" stroke="#FFFDF6" stroke-width="2.5" stroke-linecap="round" opacity=".8"/></g></g>
          <g transform="translate(740, 78)"><g class="wind-streak d2"><line x1="0" y1="0" x2="115" y2="0" stroke="#F8D765" stroke-width="2.5" stroke-linecap="round" opacity=".8"/></g></g>
          <g transform="translate(310, 14)"><g class="rig-orb">
            <rect x="0" y="0" width="220" height="26" rx="13" fill="#FFF8E2" stroke="#C4452C" stroke-width="2"/>
            <text x="110" y="17" text-anchor="middle" font-family="Nunito, 'Be Vietnam Pro', sans-serif" font-size="11.5" font-weight="800" fill="#C4452C">${tag}</text>
          </g></g>
          <g transform="translate(520, 48)"><g class="arrow-flight">
            <path d="M26,0 L118,0" stroke="#F6D05C" stroke-width="5" stroke-linecap="round" opacity=".7"/>
            <path d="M-38,0 L28,0" stroke="#261F1B" stroke-width="3.6" stroke-linecap="round"/>
            <polygon points="-44,0 -30,-6 -33,0 -30,6" fill="#F4C430" ${INKF}/>
            <path d="M18,0 L28,-8 L35,-7 L26,0 L35,7 L28,8 Z" fill="#DC5E32" ${INKF}/>
          </g></g>
          <g transform="translate(148, 126)"><g class="cloud-surf">
            <path d="M0,18 C8,2 34,-2 48,8 C64,-6 98,-4 114,8 C132,-4 166,-2 178,14 C188,20 182,30 162,30 H12 C-6,30 -8,22 0,18 Z" fill="#FFF7D6" stroke="#D4A24C" stroke-width="1.8"/>
          </g></g>
          <g transform="translate(420, 128)"><g class="cloud-surf d2">
            <path d="M0,18 C10,2 38,-2 52,8 C68,-6 106,-4 122,8 C142,-4 176,-2 188,14 C196,20 190,30 170,30 H12 C-6,30 -8,22 0,18 Z" fill="#FFF7D6" stroke="#D4A24C" stroke-width="1.8"/>
          </g></g>
          <g transform="translate(722, 16) scale(0.68)">${buildHeroFlag("RUN")}</g>
          <g transform="translate(152, 22) scale(0.94)">${buildGorillaActionInner("aie-gw", "march", "cheer")}</g>
          <g transform="translate(295, 28) scale(0.94)">${buildFrogOnPonyInner("aie-fp", "serene")}</g>
          <g transform="translate(455, 56) scale(0.95)">${buildBoarActionInner("aie-bw", "run", "cheer")}</g>
          <g transform="translate(575, 46) scale(0.94)">${buildWeaselActionInner("aie-ww", "walk", "focused")}</g>
          ${buildHolidayOverlay(hol)}
        </svg>`);
      }
    },

    ai_verify: {
      isAi: true,
      badgeHtml: `${ic("ic-check")} Hồi 6 · Liên Hoa Trợ Lý AI · Hào Quang Kiểm Chuẩn`,
      caption: "Hội tụ 4 sợi lông kim quang & vòng hào quang kép kiểm tra số liệu, chốt kết quả chính xác...",
      svg: (target = "", extra = {}) => {
        const { tod, hol } = resolveFcMood(extra);
        const tag = escHtml((target || "KIỂM CHUẨN").slice(0, 14));
        return scopeSvgIds(`
        <svg viewBox="0 -62 840 224" overflow="visible" style="width:100%;height:100%;display:block" preserveAspectRatio="xMidYMid meet">
          ${buildSkyAtmosphere(tod, hol)}
          <g transform="translate(420, 82)">
            <circle cx="0" cy="0" r="64" fill="#FFF1B5" opacity=".30"/>
            <g class="spin-cw"><circle cx="0" cy="0" r="56" fill="none" stroke="#E0B046" stroke-width="3" stroke-dasharray="10 6"/></g>
            <g class="spin-ccw"><circle cx="0" cy="0" r="40" fill="#FCF9F2" fill-opacity=".90" stroke="#2D6A4F" stroke-width="2.5" stroke-dasharray="14 6"/></g>
            <rect x="-42" y="-14" width="84" height="28" rx="6" fill="#FBF0D1" stroke="#261F1B" stroke-width="1.8"/>
            <text x="0" y="4" text-anchor="middle" font-family="Nunito, 'Be Vietnam Pro', sans-serif" font-size="11.5" font-weight="800" fill="#2D6A4F">${tag}</text>
          </g>
          <g transform="translate(275, 26)"><g class="feather-orbit"><path d="M0,12 Q18,-4 38,0" fill="none" stroke="#F4BE37" stroke-width="3" stroke-linecap="round"/></g></g>
          <g transform="translate(525, 26)"><g class="feather-orbit d2"><path d="M0,12 Q18,-4 38,0" fill="none" stroke="#F4BE37" stroke-width="3" stroke-linecap="round"/></g></g>
          <g transform="translate(184, 68) scale(1.0)">${buildFrogStampInner("aiv-f", "focused")}</g>
          <g transform="translate(566, 58) scale(1.0)">${buildBoarStand("aiv-b").replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g>
          ${buildHolidayOverlay(hol)}
        </svg>`);
      }
    },

    // ==================== BACKGROUND TASK MAGIC MONITOR (CANH LỬA NỀN · 7 NGỌC & CHIM SẺ ÁNH KIM) ====================
    bg_watch: {
      isBg: true,
      badgeHtml: `${ic("ic-campfire")} Hồi 7 · Canh Lửa 7 Viên Ngọc &amp; Chim Sẻ Ánh Kim`,
      caption: "Tiểu Trư quạt lửa giữ nhiệt nồi chạy nền · 7 viên ngọc sáng theo từng bước & Chim Sẻ Ánh Kim bay báo mốc định kỳ...",
      svg: (target = "", extra = {}) => {
        const { tod, hol } = resolveFcMood(extra);
        const task = (extra && extra.task) || null;
        const gems = (task && Array.isArray(task.gems) && task.gems.length)
          ? task.gems
          : [
              { short: "B1", name: "Historical", state: "done" },
              { short: "B2", name: "Statistics", state: "done" },
              { short: "B3", name: "Seasonal", state: "done" },
              { short: "B4", name: "Baseline", state: "done" },
              { short: "B5", name: "Inputs", state: "done" },
              { short: "B6", name: "Engine FC", state: "pending" },
              { short: "B7", name: "Report", state: "pending" },
            ];
        const n = gems.length;
        const span = n > 4 ? 372 : 210;
        const startX = 420 - span / 2;
        const stepX = n > 1 ? span / (n - 1) : 0;
        const gemCoords = gems.map((g, i) => {
          const t = n > 1 ? i / (n - 1) : 0.5;
          return {
            ...g,
            x: Math.round(startX + i * stepX),
            y: Math.round(58 - Math.sin(t * Math.PI) * 10),
          };
        });
        const arcPath = gemCoords.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
        const gemsSvg = gemCoords.map((g, i) => {
          const isDone = g.state === "done";
          const isRun = g.state === "running";
          const isSkip = g.state === "skip";
          const fill = isDone ? "#2D6A4F" : (isRun ? "#DC5E32" : (isSkip ? "#D6CEBD" : "#EFE6D0"));
          const stroke = isDone ? "#F6D686" : (isRun ? "#F8D765" : "#6D5E4A");
          const txtFill = (isDone || isRun) ? "#FFFDF6" : "#5A4F40";
          const innerTxt = isDone ? "✓" : escHtml(g.short || `B${i + 1}`);
          const halo = isRun
            ? `<g class="spin-cw"><circle cx="0" cy="0" r="18" fill="none" stroke="#F8D765" stroke-width="2" stroke-dasharray="6 4"/></g>
               <circle cx="0" cy="0" r="15" fill="#F8D765" opacity=".32"/>`
            : (isDone ? `<circle cx="0" cy="0" r="14" fill="#95D5B2" opacity=".26"/>` : "");
          const cls = isRun ? "gem-pulse" : "";
          const op = isSkip ? ' opacity=".55"' : "";
          const shortLbl = escHtml(g.short || `B${i + 1}`);
          return `<g transform="translate(${g.x}, ${g.y})"${op}>
            ${halo}
            <g class="${cls}">
              <circle cx="0" cy="0" r="11.5" fill="${fill}" stroke="#261F1B" stroke-width="1.8"/>
              <circle cx="0" cy="0" r="9" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-dasharray="${isSkip ? "3 2" : "none"}"/>
              <text x="0" y="3.8" text-anchor="middle" font-family="Nunito, 'Be Vietnam Pro', sans-serif" font-size="9.5" font-weight="800" fill="${txtFill}">${innerTxt}</text>
            </g>
            <rect x="-15" y="13" width="30" height="12" rx="4" fill="rgba(252,248,240,.92)" stroke="${isRun ? "#C4452C" : "#8C7D66"}" stroke-width="1"/>
            <text x="0" y="21.5" text-anchor="middle" font-family="Nunito, 'Be Vietnam Pro', sans-serif" font-size="8.5" font-weight="800" fill="${isRun ? "#C4452C" : "#261F1B"}">${shortLbl}</text>
          </g>`;
        }).join("");

        const pct = task ? Math.max(0, Math.min(100, Number(task.pct || 0))) : 0;
        const isRunning = task && task.status === "running";
        const birdTag = (extra && extra.birdTag) ? extra.birdTag : "BÁO MỐC";
        const birdSvg = (extra && extra.birdFlight) ? buildSparrowBanner(birdTag, false) : buildSparrowBanner("CANH NỀN", true);

        return scopeSvgIds(`
        <svg viewBox="0 -62 840 224" overflow="visible" style="width:100%;height:100%;display:block" preserveAspectRatio="xMidYMid meet">
          ${buildSkyAtmosphere(tod, hol)}
          <ellipse cx="420" cy="120" rx="185" ry="42" fill="#F8D765" opacity="${isRunning ? ".34" : ".20"}"/>
          <path d="${arcPath}" fill="none" stroke="#E0B046" stroke-width="2.4" stroke-dasharray="7 5" opacity=".82"/>
          ${gemsSvg}
          <g transform="translate(152, 60) scale(0.95)">${buildBoarActionInner("bgw-b", "fan", "focused")}</g>
          <g transform="translate(369, 68)">
            <path class="flame" d="M20,84 Q33,${isRunning ? "48" : "66"} 46,84 Q33,76 20,84 Z" fill="#DC5E32"/>
            <path class="flame d2" d="M36,84 Q51,${isRunning ? "40" : "60"} 66,84 Q51,74 36,84 Z" fill="#F6C84C"/>
            <path class="flame" d="M56,84 Q69,${isRunning ? "50" : "66"} 82,84 Q69,76 56,84 Z" fill="#C4452C"/>
            <path d="M12,32 H90 C93,60 76,74 51,74 C26,74 9,60 12,32 Z" fill="#2E2B28" stroke="#181513" stroke-width="2.3"/>
            <ellipse cx="51" cy="32" rx="39" ry="7.5" fill="#E0B046" stroke="#261F1B" stroke-width="1.9"/>
            <text x="51" y="57" text-anchor="middle" font-family="Nunito, 'Be Vietnam Pro', sans-serif" font-size="14" font-weight="800" fill="#F8D765">${pct}%</text>
            ${isRunning ? `
              <g transform="translate(34, 24)"><g class="magic-mote"><circle cx="0" cy="0" r="4.2" fill="#F6D05C"/></g></g>
              <g transform="translate(52, 18)"><g class="magic-mote d2"><circle cx="0" cy="0" r="5" fill="#DC5E32"/></g></g>
              <g transform="translate(68, 25)"><g class="magic-mote d3"><circle cx="0" cy="0" r="3.8" fill="#57A67A"/></g></g>` : ""}
          </g>
          <g transform="translate(534, 68) scale(0.96)">${buildFrogStampInner("bgw-f", "serene")}</g>
          <g transform="translate(632, 56) scale(0.94)">${buildWeaselActionInner("bgw-w", "abacus", "focused")}</g>
          ${birdSvg}
          ${buildHolidayOverlay(hol)}
        </svg>`);
      }
    }
  };

  function buildBuddhaStand(p = "bd-s") {
    return scopeSvgIds(wrapSvg(96, 96, `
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
      </g>`));
  }

  // Mount character avatars (null-safe for GitHub Primer UX-first shell)
  if ($("#rig-hdr-boar")) $("#rig-hdr-boar").innerHTML = buildBuddhaStand("hdr-bd");
  if ($("#rig-step-1")) $("#rig-step-1").innerHTML = buildWeaselStand("st-1");
  if ($("#rig-step-2")) $("#rig-step-2").innerHTML = buildGorillaStand("st-2");
  if ($("#rig-step-3")) $("#rig-step-3").innerHTML = buildFrogStand("st-3");
  if ($("#rig-mini-runner")) $("#rig-mini-runner").innerHTML = buildBoarStand("mn-b");
  if ($("#ai-gourd-badge")) $("#ai-gourd-badge").innerHTML = buildGourdOracleRig();
  if ($("#ai-gourd-sm")) $("#ai-gourd-sm").innerHTML = buildGourdOracleRig();

  // Hydrate inline hover character morph slots & pre-cached floating hover popover
  const FC_CHAR_MAP = {
    buddha: { name: "Phật Tổ Như Lai", build: buildBuddhaStand },
    boar: { name: "Tiểu Trư Yêu", build: buildBoarStand },
    weasel: { name: "Chồn Vàng", build: buildWeaselStand },
    gorilla: { name: "Khỉ Đột", build: buildGorillaStand },
    frog: { name: "Ếch Xanh", build: buildFrogStand },
    gourd: { name: "Hồ Lô Tiên", build: buildGourdOracleRig },
    tiger: { name: "Hổ Pháp Sư", build: buildTigerSageStand },
    elder: { name: "Thổ Địa", build: buildEarthElderStand },
    dog: { name: "Chó Vàng", build: buildGuardDogStand },
  };
  const FC_CHAR_CACHE = new Map();
  function getFcCharSvg(chId) {
    const key = FC_CHAR_MAP[chId] ? chId : "boar";
    if (!FC_CHAR_CACHE.has(key)) {
      FC_CHAR_CACHE.set(key, FC_CHAR_MAP[key].build("fchc-" + key));
    }
    return FC_CHAR_CACHE.get(key);
  }
  $$("[data-morph-char]").forEach((slot, idx) => {
    const key = slot.dataset.morphChar;
    const holder = slot.querySelector(".ico-char");
    if (holder && FC_CHAR_MAP[key]) {
      holder.innerHTML = FC_CHAR_MAP[key].build(`fcm-${key}-${idx}`);
    }
  });

  // ==================== 1. CENTRAL APPLICATION STATE ====================
  const state = {
    step: "1",
    stageForcedOpen: true,
    stageManualClosed: false,
    aiExpanded: false,
    purposeMode: "replay",
    catalog: null,
    configPreview: null,
    stagePlan: null,
    selectedStageId: "forecast",
    reportData: null,
    reportTab: "overview",
    cohortMode: "cum",
    cohortGran: "half",
    trendMetric: "rfw",
    activeJobId: null,
    activeJobES: null,
    lastCreatedRunId: null,
    chatMode: "plan",
    chatSessionId: null,
    chatReqId: null,
    chatES: null,
    aiStageActive: false,
    aiTimerInterval: null,
    aiStartedAt: 0,
    aiLastScene: "ai_think",
    aiLastTarget: "",
    aiTodos: [],
    bgWatchActive: false,
    bgTasks: [],
    bgSelectedId: "",
    bgIntervalSec: 300,
    bgCountdownSec: 300,
    bgMilestones: [],
    bgPrevSnapshot: {},
    bgLastPingAt: "--:--",
    bgBooted: false,
    currentSceneKey: "quickwin",
    currentSceneStatus: "idle",
    currentSceneCaption: null,
    currentSceneTarget: "",
    currentSceneExtra: null,
    sceneTimeOverride: "auto",
    sceneHolidayOverride: "auto",
    sceneRandomMode: false,
    sceneRandomTimer: null,
    dialogueBeatIdx: 0,
    dialogueActiveIdx: 0,
    dialogueHoverPause: false,
    dialogueRotateTimer: null,
    dialogueSpotTimer: null,
  };

  function formatFcBubbleText(raw) {
    const safe = escHtml(raw || "");
    return safe.replace(/([+-]?\d+(?:[.,]\d+)?%?(?:\s*(?:tỷ|bps|s|ô|bước|chuẩn|M|T|vòng))?)/g, '<span class="os-b-num">$1</span>');
  }

  function buildFcDialogues(sceneKey, extra = null) {
    const curRun = ($("#ctx-run")?.value || "v24").slice(-10);
    const snap = $("#ctx-snapshot")?.value || "202611";
    const year = $("#ctx-year")?.value || "2027";
    const bank = {
      quickwin: [
        [
          { who: "Chó Vàng", scope: "Cổng", tone: "ok", x: 16, text: "fc_gate_replay PASS · khớp 100% đường chuẩn", go: { step: "3", rtab: "standards" } },
          { who: "Tiểu Trư", scope: "Replay", tone: "warn", x: 50, text: `Quick-win 35s xong · New WO 2.620 tỷ (${year})`, go: { step: "1", mode: "replay" } },
          { who: "Chồn Vàng", scope: "Chỉ số", tone: "ok", x: 84, text: "RFW 3,10% · Ending 13.600 tỷ · 108/108 ô", go: { step: "3", rtab: "overview" } },
        ],
        [
          { who: "Chó Vàng", scope: "Soi nhanh", tone: "ok", x: 18, text: `Dùng trực tiếp P_snapshots kỳ ${snap} không chạy lại DWH`, go: { step: "2" } },
          { who: "Tiểu Trư", scope: "What-if", tone: "warn", x: 52, text: "Kéo 4 đòn bẩy sinh Config dẫn xuất 1 bấm", go: { step: "1", mode: "replay" } },
          { who: "Chồn Vàng", scope: "Đối chiếu", tone: "ok", x: 84, text: `So nhanh Run ${curRun} với Kế hoạch BOM`, go: { step: "3", rtab: "trending" } },
        ],
      ],
      engine: [
        [
          { who: "Khỉ Đột", scope: "Kế thừa", tone: "ok", x: 14, text: "Tái dùng 5/7 bước · chạy tiếp B6 Engine & B7 Report", go: { step: "2" } },
          { who: "Ếch Xanh", scope: "Kỳ chốt", tone: "ok", x: 40, text: `DWH ${snap} · áp kịch bản Macro RR01_BASE`, go: { step: "1", mode: "roll" } },
          { who: "Tiểu Trư", scope: "Quy mô", tone: "warn", x: 66, text: "Chạy song song OB + Giải ngân mới 33.242 tỷ", go: { step: "3", rtab: "overview" } },
          { who: "Chồn Vàng", scope: "Báo cáo", tone: "ok", x: 88, text: "Tự xuất Excel, Dash HTML & 14 chuẩn vào runs/", go: { step: "3", rtab: "standards" } },
        ],
        [
          { who: "Khỉ Đột", scope: "Tiết kiệm", tone: "ok", x: 18, text: "Bỏ qua B1–B5 rút thời gian từ 45 phút còn 4 phút", go: { step: "2" } },
          { who: "Ếch Xanh", scope: "Variance", tone: "warn", x: 52, text: "Chạy fc_variance rà lệch 6 tháng trước khi chốt", go: { step: "1", mode: "roll" } },
          { who: "Chồn Vàng", scope: "Kỳ mới", tone: "ok", x: 84, text: "Kiểm đủ MOB behavior cho toàn bộ phân khúc", go: { step: "3", rtab: "cohort" } },
        ],
      ],
      solver: [
        [
          { who: "Tiểu Trư", scope: "Quạt lò", tone: "warn", x: 18, text: "Mục tiêu NetWO 11,42% · giữ Roll B3→B4 trong biên", go: { step: "1", mode: "phasing" } },
          { who: "Chồn Vàng", scope: "Hội tụ", tone: "ok", x: 52, text: "theta_target hội tụ 4 vòng · lệch kế hoạch < 0,04%", go: { step: "1", mode: "phasing" } },
          { who: "Thổ Địa", scope: "Biên LS", tone: "ok", x: 84, text: "Toàn bộ tham số nằm trong biên 24T lịch sử", go: { step: "3", rtab: "standards" } },
        ],
        [
          { who: "Tiểu Trư", scope: "Phasing", tone: "ok", x: 20, text: "Đồng bộ RFW, Close/%PAID và Giải ngân theo KH", go: { step: "1", mode: "phasing" } },
          { who: "Chồn Vàng", scope: "Bàn tính", tone: "warn", x: 54, text: "Sinh file config mục tiêu mới không ghi đè bản gốc", go: { step: "1", mode: "phasing" } },
          { who: "Thổ Địa", scope: "Trình BOM", tone: "ok", x: 84, text: "Kịch bản KB11.6 đạt đủ điều kiện họp lãnh đạo", go: { step: "3", rtab: "overview" } },
        ],
      ],
      stress: [
        [
          { who: "Hổ Pháp Sư", scope: "Sốc RFW", tone: "hot", x: 18, text: "Tăng RFW +5% → New WO cộng thêm +112 tỷ", go: { step: "1", mode: "stress" } },
          { who: "Khỉ Đột", scope: "Tải trọng", tone: "warn", x: 52, text: "Roll B3→B4 +5% làm tăng WO +48 tỷ · Close giảm -26 tỷ", go: { step: "1", mode: "stress" } },
          { who: "Chồn Vàng", scope: "Độ nhạy", tone: "ok", x: 84, text: "Sẵn sàng ma trận độ nhạy 1 chiều 4 đòn bẩy", go: { step: "3", rtab: "trending" } },
        ],
        [
          { who: "Hổ Pháp Sư", scope: "Stress", tone: "hot", x: 20, text: "Mô phỏng cú sốc vĩ mô trên toàn danh mục 2027", go: { step: "1", mode: "stress" } },
          { who: "Khỉ Đột", scope: "Parquet", tone: "ok", x: 54, text: "Xử lý mượt 19M dòng dữ liệu lịch sử & cohort", go: { step: "2" } },
          { who: "Chồn Vàng", scope: "Dự phòng", tone: "warn", x: 84, text: "Xác định đòn bẩy nhạy nhất là RFW & Roll B3→B4", go: { step: "1", mode: "stress" } },
        ],
      ],
      gate: [
        [
          { who: "Ếch Xanh", scope: "14 Chuẩn", tone: "ok", x: 18, text: "12/14 chuẩn FCS PASS · 2 cảnh báo nhẹ cần giải trình", go: { step: "3", rtab: "standards" } },
          { who: "Chó Vàng", scope: "FCS-02", tone: "warn", x: 52, text: "2 ô Cohort 2026H2 vượt đỉnh biên 24T do mix 4W", go: { step: "3", rtab: "cohort" } },
          { who: "Thổ Địa", scope: "Chốt số", tone: "ok", x: 84, text: "rr_adjust hợp lệ · đủ chuẩn xuất gói báo cáo BOM", go: { step: "3", rtab: "overview" } },
        ],
        [
          { who: "Ếch Xanh", scope: "Thẩm định", tone: "ok", x: 20, text: "Bấm từng ô đỏ Cohort × MOB để xem nguyên nhân gốc", go: { step: "3", rtab: "cohort" } },
          { who: "Chó Vàng", scope: "Cổng kiểm", tone: "ok", x: 54, text: "Toàn bộ 14 cổng kiểm tự động chạy sau mỗi lần FC", go: { step: "1", mode: "audit" } },
          { who: "Thổ Địa", scope: "Chẩn đoán", tone: "warn", x: 84, text: "Kiểm chéo Fact_EW nợ sớm FPD9 · FPD30 · WO16", go: { step: "3", rtab: "trans" } },
        ],
      ],
      ai_think: [
        [
          { who: "Hồ Lô Tiên", scope: "Trợ lý AI", tone: "ok", x: 18, text: `Đang gắn ngữ cảnh Run ${curRun} · 2 chế độ Kế hoạch & Thực thi`, go: { openAi: true } },
          { who: "Tiểu Trư", scope: "Phép thuật", tone: "warn", x: 52, text: "Tự chuyển cảnh theo từng bước AI đọc dữ liệu & chạy lệnh", go: { openAi: true } },
          { who: "Ếch Xanh", scope: "1 chạm", tone: "ok", x: 84, text: "Sinh thẻ điền thẳng cấu hình gợi ý vào Bước 1", go: { openAi: true } },
        ],
        [
          { who: "Hồ Lô Tiên", scope: "Tác vụ", tone: "ok", x: 22, text: "Chọn nhanh 4 lệnh mẫu: Tóm tắt · Lệch KH · FCS · Phasing", go: { openAi: true } },
          { who: "Chồn Vàng", scope: "Tri thức", tone: "ok", x: 74, text: "Đọc trực tiếp số liệu thật trong thư mục runs/ & configs/", go: { openAi: true } },
        ],
      ],
      bg_watch: [
        [
          { who: "Tiểu Trư", scope: "Canh nền", tone: "ok", x: 18, text: extra && extra.task ? `${extra.task.title} đạt ${extra.task.pct || 0}%` : "Bếp lửa nền sẵn sàng canh các tiến trình dài", go: { step: "2" } },
          { who: "Ếch Xanh", scope: "7 Ngọc", tone: "warn", x: 52, text: "7 viên ngọc B1–B7 sáng dần theo từng mốc Engine", go: { step: "2" } },
          { who: "Chồn Vàng", scope: "Chim Sẻ", tone: "ok", x: 84, text: "Tự động báo mốc định kỳ 5 phút & mở log tức thì", go: { step: "2" } },
        ],
      ],
    };
    const key = bank[sceneKey] ? sceneKey : (SCENES[sceneKey]?.isAi ? "ai_think" : "quickwin");
    return bank[key];
  }

  function renderFcBubbles() {
    const layer = $("#fc-scene-bubbles");
    if (!layer) return;
    const beats = buildFcDialogues(state.currentSceneKey, state.currentSceneExtra);
    const beatIdx = beats.length ? (state.dialogueBeatIdx % beats.length) : 0;
    const items = beats[beatIdx] || [];
    const activeIdx = items.length ? (state.dialogueActiveIdx % items.length) : 0;

    const btnCycle = $("#btn-fc-cycle-dialogue");
    if (btnCycle) {
      btnCycle.textContent = `Đổi tin nóng FC (${beatIdx + 1}/${Math.max(1, beats.length)}) ↻`;
    }

    layer.innerHTML = items.map((item, i) => {
      const tier = i % 2 === 0 ? "tier-a" : "tier-b";
      const tone = item.tone || "ok";
      const spk = i === activeIdx ? " speaking" : "";
      return `<button type="button" class="os-char-bubble ${tier} tone-${tone}${spk}" data-bidx="${i}" style="--bx:${item.x}%">
        <span class="os-b-head">
          <span class="os-b-scope ${tone}">${escHtml(item.scope)}</span>
          <span class="os-b-who">${escHtml(item.who)}</span>
        </span>
        <span class="os-b-txt">${formatFcBubbleText(item.text)}</span>
        ${tier === "tier-a" ? '<span class="os-bubble-stem"></span>' : ""}
      </button>`;
    }).join("");

    $$(".os-char-bubble", layer).forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.bidx || "0", 10);
        const item = items[idx];
        if (!item || !item.go) return;
        if (item.go.openAi) {
          setAiExpanded(true);
          if ($("#ai-input")) $("#ai-input").focus();
          return;
        }
        if (item.go.mode) selectPurposeMode(item.go.mode);
        if (item.go.step) goStep(item.go.step);
        if (item.go.rtab) {
          const rBtn = $(`.rpt-tab[data-rt="${item.go.rtab}"]`);
          if (rBtn) rBtn.click();
        }
      });
    });
  }

  function startFcDialogueTimers() {
    clearInterval(state.dialogueSpotTimer);
    clearInterval(state.dialogueRotateTimer);
    state.dialogueSpotTimer = setInterval(() => {
      if (state.dialogueHoverPause || $("#stage-panel").classList.contains("hidden")) return;
      const layer = $("#fc-scene-bubbles");
      if (!layer) return;
      const nodes = $$(".os-char-bubble", layer);
      if (!nodes.length) return;
      state.dialogueActiveIdx = (state.dialogueActiveIdx + 1) % nodes.length;
      nodes.forEach((n, idx) => n.classList.toggle("speaking", idx === state.dialogueActiveIdx));
    }, 3600);
    state.dialogueRotateTimer = setInterval(() => {
      if (state.dialogueHoverPause || $("#stage-panel").classList.contains("hidden")) return;
      const beats = buildFcDialogues(state.currentSceneKey, state.currentSceneExtra);
      if (beats.length <= 1) return;
      state.dialogueBeatIdx = (state.dialogueBeatIdx + 1) % beats.length;
      state.dialogueActiveIdx = 0;
      renderFcBubbles();
    }, 11500);
  }

  function stepFcChapter(delta) {
    const curSel = (FC_SCENE_CHAR_META[state.currentSceneKey] || {}).selectKey || "quickwin";
    const idx = Math.max(0, FC_SCENE_ORDER.indexOf(curSel));
    const nextKey = FC_SCENE_ORDER[(idx + delta + FC_SCENE_ORDER.length) % FC_SCENE_ORDER.length];
    state.dialogueBeatIdx = 0;
    state.dialogueActiveIdx = 0;
    if (nextKey === "ai_think") {
      enterAiStageMode();
    } else if (nextKey === "bg_watch") {
      enterBgWatchMode(false);
    } else {
      state.aiStageActive = false;
      state.bgWatchActive = false;
      setScene(nextKey, state.activeJobES ? "running" : "idle");
    }
  }

  function syncFcRandomTimer() {
    clearInterval(state.sceneRandomTimer);
    state.sceneRandomTimer = null;
    if ($("#btn-fc-random-scene")) {
      $("#btn-fc-random-scene").classList.toggle("active", state.sceneRandomMode);
    }
    if (!state.sceneRandomMode) return;
    state.sceneRandomTimer = setInterval(() => {
      if (state.activeJobES || state.chatES || $("#stage-panel").classList.contains("hidden")) return;
      const pool = FC_SCENE_ORDER.filter(k => k !== ((FC_SCENE_CHAR_META[state.currentSceneKey] || {}).selectKey));
      const pick = pool[Math.floor(Math.random() * pool.length)] || "quickwin";
      state.aiStageActive = pick === "ai_think";
      state.bgWatchActive = pick === "bg_watch";
      setScene(pick, "idle");
    }, 15000);
  }

  function setScene(key, statusMode = "idle", customCaption = null, targetLabel = "", extra = null) {
    const map = {
      boar_sprint: "quickwin",
      painting_scroll: "quickwin",
      pilgrimage_march: "engine",
      gorilla_staff: "solver",
      weasel_abacus: "solver",
      alchemy_cauldron: "solver",
      toad_mirror: "gate",
      toad_scroll: "gate",
    };
    const k = SCENES[key] ? key : (map[key] || "quickwin");
    const sc = SCENES[k];
    state.currentSceneKey = k;
    state.currentSceneStatus = statusMode;
    state.currentSceneCaption = customCaption;
    state.currentSceneTarget = targetLabel;
    state.currentSceneExtra = extra;

    const isAiScene = Boolean(sc.isAi);
    const isBgScene = Boolean(sc.isBg);
    const cMeta = FC_SCENE_CHAR_META[k] || FC_SCENE_CHAR_META.quickwin;
    const { tod, hol } = resolveFcMood(extra || {});
    const todMeta = TIME_OF_DAY_META[tod] || TIME_OF_DAY_META.morning;
    const holMeta = HOLIDAY_META[hol] || HOLIDAY_META.normal;

    if ($("#fc-stage-ava")) $("#fc-stage-ava").innerHTML = getFcCharSvg(cMeta.char);
    $("#stage-badge").innerHTML = sc.badgeHtml;
    if ($("#fc-stage-char-pill")) $("#fc-stage-char-pill").textContent = cMeta.name;
    if ($("#fc-stage-time-pill")) {
      $("#fc-stage-time-pill").textContent = holMeta.badge ? `${todMeta.short} · ${holMeta.badge}` : todMeta.short;
    }
    if ($("#sel-fc-scene")) $("#sel-fc-scene").value = cMeta.selectKey;

    $("#stage-caption").textContent = customCaption || sc.caption;
    $("#stage-panel").classList.toggle("ai-magic-active", isAiScene && statusMode === "running");
    $("#stage-panel").classList.toggle("bg-watch-active", isBgScene && statusMode === "running");
    $("#ai-stage-hud").classList.toggle("hidden", isBgScene || !(isAiScene || state.aiStageActive));
    $("#bg-watch-panel").classList.toggle("hidden", !isBgScene);

    let svgHtml = sc.svg(targetLabel, extra || {});
    if (statusMode === "done") {
      svgHtml = svgHtml.replace("</svg>", `
        <g transform="translate(420, 62)">
          <circle class="shockwave-ring" cx="0" cy="0" r="34" fill="none" stroke="#F4D35E" stroke-width="5"/>
          <circle class="shockwave-ring" style="animation-delay:.18s" cx="0" cy="0" r="24" fill="none" stroke="#DC5E32" stroke-width="3.5"/>
          <g class="star-burst">
            <line x1="-46" y1="0" x2="46" y2="0" stroke="#F8D765" stroke-width="3" stroke-linecap="round"/>
            <line x1="0" y1="-46" x2="0" y2="46" stroke="#F8D765" stroke-width="3" stroke-linecap="round"/>
            <line x1="-32" y1="-32" x2="32" y2="32" stroke="#DC5E32" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="32" y1="-32" x2="-32" y2="32" stroke="#DC5E32" stroke-width="2.5" stroke-linecap="round"/>
          </g>
          <g class="seal-slam">
            <rect x="-58" y="-21" width="116" height="42" rx="7" fill="#2D6A4F" stroke="#261F1B" stroke-width="2.4"/>
            <rect x="-52" y="-15" width="104" height="30" rx="4" fill="none" stroke="#FFF4DC" stroke-width="1.5"/>
            <text x="0" y="5" text-anchor="middle" font-family="Nunito, 'Be Vietnam Pro', sans-serif" font-size="14" font-weight="700" fill="#FFFDF6">HOÀN TẤT</text>
          </g>
        </g></svg>`);
      $("#stage-seal-slot").innerHTML = `<span class="badge pine seal-slam">${ic("ic-check")} ${isBgScene ? "ĐÃ XONG NỀN" : "ĐÃ HOÀN TẤT"}</span>`;
    } else if (statusMode === "failed") {
      $("#stage-seal-slot").innerHTML = `<span class="badge solid">CÓ LỖI</span>`;
    } else if (statusMode === "running") {
      $("#stage-seal-slot").innerHTML = isAiScene
        ? `<span class="badge solid">${ic("ic-spark")} AI ĐANG RA PHÉP</span>`
        : (isBgScene
          ? `<span class="badge ochre">${ic("ic-campfire")} ĐANG CHẠY NỀN</span>`
          : `<span class="badge ochre">ĐANG CHẠY THẬT</span>`);
    } else {
      $("#stage-seal-slot").innerHTML = `<span class="badge indigo">${isBgScene ? "CANH LỬA SẴN SÀNG" : "SẴN SÀNG"}</span>`;
    }
    $("#stage-svg-host").innerHTML = `${svgHtml}<div class="os-scene-bubbles" id="fc-scene-bubbles"></div>`;
    renderFcBubbles();
  }

  function updateAiHud({ stepBadge, stepText, doingText, nextText, todos }) {
    if (stepBadge != null) $("#ai-hud-step-badge").textContent = stepBadge;
    if (stepText != null) $("#ai-hud-step").textContent = stepText;
    if (doingText != null) $("#ai-hud-doing").textContent = doingText;
    if (nextText != null) $("#ai-hud-next").textContent = nextText;
    if (Array.isArray(todos)) {
      state.aiTodos = todos;
      $("#ai-hud-dots").innerHTML = todos.map((t, i) => {
        const cls = t.status === "completed" ? "done" : (t.status === "in_progress" ? "active" : "");
        const mark = t.status === "completed" ? "✓" : String(i + 1);
        return `<span class="ai-step-dot ${cls}" title="${escHtml(t.content)}">${mark}</span>`;
      }).join("");
    }
    // Mirror concise live progress onto mini bar so even when collapsed the user sees AI progress
    if (state.aiStageActive && doingText) {
      $("#mini-route-label").textContent = `Bàn Họp AI · ${$("#ai-hud-step-badge").textContent}`;
      $("#mini-route-sub").textContent = doingText;
    }
  }

  function startAiTimer() {
    stopAiTimer();
    state.aiStartedAt = Date.now();
    $("#ai-hud-timer").textContent = "0s";
    state.aiTimerInterval = setInterval(() => {
      const sec = Math.max(0, Math.floor((Date.now() - state.aiStartedAt) / 1000));
      $("#ai-hud-timer").textContent = `${sec}s`;
    }, 1000);
  }

  function stopAiTimer() {
    if (state.aiTimerInterval) {
      clearInterval(state.aiTimerInterval);
      state.aiTimerInterval = null;
    }
  }

  function enterAiStageMode(initialPrompt = "") {
    state.aiStageActive = true;
    state.bgWatchActive = false;
    state.stageForcedOpen = true;
    syncStageVisibility();
    $("#ai-stage-hud").classList.remove("hidden");
    $("#bg-watch-panel").classList.add("hidden");
    const isRunning = Boolean(state.chatES);
    if (!isRunning) {
      setScene("ai_think", "idle", "Bàn Họp Núi Lãng Lãng đã mở — sẵn sàng nhận yêu cầu từ khung chat Trợ lý AI...", "Bàn Họp AI");
      updateAiHud({
        stepBadge: "Chờ lệnh",
        stepText: `Đang gắn ngữ cảnh Bước ${state.step} · Run ${$("#ctx-run").value || "hiện tại"}`,
        doingText: initialPrompt ? `Chuẩn bị xử lý: "${initialPrompt.slice(0, 72)}"` : "Nhập câu hỏi hoặc yêu cầu ở khung chat bên phải...",
        nextText: "Khi gửi, nhân vật sẽ tự đổi hoạt cảnh phép thuật theo từng bước đọc dữ liệu, sửa code/config và chạy lệnh.",
        todos: [],
      });
    }
  }

  // ==================== 1B. BACKGROUND TASK MAGIC MONITOR (CANH LỬA NỀN · CHIM SẺ 5P) ====================
  function fmtMmSs(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function getSelectedBgTask() {
    if (!state.bgTasks.length) return null;
    const found = state.bgTasks.find(t => t.task_id === state.bgSelectedId);
    if (found) return found;
    state.bgSelectedId = state.bgTasks[0].task_id;
    return state.bgTasks[0];
  }

  function enterBgWatchMode(pingNow = false) {
    state.bgWatchActive = true;
    state.aiStageActive = false;
    state.stageForcedOpen = true;
    syncStageVisibility();
    renderBgWatch(false, "");
    if (pingNow) {
      pollBgTasks(true, "Soi tức thì");
    }
  }

  function renderBgWatch(birdFlight = false, birdTag = "") {
    const tasks = state.bgTasks || [];
    const activeCnt = tasks.filter(t => t.status === "running").length;

    const pill = $("#bg-count-pill");
    if (pill) {
      pill.textContent = String(activeCnt);
      pill.classList.toggle("hidden", activeCnt === 0);
    }

    const miniBtn = $("#btn-mini-bg-pill");
    if (miniBtn) {
      miniBtn.classList.toggle("hidden", activeCnt === 0);
      if (activeCnt > 0) {
        $("#mini-bg-pill-txt").textContent = `${activeCnt} tác vụ nền · ${fmtMmSs(state.bgCountdownSec)}`;
      }
    }

    const sel = getSelectedBgTask();
    const pillsHost = $("#bg-task-pills");
    if (pillsHost) {
      if (!tasks.length) {
        pillsHost.innerHTML = `<span class="text-xs ll-muted font-semibold">Hiện chưa có tác vụ chạy nền nào trong 45 phút gần đây.</span>`;
      } else {
        pillsHost.innerHTML = tasks.map(t => {
          const isAct = sel && t.task_id === sel.task_id;
          const stTxt = t.status === "running" ? `${t.pct}%` : (t.status === "done" ? "Xong" : "Lỗi");
          return `<button class="bg-task-pill ${isAct ? "active" : ""}" data-bgid="${escHtml(t.task_id)}" title="${escHtml(t.stage_label)} · ${escHtml(t.elapsed_str)}">
            <span class="bg-dot ${escHtml(t.status)}"></span>
            <span class="truncate" style="max-width:175px">${escHtml(t.title)}</span>
            <span class="num ll-muted" style="font-size:10.5px">${stTxt}</span>
          </button>`;
        }).join("");
        $$(".bg-task-pill", pillsHost).forEach(btn => btn.addEventListener("click", () => {
          state.bgSelectedId = btn.dataset.bgid;
          renderBgWatch(false, "");
        }));
      }
    }

    if (sel) {
      $("#bg-task-title").textContent = `${sel.title} · ${sel.stage_label}`;
      $("#bg-prog-pct").textContent = `${sel.pct}%`;
      $("#bg-prog-pct").className = "badge num " + (sel.status === "done" ? "pine" : (sel.status === "failed" ? "solid" : "ochre"));
      $("#bg-prog-fill").style.width = `${sel.pct}%`;
      const cfgPart = sel.config_file ? ` · Config: ${sel.config_file}` : "";
      const logPart = sel.log_rel ? ` · Log: ${sel.log_rel}` : "";
      $("#bg-task-meta").textContent = `Bắt đầu ${sel.started_at} · Đã chạy ${sel.elapsed_str} · Cập nhật ${sel.updated_at}${cfgPart}${logPart}`;
      $("#bg-task-lastline").textContent = sel.last_line ? `Dòng log mới nhất: ${sel.last_line}` : "";
      $("#btn-bg-view-log").classList.toggle("hidden", !sel.log_rel);
      $("#btn-bg-open-run").classList.toggle("hidden", !(sel.run_id && sel.status === "done"));
    } else {
      $("#bg-task-title").textContent = "Chưa có tác vụ chạy nền nào";
      $("#bg-prog-pct").textContent = "0%";
      $("#bg-prog-pct").className = "badge indigo num";
      $("#bg-prog-fill").style.width = "0%";
      $("#bg-task-meta").textContent = "Khi AI chạy nền (vd: run_headless.py ... > file.log &), hệ thống sẽ tự bắt và thắp 7 viên ngọc tiến độ.";
      $("#bg-task-lastline").textContent = "";
      $("#btn-bg-view-log").classList.add("hidden");
      $("#btn-bg-open-run").classList.add("hidden");
    }

    $("#bg-last-ping-time").textContent = state.bgLastPingAt || "--:--";
    const banner = $("#bg-milestone-banner");
    if (state.bgMilestones.length) {
      banner.textContent = state.bgMilestones[0];
      if (birdFlight) {
        banner.classList.remove("scroll-unfurl");
        void banner.offsetWidth;
        banner.classList.add("scroll-unfurl");
      }
      $("#bg-milestone-list").innerHTML = state.bgMilestones.slice(1, 5)
        .map(line => `<div class="truncate" title="${escHtml(line)}">• ${escHtml(line)}</div>`).join("");
    } else {
      banner.textContent = 'Đang chờ mốc báo tin đầu tiên — bấm "Chim báo tin ngay" để soi tức thì.';
      $("#bg-milestone-list").innerHTML = "";
    }

    const cdEl = $("#bg-next-countdown");
    if (cdEl) {
      cdEl.textContent = activeCnt > 0
        ? `Báo mốc sau ${fmtMmSs(state.bgCountdownSec)}`
        : "Đang chờ tác vụ nền";
    }

    if (state.bgWatchActive) {
      const stMode = !sel ? "idle" : (sel.status === "running" ? "running" : (sel.status === "done" ? "done" : "failed"));
      const cap = sel
        ? `[${sel.title}] ${sel.stage_label} (${sel.pct}% · ${sel.elapsed_str}) — ${sel.last_line}`
        : "Bếp Lửa Nền sẵn sàng — sẽ tự động sáng lên khi AI hoặc Engine chạy nền.";
      setScene("bg_watch", stMode, cap, sel ? sel.title : "", { task: sel, birdFlight, birdTag });
    }
  }

  async function pollBgTasks(triggerBird = false, reason = "") {
    try {
      const res = await fetch("/api/bg_tasks");
      const data = await res.json();
      if (!data || !data.ok) return;
      const tasks = data.tasks || [];
      let autoBird = false;
      let autoTag = reason || "BÁO MỐC";
      let newlyDoneRun = null;

      tasks.forEach(t => {
        const prev = state.bgPrevSnapshot[t.task_id];
        if (prev) {
          if (prev.status === "running" && t.status === "done") {
            autoBird = true;
            autoTag = "HOÀN TẤT";
            newlyDoneRun = t;
          } else if (t.status === "running" && prev.current_stage && t.current_stage && prev.current_stage !== t.current_stage) {
            autoBird = true;
            autoTag = `QUA ${t.stage_label.split("·")[0].trim()}`;
          }
        } else if (state.bgBooted && t.status === "running") {
          autoBird = true;
          autoTag = "TÁC VỤ MỚI";
        }
        state.bgPrevSnapshot[t.task_id] = { status: t.status, current_stage: t.current_stage };
      });

      state.bgTasks = tasks;
      if (!state.bgSelectedId || !tasks.some(t => t.task_id === state.bgSelectedId)) {
        state.bgSelectedId = tasks.length ? tasks[0].task_id : "";
      }

      const sel = getSelectedBgTask();
      const shouldFly = Boolean(triggerBird || autoBird);
      if (shouldFly || (!state.bgBooted && sel)) {
        const hhmm = (data.server_time || "").slice(0, 5) || new Date().toTimeString().slice(0, 5);
        state.bgLastPingAt = hhmm;
        if (sel) {
          const tagPrefix = reason ? `${reason} · ` : "";
          const report = `[${hhmm}] ${tagPrefix}${sel.title} · ${sel.stage_label} (${sel.pct}%, ${sel.elapsed_str}) — ${sel.last_line}`;
          if (state.bgMilestones[0] !== report) {
            state.bgMilestones.unshift(report);
            state.bgMilestones = state.bgMilestones.slice(0, 6);
          }
          if (!state.chatES && !state.activeJobES && sel.status === "running") {
            $("#mini-route-label").textContent = `Canh Lửa Nền · ${sel.title} (${sel.pct}%)`;
            $("#mini-route-sub").textContent = `${sel.stage_label} · ${sel.elapsed_str} · ${sel.last_line.slice(0, 65)}`;
          }
        }
      }

      state.bgBooted = true;
      renderBgWatch(shouldFly, autoTag);

      if (newlyDoneRun) {
        showToast(`Tác vụ chạy nền "${newlyDoneRun.title}" đã hoàn tất! Bạn có thể bấm "Mở Báo cáo Run".`);
        loadCatalog(true);
      }
    } catch (e) {
      // silent retry on next poll
    }
  }

  async function openBgLogModal() {
    const sel = getSelectedBgTask();
    if (!sel || !sel.log_rel) {
      showToast("Tác vụ này chưa gắn tệp log để xem.", true);
      return;
    }
    $("#modal-title").textContent = `Log chạy nền: ${sel.log_rel}`;
    $("#modal-sheet-sel").classList.add("hidden");
    $("#modal-download-link").classList.add("hidden");
    $("#modal-body").innerHTML = `<div class="p-3 text-xs ll-muted">Đang đọc ${escHtml(sel.log_rel)}...</div>`;
    $("#preview-modal").classList.remove("hidden");
    try {
      const res = await fetch(`/api/bg_tasks/log?file=${encodeURIComponent(sel.log_rel)}&tail=260`);
      const data = await res.json();
      if (data.error) {
        $("#modal-body").innerHTML = `<div class="p-3 text-xs" style="color:var(--ll-cinnabar)">${escHtml(data.error)}</div>`;
        return;
      }
      $("#modal-body").innerHTML = `
        <div class="flex items-center justify-between text-xs ll-muted mb-2">
          <span>Hiển thị tối đa 260 dòng cuối · Tổng ${data.total_lines || 0} dòng</span>
          <button id="btn-reload-bg-log" class="tag-btn" style="padding:2px 8px 2px 14px">${ic("ic-refresh")} Tải mới log</button>
        </div>
        <pre class="log-terminal" style="max-height:68vh">${escHtml(data.content || "(Tệp log đang trống)")}</pre>`;
      const pre = $("#modal-body pre");
      if (pre) pre.scrollTop = pre.scrollHeight;
      const rBtn = $("#btn-reload-bg-log");
      if (rBtn) rBtn.addEventListener("click", openBgLogModal);
    } catch (e) {
      $("#modal-body").innerHTML = `<div class="p-3 text-xs" style="color:var(--ll-cinnabar)">Lỗi tải log: ${escHtml(e.message)}</div>`;
    }
  }

  function syncStageVisibility() {
    const autoShow = (state.step === "2" && !state.stageManualClosed) || Boolean(state.activeJobES) || Boolean(state.chatES);
    const showFull = Boolean(state.stageForcedOpen || autoShow);
    $("#stage-panel").classList.toggle("hidden", !showFull);
    if ($("#mini-stage-bar")) $("#mini-stage-bar").classList.toggle("hidden", showFull);
    if ($("#lbl-pop-stage")) $("#lbl-pop-stage").textContent = showFull ? "Ẩn hoạt cảnh" : "Hoạt cảnh";
    if ($("#btn-pop-stage")) $("#btn-pop-stage").classList.toggle("active", showFull);
  }

  function setAiExpanded(open) {
    state.aiExpanded = Boolean(open);
    if ($("#fc-ai-compact")) $("#fc-ai-compact").classList.toggle("hidden", state.aiExpanded);
    if ($("#fc-ai-expanded")) $("#fc-ai-expanded").classList.toggle("hidden", !state.aiExpanded);
    if ($("#btn-toggle-ai")) $("#btn-toggle-ai").classList.toggle("active", state.aiExpanded);
    if ($("#lbl-toggle-ai")) $("#lbl-toggle-ai").textContent = state.aiExpanded ? "Thu gọn AI" : "Hỏi AI";
  }

  function revealAiFeed(show) {
    if ($("#ai-feed")) $("#ai-feed").classList.toggle("hidden", !show);
    if ($("#btn-fc-ai-clear")) $("#btn-fc-ai-clear").classList.toggle("hidden", !show);
  }

  function goStep(stepNo) {
    state.step = String(stepNo);
    $$(".flow-step").forEach(b => b.classList.toggle("active", b.dataset.step === state.step));
    ["1", "2", "3"].forEach(k => $("#pane-step-" + k).classList.toggle("hidden", k !== state.step));
    if (state.step === "2") {
      state.stageManualClosed = false;
      if (!state.activeJobES && !state.chatES && !state.bgWatchActive) {
        const meta = MODE_META[state.purposeMode] || MODE_META.replay;
        setScene(meta.scene, "idle");
      }
    } else if (state.step === "3" && !state.activeJobES && !state.chatES && !state.bgWatchActive) {
      setScene("gate", "idle");
    } else if (state.step === "1" && !state.activeJobES && !state.chatES && !state.bgWatchActive) {
      const meta = MODE_META[state.purposeMode] || MODE_META.replay;
      setScene(meta.scene, "idle");
    }
    syncStageVisibility();
    updateAiContextLine();
    if (state.step === "2") {
      refreshStagePlan();
      loadJobsHistory();
    } else if (state.step === "3") {
      loadReportData();
      loadRunArtifacts();
    }
  }

  function updateAiContextLine() {
    const run = $("#ctx-run")?.value || "(chưa chọn)";
    const cfg = $("#ctx-config")?.value || "(chưa chọn)";
    const yr = $("#ctx-year")?.value || "2027";
    $("#ai-context-line").textContent = `Bước ${state.step} · ${yr} · Run: ${run} · ${cfg}`;
  }

  // ==================== 2. LIVE CATALOG & CONFIG PREVIEW ====================
  async function loadCatalog(preserveSelection = false) {
    const prevTopic = preserveSelection ? $("#ctx-topic").value : "";
    const prevRun = preserveSelection ? $("#ctx-run").value : "";
    const prevCmp = preserveSelection ? $("#ctx-compare").value : "";
    const prevCfg = preserveSelection ? $("#ctx-config").value : "";
    const year = parseInt($("#ctx-year").value || "2027", 10);

    try {
      const url = `/api/catalog?topic=${encodeURIComponent(prevTopic)}&year=${year}`;
      const res = await fetch(url);
      const data = await res.json();
      state.catalog = data;

      // Topics
      $("#ctx-topic").innerHTML = (data.topics || []).map(t =>
        `<option value="${escHtml(t.id)}">${escHtml(t.name)}</option>`
      ).join("");
      if (preserveSelection && prevTopic) $("#ctx-topic").value = prevTopic;

      // Runs
      const runs = data.runs || [];
      const runOpts = runs.map(r => {
        const pin = r.pinned ? `[${r.pinned.label}] ` : (r.kind === "quickwin" ? "[QW] " : "");
        const nwo = r.so_chinh && r.so_chinh["%NetWO / ending"] != null
          ? ` · ${(r.so_chinh["%NetWO / ending"] * 100).toFixed(2)}%`
          : "";
        return `<option value="${escHtml(r.run_id)}">${escHtml(pin + r.run_id + nwo)}</option>`;
      }).join("");
      $("#ctx-run").innerHTML = runOpts || `<option value="">(Không thấy Run)</option>`;
      $("#ctx-compare").innerHTML = `<option value="">(Không đối chiếu Run)</option>` + runOpts;

      if (preserveSelection && prevRun && runs.some(r => r.run_id === prevRun)) {
        $("#ctx-run").value = prevRun;
      } else {
        const kv = runs.find(r => r.pinned && r.pinned.role === "ky_vong") || runs[0];
        if (kv) $("#ctx-run").value = kv.run_id;
      }

      if (preserveSelection && prevCmp && runs.some(r => r.run_id === prevCmp)) {
        $("#ctx-compare").value = prevCmp;
      } else {
        const bs = runs.find(r => r.pinned && r.pinned.role === "base" && r.run_id !== $("#ctx-run").value);
        if (bs) $("#ctx-compare").value = bs.run_id;
      }

      // Plan sheets
      const sheets = (data.plan && data.plan.plan_sheets) || [];
      $("#ctx-plan").innerHTML = `<option value="">(Không gắn KH)</option>` + sheets.map(s =>
        `<option value="${escHtml(s)}">${escHtml(s)}</option>`
      ).join("");
      if (data.plan && data.plan.default_sheet) {
        $("#ctx-plan").value = data.plan.default_sheet;
      }

      // Configs
      const cfgs = data.configs || [];
      $("#ctx-config").innerHTML = cfgs.map(c =>
        `<option value="${escHtml(c.name)}">${escHtml(c.name)} (${c.mtime})</option>`
      ).join("") || `<option value="">(Không thấy config)</option>`;
      if (preserveSelection && prevCfg && cfgs.some(c => c.name === prevCfg)) {
        $("#ctx-config").value = prevCfg;
      } else {
        const v24c = cfgs.find(c => c.name.includes("v24")) || cfgs[0];
        if (v24c) $("#ctx-config").value = v24c.name;
      }

      // Macro scenarios
      const macros = data.macro_scenarios || ["RR01_BASE"];
      $("#roll-macro").innerHTML = `<option value="">(Không áp Macro Shock)</option>` + macros.map(m =>
        `<option value="${escHtml(m)}">${escHtml(m)}</option>`
      ).join("");
      if (macros.includes("RR01_BASE")) $("#roll-macro").value = "RR01_BASE";

      $("#hdr-status-badge").textContent = `${runs.length} Run thật · ${cfgs.length} Config`;
      updateAiContextLine();

      await loadConfigPreview();
      await refreshStagePlan();
      if (state.purposeMode === "stress") loadSensitivity();
      if (state.step === "3") {
        loadReportData();
        loadRunArtifacts();
      }
    } catch (e) {
      $("#hdr-status-badge").textContent = "Lỗi kết nối API";
      showToast("Không tải được /api/catalog: " + e.message, true);
    }
  }

  async function loadConfigPreview() {
    const file = $("#ctx-config").value;
    const topic = $("#ctx-topic").value;
    if (!file) return;
    $("#cfg-preview-meta").textContent = `Đang đọc ${file}...`;
    try {
      const res = await fetch(`/api/configs/preview?file=${encodeURIComponent(file)}&topic=${encodeURIComponent(topic)}`);
      const data = await res.json();
      if (data.error) {
        $("#cfg-preview-meta").textContent = data.error;
        return;
      }
      state.configPreview = data;

      // Sync Mode 1 model_settings checkboxes from real Excel
      const ms = data.model_settings || {};
      if (typeof ms.run_open_balance === "boolean") $("#ms-ob").checked = ms.run_open_balance;
      if (typeof ms.run_new_disbur === "boolean") $("#ms-nd").checked = ms.run_new_disbur;
      if (typeof ms.enable_seasonality === "boolean") $("#ms-seas").checked = ms.enable_seasonality;
      if (typeof ms.enable_rr_adjust === "boolean") $("#ms-rr").checked = ms.enable_rr_adjust;
      if (typeof ms.enable_cohort_curve_adjust === "boolean") $("#ms-cc").checked = ms.enable_cohort_curve_adjust;
      if (ms.snapshot_yyyymm && !isNaN(Number(ms.snapshot_yyyymm))) {
        $("#ctx-snapshot").value = Number(ms.snapshot_yyyymm);
      }

      // Warnings
      const wBox = $("#cfg-warnings-box");
      if (data.warnings && data.warnings.length) {
        wBox.innerHTML = "<b>Cảnh báo kiểm tra file Config:</b><br>" + data.warnings.map(escHtml).join("<br>");
        wBox.classList.remove("hidden");
      } else {
        wBox.classList.add("hidden");
      }

      // rr_adjust table
      const rr = data.rr_adjust || { columns: [], rows: [], total: 0 };
      $("#rr-count-badge").textContent = `${rr.total} dòng`;
      $("#cfg-preview-meta").textContent = `File: ${data.rel_path} · ${rr.total} rule rr_adjust · ${(data.disbur_adjust && data.disbur_adjust.total) || 0} dòng disbur_adjust`;

      const ci = name => rr.columns.indexOf(name);
      const valAt = (row, name) => {
        const idx = ci(name);
        return idx >= 0 && row[idx] != null ? row[idx] : "";
      };

      if (!rr.rows.length) {
        $("#cfg-rr-body").innerHTML = `<tr><td colspan="7" class="l ll-muted">File config này chưa có dòng rr_adjust nào (chạy tự nhiên).</td></tr>`;
      } else {
        $("#cfg-rr-body").innerHTML = rr.rows.map((row, idx) => {
          const ym = valAt(row, "yyyymm") || `${valAt(row, "yyyymm_from") || "*"}→${valAt(row, "yyyymm_to") || "*"}`;
          const ast = valAt(row, "asset_type") || "*";
          const kh = `${valAt(row, "cus_new_old") || "*"} / ${valAt(row, "ctr_type_fc") || "*"}`;
          const bkt = `${valAt(row, "bucket") || "*"} (${valAt(row, "adj_mode") || "REL"})`;
          const edits = ["B0", "B1", "B2", "B3", "B4", "Close", "close_adj", "paydown_adj"]
            .map(k => {
              const v = valAt(row, k);
              if (v === "" || v === 0 || v === "0") return null;
              const num = Number(v);
              return `${k}:${isNaN(num) ? v : (num >= 0 ? "+" : "") + (num * 100).toFixed(1) + "%"}`;
            }).filter(Boolean).join(" ");
          const note = valAt(row, "note") || valAt(row, "loai_dieu_chinh") || "";
          return `<tr>
            <td class="l"><input type="checkbox" class="rr-row-chk" data-idx="${idx}" checked /></td>
            <td class="l num">${escHtml(ym)}</td>
            <td class="l">${escHtml(ast)}</td>
            <td class="l">${escHtml(kh)}</td>
            <td class="l font-bold">${escHtml(bkt)}</td>
            <td class="l num font-bold" style="color:var(--ll-pine)">${escHtml(edits || "0")}</td>
            <td class="l ll-muted" title="${escHtml(note)}">${escHtml(String(note).slice(0, 48))}</td>
          </tr>`;
        }).join("");
      }

      const db = data.disbur_adjust || { total: 0 };
      $("#cfg-disbur-summary").textContent = `Sheet disbur_adjust: ${db.total} dòng điều chỉnh giải ngân đang có trong file.`;
    } catch (e) {
      $("#cfg-preview-meta").textContent = "Lỗi tải preview config: " + e.message;
    }
  }

  // ==================== 3. SMART STAGE PLANNER (STEP 2 DAG) ====================
  async function refreshStagePlan() {
    const scope = $("#ctx-scope").value;
    const runOb = scope === "nd" ? false : $("#ms-ob").checked;
    const runNd = scope === "ob" ? false : $("#ms-nd").checked;
    const mobSel = $("#roll-mob-sel").value;
    const body = {
      base_run: $("#ctx-run").value,
      snapshot: parseInt($("#ctx-snapshot").value || "202611", 10),
      topic: $("#ctx-topic").value,
      config_file: $("#ctx-config").value,
      purpose_mode: state.purposeMode,
      mob_changed: mobSel === "changed",
      force_fresh: mobSel === "fresh",
      run_open_balance: runOb,
      run_new_disbur: runNd,
    };
    try {
      const res = await fetch("/api/pipeline/plan_stages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const plan = await res.json();
      if (plan.error) return;
      state.stagePlan = plan;

      const cls = plan.tier === "quick_replay" ? "pine" : (plan.tier === "fresh_full" ? "solid" : "ochre");
      $("#s1-route-pill").className = "badge " + cls;
      $("#s1-route-pill").textContent = plan.tier_label;
      $("#s1-eta-text").textContent = `Ước tính: ${plan.eta}`;

      $("#mini-route-label").textContent = plan.tier_label;
      $("#mini-route-sub").textContent = (plan.notes && plan.notes[0]) || "";

      $("#dag-tier-badge").className = "badge " + cls;
      $("#dag-tier-badge").textContent = plan.tier_label;
      $("#dag-eta-badge").textContent = plan.eta;
      $("#dag-cli-preview").textContent = plan.cli_preview || "";
      $("#dag-notes-box").innerHTML = (plan.notes || []).map(n => `<div>• ${escHtml(n)}</div>`).join("")
        + `<div class="ll-muted">Run nền engine: <b>${escHtml(plan.base_run || "Không có")}</b> (Snapshot nền: <b>${escHtml(plan.base_snapshot || "—")}</b> · Yêu cầu: <b>${escHtml(plan.requested_snapshot)}</b>)</div>`;

      $("#dag-grid").innerHTML = (plan.stages || []).map(st => `
        <div class="step-node ${st.status} ${state.selectedStageId === st.id ? "selected" : ""}" data-st="${st.id}">
          <div class="flex items-center justify-between text-xs font-bold mb-1">
            <span class="ll-muted">B${st.step_num}</span>
            <span style="color:${st.status === "reused" ? "var(--ll-pine)" : (st.status === "fresh" ? "var(--ll-cinnabar)" : "var(--ll-ochre)")}">${escHtml(st.status_label)}</span>
          </div>
          <div class="font-extrabold text-xs ll-ink">${escHtml(st.name)}</div>
          <div class="text-xs ll-muted mt-1 truncate" title="${escHtml(st.artifact)}">${escHtml(st.artifact)}</div>
        </div>`).join("");

      $$(".step-node").forEach(el => el.addEventListener("click", () => {
        state.selectedStageId = el.dataset.st;
        $$(".step-node").forEach(x => x.classList.toggle("selected", x === el));
      }));
    } catch (e) {
      // keep UI responsive
    }
  }

  // ==================== 4. SAFE CONFIG CREATION & REAL JOB RUNNER (SSE) ====================
  async function saveDerivedConfig(customName, extraMs = null) {
    const src = $("#ctx-config").value;
    const dst = (customName || $("#lv-dst-name").value || "").trim();
    if (!src || !dst) {
      showToast("Hãy chọn config nguồn và nhập tên config đích mới.", true);
      return null;
    }
    const disabled = $$(".rr-row-chk").filter(c => !c.checked).map(c => parseInt(c.dataset.idx, 10));
    const scope = $("#ctx-scope").value;
    const msPatch = extraMs || {
      run_open_balance: scope === "nd" ? false : $("#ms-ob").checked,
      run_new_disbur: scope === "ob" ? false : $("#ms-nd").checked,
      enable_seasonality: $("#ms-seas").checked,
      enable_rr_adjust: $("#ms-rr").checked,
      enable_cohort_curve_adjust: $("#ms-cc").checked,
    };
    const levers = {
      yyyymm_from: parseInt($("#lv-ym-from").value || "202701", 10),
      yyyymm_to: parseInt($("#lv-ym-to").value || "202712", 10),
      asset_type: $("#lv-asset").value,
      cus_new_old: $("#lv-cus").value,
      rfw_rel: (parseFloat($("#lv-rfw").value) || 0) / 100.0,
      r34_rel: (parseFloat($("#lv-r34").value) || 0) / 100.0,
      close_rel: (parseFloat($("#lv-close").value) || 0) / 100.0,
      gn_rel: (parseFloat($("#lv-gn").value) || 0) / 100.0,
      note: "FC Workbench UI lever",
    };
    try {
      const res = await fetch("/api/configs/create_derived", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: $("#ctx-topic").value,
          src_config: src,
          dst_config: dst,
          model_settings: msPatch,
          disabled_rr_rows: disabled,
          levers,
        }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        showToast(data.error || "Không tạo được config mới", true);
        return null;
      }
      showToast(`Đã tạo config mới an toàn: ${data.file}`);
      await loadCatalog(true);
      $("#ctx-config").value = data.file;
      await loadConfigPreview();
      return data.file;
    } catch (e) {
      showToast("Lỗi tạo config: " + e.message, true);
      return null;
    }
  }

  async function startJob(action, params) {
    try {
      const res = await fetch("/api/jobs/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, params }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        showToast(data.error || "Không khởi chạy được tác vụ", true);
        return;
      }
      const job = data.job;
      state.activeJobId = job.job_id;
      state.lastCreatedRunId = (job.meta && job.meta.created_run_id) || null;
      goStep("2");
      attachJobStream(job);
      loadJobsHistory();
    } catch (e) {
      showToast("Lỗi gọi /api/jobs/start: " + e.message, true);
    }
  }

  function attachJobStream(job) {
    if (state.activeJobES) {
      state.activeJobES.close();
      state.activeJobES = null;
    }
    const term = $("#job-log-terminal");
    term.textContent = `[Khởi chạy] ${job.title}\n$ ${job.cmd_display}\n` + "-".repeat(68) + "\n";
    $("#job-cmd-line").textContent = `$ python ${job.cmd_display}`;
    $("#job-status-badge").className = "badge ochre";
    $("#job-status-badge").textContent = `ĐANG CHẠY · ${job.title}`;
    $("#job-elapsed").textContent = "";
    $("#btn-job-kill").classList.remove("hidden");
    $("#btn-job-open-run").classList.add("hidden");
    $("#mini-job-pill").classList.remove("hidden");
    $("#mini-job-pill").textContent = `Đang chạy: ${job.action}`;
    state.stageForcedOpen = true;
    state.stageManualClosed = false;
    state.aiStageActive = false;
    state.bgWatchActive = false;
    syncStageVisibility();
    setScene(job.scene || "quickwin", "running", job.subtitle || job.title);

    const es = new EventSource(`/api/jobs/${encodeURIComponent(job.job_id)}/stream`);
    state.activeJobES = es;

    es.onmessage = ev => {
      try {
        const msg = JSON.parse(ev.data);
        if (msg.type === "log") {
          term.textContent += msg.line + "\n";
          term.scrollTop = term.scrollHeight;
        } else if (msg.type === "done") {
          es.close();
          state.activeJobES = null;
          $("#btn-job-kill").classList.add("hidden");
          $("#mini-job-pill").classList.add("hidden");
          const ok = msg.status === "done";
          $("#job-status-badge").className = "badge " + (ok ? "pine" : (msg.status === "need_engine" ? "ochre" : "solid"));
          $("#job-status-badge").textContent = ok
            ? `HOÀN TẤT (mã 0 · ${msg.elapsed || 0}s)`
            : `KẾT THÚC: ${msg.status} (mã ${msg.exit_code} · ${msg.elapsed || 0}s)`;
          $("#job-elapsed").textContent = `Tổng thời gian: ${msg.elapsed || 0}s`;
          setScene(job.scene || "quickwin", ok ? "done" : "failed", ok ? `Đã hoàn tất ${job.title} trong ${msg.elapsed}s` : `Kết thúc với trạng thái ${msg.status}`);

          if (msg.meta && msg.meta.created_run_id) {
            state.lastCreatedRunId = msg.meta.created_run_id;
          }
          if (ok && state.lastCreatedRunId) {
            $("#btn-job-open-run").classList.remove("hidden");
          }
          loadCatalog(true);
          loadJobsHistory();
          if (job.action === "fc_sensitivity" && ok) loadSensitivity();
          if (ok) showToast(`Hoàn tất: ${job.title} (${msg.elapsed}s)`);
        }
      } catch (err) {
        // ignore ping parse issues
      }
    };
    es.onerror = () => {
      es.close();
      state.activeJobES = null;
    };
  }

  async function loadJobsHistory() {
    try {
      const res = await fetch("/api/jobs");
      const data = await res.json();
      const list = data.jobs || [];
      const sel = $("#job-history-select");
      sel.innerHTML = `<option value="">-- Lịch sử tiến trình (${list.length}) --</option>` + list.map(j =>
        `<option value="${escHtml(j.job_id)}">[${escHtml(j.status)}] ${escHtml(j.started_at)} · ${escHtml(j.title)}</option>`
      ).join("");
      if (state.activeJobId && list.some(j => j.job_id === state.activeJobId)) {
        sel.value = state.activeJobId;
      }
    } catch (e) { /* ignore */ }
  }

  async function inspectHistoricalJob(jobId) {
    if (!jobId) return;
    try {
      const res = await fetch(`/api/jobs/${encodeURIComponent(jobId)}`);
      const j = await res.json();
      if (j.error) return;
      state.activeJobId = j.job_id;
      $("#job-cmd-line").textContent = `$ python ${j.cmd_display || ""}`;
      $("#job-log-terminal").textContent = (j.lines || []).join("\n") || "(Không có dòng log)";
      $("#job-status-badge").className = "badge " + (j.status === "done" ? "pine" : (j.status === "running" ? "ochre" : "solid"));
      $("#job-status-badge").textContent = `${j.status.toUpperCase()} · ${j.title}`;
      $("#job-elapsed").textContent = j.elapsed != null ? `${j.elapsed}s` : "";
      $("#btn-job-kill").classList.toggle("hidden", j.status !== "running");
      if (j.status === "running") attachJobStream(j);
    } catch (e) { /* ignore */ }
  }

  // ==================== 5. MODE 4: REAL SENSITIVITY TORNADO ====================
  async function loadSensitivity() {
    const runId = $("#ctx-run").value;
    if (!runId) return;
    const host = $("#stress-tornado");
    host.innerHTML = `<div class="ll-muted">Đang đọc sensitivity của ${escHtml(runId)}...</div>`;
    try {
      const res = await fetch(`/api/runs/${encodeURIComponent(runId)}/sensitivity`);
      const data = await res.json();
      if (!data.available || !data.tong || !data.tong.length) {
        host.innerHTML = `<div class="p-3 rounded-lg border ll-ink2" style="background:var(--ll-panel)">Run <b>${escHtml(runId)}</b> chưa có file <code>sensitivity_*.xlsx</code>. Hãy bấm <b>Chạy fc_sensitivity.py ngay</b> ở cột trái để tính độ nhạy thật cho Run này.</div>`;
        $("#stress-meta-note").textContent = "Chưa có dữ liệu độ nhạy cho Run hiện tại.";
        return;
      }
      $("#stress-meta-note").textContent = `Nguồn: ${data.file}` + (data.inherited_from ? ` (kế thừa từ Run nền ${data.inherited_from})` : "");
      const rows = data.tong.slice().sort((a, b) => Math.abs(b.dWO_per_1pct || 0) - Math.abs(a.dWO_per_1pct || 0));
      const maxAbs = Math.max(1, ...rows.map(r => Math.abs(Number(r.dWO_per_1pct) || 0)));
      host.innerHTML = rows.map(r => {
        const val = Number(r.dWO_per_1pct) || 0;
        const pctW = Math.max(4, Math.round((Math.abs(val) / maxAbs) * 100));
        const isPos = val >= 0;
        return `
          <div style="display:grid;grid-template-columns:155px 1fr 1fr;align-items:center;gap:6px">
            <span class="font-semibold truncate" title="${escHtml(r.ten || r.driver)}">${escHtml(r.ten || r.driver)}</span>
            <div class="flex justify-end items-center gap-1">
              ${!isPos ? `<span class="num font-bold" style="color:var(--ll-pine)">${val.toFixed(1)}</span><div style="height:15px;width:${pctW}%;background:var(--ll-pine);border-radius:4px 0 0 4px"></div>` : ""}
            </div>
            <div class="flex items-center gap-1">
              ${isPos ? `<div style="height:15px;width:${pctW}%;background:var(--ll-cinnabar);border-radius:0 4px 4px 0"></div><span class="num font-bold" style="color:var(--ll-cinnabar)">+${val.toFixed(1)}</span>` : ""}
            </div>
          </div>`;
      }).join("");
    } catch (e) {
      host.innerHTML = `<div class="ll-muted">Lỗi tải sensitivity: ${escHtml(e.message)}</div>`;
    }
  }

  // ==================== 6. STEP 3: LIVE MULTI-BENCHMARK REPORT & ARTIFACTS ====================
  function fmtVal(v, isPct) {
    if (v == null || isNaN(Number(v))) return "—";
    const n = Number(v);
    if (isPct) return (n * 100).toFixed(2) + "%";
    return Math.abs(n) >= 100 ? Math.round(n).toLocaleString("en-US") : n.toFixed(1);
  }
  function fmtDelta(d, isPct) {
    if (d == null || isNaN(Number(d))) return "—";
    const n = Number(d);
    const sign = n > 0 ? "+" : "";
    if (isPct) return `${sign}${(n * 100).toFixed(2)}đ`;
    return `${sign}${Math.abs(n) >= 100 ? Math.round(n).toLocaleString("en-US") : n.toFixed(1)}`;
  }
  function deltaColor(d, goodDir) {
    if (d == null || Math.abs(Number(d)) < 1e-6 || goodDir === "neutral") return "var(--ll-muted)";
    const good = goodDir === "up" ? d > 0 : d < 0;
    return good ? "var(--ll-pine)" : "var(--ll-cinnabar)";
  }

  async function loadReportData(keepFilterOptions = false) {
    const runId = $("#ctx-run").value;
    if (!runId) return;
    const compare = $("#ctx-compare").value || "";
    const year = parseInt($("#ctx-year").value || "2027", 10);
    const asset = keepFilterOptions ? ($("#flt-asset").value || "ALL") : "ALL";
    const cus = keepFilterOptions ? ($("#flt-cus").value || "ALL") : "ALL";
    const ctr = keepFilterOptions ? ($("#flt-ctr").value || "ALL") : "ALL";
    const scope = $("#ctx-scope").value || "both";

    $("#rpt-context-pill").textContent = `Đang tải báo cáo ${runId}...`;
    try {
      const qs = new URLSearchParams({ compare, year: String(year), asset, cus, ctr, scope });
      const res = await fetch(`/api/runs/${encodeURIComponent(runId)}/report_data?${qs.toString()}`);
      const data = await res.json();
      if (!res.ok || data.error) {
        $("#rpt-context-pill").textContent = data.error || "Không có báo cáo";
        $("#kpi-cards-grid").innerHTML = `<div class="ll-card p-4" style="grid-column:1/-1">${escHtml(data.error || "Run này chưa có dữ liệu báo cáo Excel.")}</div>`;
        return;
      }
      state.reportData = data;

      // Update dynamic layer filter dropdowns from run's actual dimensions
      if (!keepFilterOptions && data.available_dims) {
        const d = data.available_dims;
        $("#flt-asset").innerHTML = `<option value="ALL">Tài sản: Tất cả (2W + 4W)</option>` +
          (d.assets || []).map(a => `<option value="${escHtml(a)}">${escHtml(a)}</option>`).join("");
        $("#flt-cus").innerHTML = `<option value="ALL">KH: Tất cả</option>` +
          (d.cus_list || []).map(c => `<option value="${escHtml(c)}">KH ${escHtml(c)}</option>`).join("");
        $("#flt-ctr").innerHTML = `<option value="ALL">Loại HĐ: Tất cả</option>` +
          (d.ctr_list || []).map(c => `<option value="${escHtml(c)}">${escHtml(c)}</option>`).join("");
      }

      renderAllReportTabs();
    } catch (e) {
      $("#rpt-context-pill").textContent = "Lỗi tải báo cáo";
      showToast("Lỗi tải báo cáo Step 3: " + e.message, true);
    }
  }

  function renderAllReportTabs() {
    const data = state.reportData;
    if (!data) return;
    const m = data.meta || {};
    const f = m.filter || {};
    const fltLabel = [
      f.asset && f.asset !== "ALL" ? f.asset : "2W+4W",
      f.cus && f.cus !== "ALL" ? `KH ${f.cus}` : "",
      f.ctr && f.ctr !== "ALL" ? f.ctr : "",
    ].filter(Boolean).join(" · ");

    $("#rpt-context-pill").textContent = `${m.run_id} (${m.kind === "quickwin" ? "Quick-win" : "Engine"}) · Năm ${m.year} · ${fltLabel}`;
    $("#ov-source-badge").textContent = m.source_file || "Dữ liệu thật";

    renderOverviewTab(data);
    renderBreakdownTab(data);
    renderTransmissionTab(data);
    renderCohortTab(data);
    renderTrendingTab(data);
  }

  function renderOverviewTab(data) {
    const showHist = $("#cmp-hist").checked;
    const showPlan = $("#cmp-plan").checked;
    const showBase = $("#cmp-base").checked;
    const ov = data.overview || {};
    const yl = ov.years_label || { prev2: 2025, prev1: 2026, target: 2027 };

    // 6 KPI Cards
    $("#kpi-cards-grid").innerHTML = (ov.cards || []).map(c => {
      const sub1 = c.delta_prev1 != null
        ? `<div class="text-xs font-semibold mt-1" style="color:${deltaColor(c.delta_prev1, c.good_dir)}">${fmtDelta(c.delta_prev1, c.is_pct)} vs ${yl.prev1}</div>`
        : `<div class="text-xs ll-muted mt-1">—</div>`;
      const sub2 = c.delta_cmp != null
        ? `<div class="text-xs ll-muted">${fmtDelta(c.delta_cmp, c.is_pct)} vs đối chiếu</div>`
        : (c.plan != null ? `<div class="text-xs ll-muted">KH: ${fmtVal(c.plan, c.is_pct)}</div>` : "");
      return `
        <div class="ll-card p-3">
          <div class="text-xs ll-muted">${escHtml(c.label)}</div>
          <div class="text-lg font-extrabold num mt-1 ll-ink">${fmtVal(c.value, c.is_pct)}${c.is_pct ? "" : " " + escHtml(c.unit)}</div>
          ${sub1}${sub2}
        </div>`;
    }).join("");

    // Multi-benchmark Table
    const cmpLbl = (data.meta && data.meta.compare_run_id) || "Run đối chiếu";
    $("#ov-table-head").innerHTML = `<tr>
      <th class="l">Chỉ tiêu</th>
      ${showHist ? `<th>Actual ${yl.prev2}</th><th>Actual/TT ${yl.prev1}</th>` : ""}
      <th>FC ${yl.target}</th>
      ${showHist ? `<th>Δ vs ${yl.prev1}</th>` : ""}
      ${showPlan ? `<th>Kế hoạch</th><th>Δ vs KH</th>` : ""}
      ${showBase ? `<th>${escHtml(cmpLbl.slice(0, 18))}</th><th>Δ vs Đối chiếu</th>` : ""}
    </tr>`;

    $("#ov-table-body").innerHTML = (ov.table_rows || []).map(r => `
      <tr>
        <td class="l font-semibold">${escHtml(r.label)} <span class="ll-muted">(${escHtml(r.unit)})</span></td>
        ${showHist ? `<td class="num ll-muted">${fmtVal(r.hist_prev2, r.is_pct)}</td><td class="num">${fmtVal(r.hist_prev1, r.is_pct)}</td>` : ""}
        <td class="num font-extrabold">${fmtVal(r.fc_val, r.is_pct)}</td>
        ${showHist ? `<td class="num font-bold" style="color:${deltaColor(r.delta_hist, r.good_dir)}">${fmtDelta(r.delta_hist, r.is_pct)}</td>` : ""}
        ${showPlan ? `<td class="num">${fmtVal(r.plan_val, r.is_pct)}</td><td class="num font-bold" style="color:${deltaColor(r.delta_plan, r.good_dir)}">${fmtDelta(r.delta_plan, r.is_pct)}</td>` : ""}
        ${showBase ? `<td class="num">${fmtVal(r.cmp_val, r.is_pct)}</td><td class="num font-bold" style="color:${deltaColor(r.delta_cmp, r.good_dir)}">${fmtDelta(r.delta_cmp, r.is_pct)}</td>` : ""}
      </tr>`).join("");

    // 14 FCS Standards
    const std = (data.meta && data.meta.standards) || {};
    const vBadge = $("#fcs-verdict-badge");
    if (!std.available) {
      vBadge.className = "badge ochre";
      vBadge.textContent = "Chưa chạy fc_standards";
      $("#fcs-list-box").innerHTML = `<div class="ll-muted">Chưa thấy <code>fc_standards.json</code> cho Run này. Vào <b>Bước 1 → Mục đích 5</b> để chạy <code>fc_standards.py</code>.</div>`;
    } else {
      const ok = String(std.ket_luan || "").toLowerCase() === "dat";
      vBadge.className = "badge " + (ok ? "pine" : "solid");
      vBadge.textContent = `${ok ? "ĐẠT CỔNG" : "CÓ CỜ / CHẶN"} (${std.cong || "report"})`;
      $("#fcs-list-box").innerHTML = (std.ket_qua || []).map(it => {
        const st = it.trang_thai;
        const bCls = st === "dat" ? "pine" : (st === "co" ? "ochre" : "solid");
        const stLbl = st === "dat" ? "ĐẠT" : (st === "co" ? `CỜ (${it.so_co || 0})` : String(st || "").toUpperCase());
        return `
          <div class="p-2 rounded-lg border ll-alt">
            <div class="flex items-center justify-between gap-2">
              <span class="font-bold ll-ink">${escHtml(it.id)} · ${escHtml(it.ten)}</span>
              <span class="badge ${bCls}">${escHtml(stLbl)}</span>
            </div>
            <div class="ll-muted mt-1">${escHtml(it.ghi_chu || "")}</div>
            ${it.ack ? `<div class="mt-1 p-1.5 rounded border" style="background:var(--ll-panel);font-size:11px"><b>Giải trình đã duyệt:</b> ${escHtml(String(it.ack).slice(0, 260))}</div>` : ""}
          </div>`;
      }).join("");
    }
  }

  function renderBreakdownTab(data) {
    const bd = data.breakdown || {};
    $("#bd-cmp-badge").textContent = `So sánh: ${bd.compare_label || "Actual 12T"}`;
    const rows = bd.rows || [];
    if (!rows.length) {
      $("#bd-table-body").innerHTML = `<tr><td colspan="9" class="l ll-muted">Không có dữ liệu phân rã.</td></tr>`;
      return;
    }
    $("#bd-table-body").innerHTML = rows.map(r => {
      const pad = r.level === 0 ? "" : (r.level === 1 ? "padding-left:14px" : (r.level === 2 ? "padding-left:28px" : "padding-left:42px"));
      const bold = r.level <= 1 ? "font-extrabold" : "";
      const bg = r.level === 0 ? "background:var(--ll-soft)" : "";
      const rfwTxt = `${fmtVal(r.rfw_fc, true)} <span class="ll-muted">(LS ${fmtVal(r.rfw_act12, true)})</span>`;
      const rmTxt = (r.rate_eff != null && r.mix_eff != null)
        ? `Rate ${fmtDelta(r.rate_eff, true)} / Mix ${fmtDelta(r.mix_eff, true)}`
        : "—";
      return `<tr class="${bold}" style="${bg}">
        <td class="l" style="${pad}">${escHtml(r.label)}</td>
        <td class="num">${fmtVal(r.gn, false)}</td>
        <td class="num">${fmtVal(r.share_gn, true)}</td>
        <td class="num">${fmtVal(r.dpd0_eom, false)}</td>
        <td class="num">${rfwTxt}</td>
        <td class="num">${fmtVal(r.new_wo, false)}</td>
        <td class="num">${fmtVal(r.netwo_pct, true)}</td>
        <td class="num font-bold" style="color:${deltaColor(r.delta_wo, "down")}">${fmtDelta(r.delta_wo, false)}</td>
        <td class="num ll-ink2">${rmTxt}</td>
      </tr>`;
    }).join("");
  }

  function renderTransmissionTab(data) {
    const tr = data.transmission || {};
    const layers = tr.layers || [];
    const act12 = tr.actual_12m || {};

    if (!layers.length) {
      $("#tr-layers-box").innerHTML = `<div class="ll-muted">Run này chưa có sheet <code>Fact_Lop</code> (L0 → L7).</div>`;
    } else {
      const maxRfw = Math.max(0.05, act12.rfw || 0, ...layers.map(l => l.rfw || 0));
      const actRow = act12.rfw != null ? `
        <div class="flex items-center gap-2">
          <span style="width:180px" class="font-semibold ll-muted truncate">Actual 12T gần nhất</span>
          <div class="bar-track"><div class="bar-fill" style="width:${Math.round((act12.rfw / maxRfw) * 100)}%;background:#8C8375"></div></div>
          <span style="width:60px" class="text-right font-bold num">${fmtVal(act12.rfw, true)}</span>
          <span style="width:74px" class="text-right ll-muted num">—</span>
        </div>` : "";
      $("#tr-layers-box").innerHTML = actRow + layers.map((l, idx) => {
        const w = l.rfw != null ? Math.max(4, Math.round((l.rfw / maxRfw) * 100)) : 0;
        const isLast = idx === layers.length - 1;
        const color = isLast ? "var(--ll-pine)" : (l.delta_rfw > 0.0001 ? "var(--ll-cinnabar)" : (l.delta_rfw < -0.0001 ? "var(--ll-pine)" : "var(--ll-indigo)"));
        return `
          <div class="flex items-center gap-2 ${isLast ? "pt-2 border-t" : ""}">
            <span style="width:180px" class="${isLast ? "font-extrabold" : "font-semibold"} truncate" title="${escHtml(l.layer)}">${escHtml(l.layer)}</span>
            <div class="bar-track"><div class="bar-fill" style="width:${w}%;background:${color}"></div></div>
            <span style="width:60px" class="text-right font-bold num">${fmtVal(l.rfw, true)}</span>
            <span style="width:74px" class="text-right num ll-muted">${fmtVal(l.new_wo, false)} tỷ</span>
          </div>`;
      }).join("");
    }

    // Bucket funnel
    $("#tr-funnel-box").innerHTML = (tr.bucket_funnel || []).map((b, i) => {
      const diff = (b.fc != null && b.act12 != null) ? (b.fc - b.act12) : null;
      const hot = i === 3;
      return `
        <div class="p-2 rounded-lg border ${hot ? "" : "ll-alt"}" style="${hot ? "background:var(--ll-cinnabar-soft);border-color:var(--ll-cinnabar)" : ""}">
          <div class="ll-muted">${escHtml(b.name)}</div>
          <div class="font-extrabold text-sm num mt-1">${fmtVal(b.fc, true)}</div>
          <div class="text-xs num" style="color:${deltaColor(diff, "down")}">LS: ${fmtVal(b.act12, true)}</div>
        </div>`;
    }).join("");

    // Early Warning table (Fact_EW)
    const ew = tr.early_warning || [];
    $("#tr-ew-body").innerHTML = ew.length
      ? ew.map(r => `<tr>
          <td class="l font-bold">${r.year}</td>
          <td class="num">${fmtVal(r.gn_ty, false)}</td>
          <td class="num">${fmtVal(r.fpd9, true)}</td>
          <td class="num">${fmtVal(r.fpd30, true)}</td>
          <td class="num">${fmtVal(r.d30m3, true)}</td>
          <td class="num">${fmtVal(r.d90m6, true)}</td>
          <td class="num font-bold">${fmtVal(r.wo16, true)}</td>
          <td class="num font-extrabold">${fmtVal(r.wo24, true)}</td>
        </tr>`).join("")
      : `<tr><td colspan="8" class="l ll-muted">Chưa có bảng nợ sớm Fact_EW.</td></tr>`;

    $("#tr-ops-box").innerHTML = `
      <b>Chỉ số vận hành thực tế 12T gần nhất (từ Fact_Sum):</b>
      Tỷ lệ Thu đúng hạn (<code>TĐH</code>) = <b>${fmtVal(act12.tdh, true)}</b> ·
      <code>RollB1daily</code> = <b>${fmtVal(act12.roll_b1_daily, true)}</b> ·
      Exit B0 = <b>${fmtVal(act12.exit, true)}</b>.`;
  }

  function renderCohortTab(data) {
    const coh = data.cohort || {};
    const mobs = coh.mobs || [];
    const rows = state.cohortGran === "monthly" ? (coh.rows_monthly || []) : (coh.rows_half || []);
    const tbl = $("#cohort-heatmap");
    if (!rows.length) {
      tbl.innerHTML = `<tbody><tr><td class="l ll-muted p-3">Chưa có dữ liệu WO Cohort × MOB cho bộ lọc hiện tại.</td></tr></tbody>`;
      return;
    }
    const isCum = state.cohortMode === "cum";
    const maxV = isCum ? 0.14 : 0.02;

    const head = `<thead><tr><th class="l">Cohort</th><th>GN (tỷ)</th>${mobs.map(m => `<th>M${m}</th>`).join("")}</tr></thead>`;
    const body = rows.map((r, rIdx) => {
      const tds = r.cells.map((cell, cIdx) => {
        const v = isCum ? cell.cum : cell.inc;
        if (v == null) return `<td class="ll-muted">—</td>`;
        const ratio = Math.min(1, Math.max(0, v / maxV));
        const bg = `rgba(196, 69, 44, ${(0.06 + ratio * 0.44).toFixed(2)})`;
        const cls = `${cell.is_fc ? "fc-hatch" : ""} ${cell.fcs_count > 0 ? "fcs-hot" : ""}`;
        return `<td class="num ${cls}" style="background:${bg}" data-r="${rIdx}" data-c="${cIdx}" title="${cell.is_fc ? "Dự báo FC" : "Actual"}${cell.fcs_count ? " · Cờ FCS-02 (bấm để giải thích)" : ""}">${(v * 100).toFixed(2)}%</td>`;
      }).join("");
      return `<tr><td class="l font-bold">${escHtml(r.label)}</td><td class="num ll-muted">${fmtVal(r.gn_ty, false)}</td>${tds}</tr>`;
    }).join("");

    tbl.innerHTML = head + `<tbody>${body}</tbody>`;

    $$("#cohort-heatmap td.fcs-hot").forEach(td => td.addEventListener("click", () => {
      const r = rows[parseInt(td.dataset.r, 10)];
      const cell = r.cells[parseInt(td.dataset.c, 10)];
      const dt = cell.fcs_detail || {};
      $("#cohort-explain-bar").innerHTML = `
        <div class="font-extrabold mb-1" style="color:var(--ll-cinnabar)">Cờ FCS-02 · ${escHtml(dt.asset_type || "")} · ${escHtml(dt.ctr_type_fc || "")} · KH ${escHtml(dt.cus_new_old || "")} · Cohort ${escHtml(dt.nam_cohort || r.label)} · MOB ${cell.mob}</div>
        <div class="ll-ink"><b>FC:</b> ${fmtVal(dt.FC, true)} · <b>Actual 12T:</b> ${fmtVal(dt.act_12T, true)} · <b>Biên 24T:</b> [${fmtVal(dt.day, true)} – ${fmtVal(dt.dinh, true)}] (${escHtml(dt.co || "")})</div>
        <div class="mt-1 ll-ink2">${escHtml(dt.giai_thich || "Chưa có giải thích chi tiết trong fc_standards.json.")}</div>`;
    }));
  }

  function renderTrendingTab(data) {
    const tr = data.trending || {};
    const mObj = (tr.metrics || {})[state.trendMetric];
    const svg = $("#svg-trending");
    if (!mObj || !(tr.months || []).length) {
      svg.innerHTML = `<text x="410" y="125" text-anchor="middle" font-size="13" fill="#6C6356">Không có chuỗi thời gian cho chỉ tiêu này.</text>`;
      return;
    }
    const showHist = $("#cmp-hist").checked;
    const showPlan = $("#cmp-plan").checked;
    const showBase = $("#cmp-base").checked;

    const n = tr.months.length;
    const allVals = [
      ...(showHist ? mObj.actual : []),
      ...mObj.fc,
      ...(showPlan ? mObj.plan : []),
      ...(showBase ? mObj.cmp : []),
      ...(showHist ? mObj.hist_min : []),
      ...(showHist ? mObj.hist_max : []),
    ].filter(v => v != null && isFinite(v));

    if (!allVals.length) {
      svg.innerHTML = `<text x="410" y="125" text-anchor="middle" font-size="13" fill="#6C6356">Chuỗi dữ liệu trống.</text>`;
      return;
    }

    let yMin = Math.min(...allVals);
    let yMax = Math.max(...allVals);
    const pad = (yMax - yMin) * 0.14 || (Math.abs(yMax) * 0.1 || 1);
    yMin = Math.max(0, yMin - pad);
    yMax = yMax + pad;

    const L = 58, R = 795, T = 20, B = 208;
    const xAt = i => L + (n > 1 ? (i / (n - 1)) * (R - L) : (R - L) / 2);
    const yAt = v => B - ((v - yMin) / (yMax - yMin)) * (B - T);

    // Y gridlines (5 ticks)
    let gridHtml = "";
    for (let g = 0; g <= 4; g++) {
      const val = yMin + (g / 4) * (yMax - yMin);
      const yy = yAt(val).toFixed(1);
      gridHtml += `<line x1="${L}" y1="${yy}" x2="${R}" y2="${yy}" stroke="#D0D7DE" stroke-width="1" stroke-dasharray="3 3"/>
        <text x="${L - 7}" y="${Number(yy) + 4}" text-anchor="end" font-size="11.5" fill="#656D76">${fmtVal(val, mObj.is_pct)}</text>`;
    }

    // Historical [Min-Max] band polygon
    let bandHtml = "";
    if (showHist) {
      const hiPts = [];
      const loPts = [];
      for (let i = 0; i < n; i++) {
        if (mObj.hist_max[i] != null && mObj.hist_min[i] != null) {
          hiPts.push(`${xAt(i).toFixed(1)},${yAt(mObj.hist_max[i]).toFixed(1)}`);
          loPts.unshift(`${xAt(i).toFixed(1)},${yAt(mObj.hist_min[i]).toFixed(1)}`);
        }
      }
      if (hiPts.length >= 2) {
        bandHtml = `<polygon points="${[...hiPts, ...loPts].join(" ")}" fill="#D4A72C" opacity=".16"/>`;
      }
    }

    // Snapshot divider
    const firstFcIdx = (tr.statuses || []).indexOf("F");
    const snapLine = firstFcIdx > 0
      ? `<line x1="${xAt(firstFcIdx - 0.5).toFixed(1)}" y1="${T}" x2="${xAt(firstFcIdx - 0.5).toFixed(1)}" y2="${B}" stroke="#AFB8C1" stroke-width="1.3" stroke-dasharray="5 4"/>
         <text x="${xAt(firstFcIdx - 0.5).toFixed(1)}" y="${T - 5}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#9A6700">Mốc Snapshot</text>`
      : "";

    const buildPath = arr => {
      let d = "";
      let pen = false;
      for (let i = 0; i < n; i++) {
        if (arr[i] == null) { pen = false; continue; }
        d += (pen ? "L" : "M") + `${xAt(i).toFixed(1)},${yAt(arr[i]).toFixed(1)} `;
        pen = true;
      }
      return d;
    };

    const pAct = showHist ? `<path d="${buildPath(mObj.actual)}" fill="none" stroke="#1F883D" stroke-width="2.4"/>` : "";
    const pFc = `<path d="${buildPath(mObj.fc)}" fill="none" stroke="#CF4A28" stroke-width="2.4" stroke-dasharray="6 4"/>`;
    const pPlan = showPlan ? `<path d="${buildPath(mObj.plan)}" fill="none" stroke="#0969DA" stroke-width="1.8" stroke-dasharray="3 3"/>` : "";
    const pCmp = showBase ? `<path d="${buildPath(mObj.cmp)}" fill="none" stroke="#8250DF" stroke-width="1.8" stroke-dasharray="2 4"/>` : "";

    const dots = mObj.fc.map((v, i) => v != null && tr.statuses[i] === "F"
      ? `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(v).toFixed(1)}" r="3.2" fill="#CF4A28"><title>${tr.months[i]}: ${fmtVal(v, mObj.is_pct)}</title></circle>`
      : "").join("");

    const stepLbl = Math.max(1, Math.ceil(n / 12));
    const xLabels = tr.months.map((lbl, i) => (i % stepLbl === 0 || i === n - 1)
      ? `<text x="${xAt(i).toFixed(1)}" y="${B + 18}" text-anchor="middle" font-size="11.5" fill="#656D76">${lbl.slice(2)}</text>`
      : "").join("");

    svg.innerHTML = `${gridHtml}${bandHtml}${snapLine}${pCmp}${pPlan}${pAct}${pFc}${dots}${xLabels}`;
  }

  // ==================== 7. ARTIFACTS, EXCEL SHEET PREVIEW & DASH_FC MODAL ====================
  async function loadRunArtifacts() {
    const runId = $("#ctx-run").value;
    if (!runId) return;
    const host = $("#artifacts-list-box");
    const dashBtn = $("#btn-open-dash");
    host.innerHTML = `<div class="ll-muted">Đang quét file output của ${escHtml(runId)}...</div>`;
    try {
      const res = await fetch(`/api/runs/${encodeURIComponent(runId)}/artifacts`);
      const data = await res.json();
      const files = data.files || [];
      const hasDash = files.some(f => f.name.startsWith("Dash_FC_") && f.ext === ".html");
      dashBtn.classList.toggle("hidden", !hasDash);

      if (!files.length) {
        host.innerHTML = `<div class="ll-muted">Chưa có file output trong thư mục run này.</div>`;
        return;
      }
      host.innerHTML = files.map(f => {
        const canPrev = f.ext === ".xlsx" || f.ext === ".md";
        return `
          <div class="p-2 rounded-lg border ll-alt flex flex-wrap items-center justify-between gap-2">
            <div class="min-w-0 flex-1">
              <div class="font-bold ll-ink truncate" title="${escHtml(f.rel_path)}">${escHtml(f.name)}</div>
              <div class="ll-muted">${escHtml(f.rel_path)} · ${f.size_kb} KB · ${escHtml(f.mtime)}</div>
            </div>
            <div class="flex gap-1-5 shrink-0">
              ${canPrev ? `<button class="tag-btn art-prev" data-rel="${escHtml(f.rel_path)}" data-ext="${escHtml(f.ext)}" style="padding:3px 8px 3px 14px">Xem nhanh</button>` : ""}
              <a class="tag-btn pine" href="/api/runs/${encodeURIComponent(runId)}/download?file=${encodeURIComponent(f.rel_path)}" style="padding:3px 8px 3px 14px;text-decoration:none">Tải</a>
            </div>
          </div>`;
      }).join("");

      $$(".art-prev").forEach(btn => btn.addEventListener("click", () => {
        openArtifactModal(runId, btn.dataset.rel, btn.dataset.ext);
      }));
    } catch (e) {
      host.innerHTML = `<div class="ll-muted">Lỗi đọc danh sách file: ${escHtml(e.message)}</div>`;
    }
  }

  async function openArtifactModal(runId, relPath, ext, sheetName = "") {
    $("#preview-modal").classList.remove("hidden");
    $("#modal-title").textContent = `${runId} / ${relPath}`;
    $("#modal-sheet-sel").classList.add("hidden");
    $("#modal-download-link").classList.remove("hidden");
    $("#modal-download-link").href = `/api/runs/${encodeURIComponent(runId)}/download?file=${encodeURIComponent(relPath)}`;
    $("#modal-body").innerHTML = `<div class="ll-muted p-4">Đang tải nội dung...</div>`;

    if (ext === ".xlsx") {
      const qs = new URLSearchParams({ file: relPath });
      if (sheetName) qs.set("sheet", sheetName);
      const res = await fetch(`/api/runs/${encodeURIComponent(runId)}/excel_preview?${qs.toString()}`);
      const d = await res.json();
      if (d.error) {
        $("#modal-body").innerHTML = `<div class="p-4" style="color:var(--ll-cinnabar)">${escHtml(d.error)}</div>`;
        return;
      }
      const sel = $("#modal-sheet-sel");
      sel.innerHTML = (d.sheets || []).map(s => `<option value="${escHtml(s)}" ${s === d.sheet ? "selected" : ""}>Sheet: ${escHtml(s)}</option>`).join("");
      sel.classList.remove("hidden");
      sel.onchange = () => openArtifactModal(runId, relPath, ".xlsx", sel.value);

      const ths = (d.columns || []).map(c => `<th class="l">${escHtml(c)}</th>`).join("");
      const trs = (d.rows || []).map(r => `<tr>${r.map(v => `<td class="l num">${escHtml(v == null ? "" : v)}</td>`).join("")}</tr>`).join("");
      $("#modal-body").innerHTML = `
        <div class="text-xs ll-muted mb-2">Hiển thị ${(d.rows || []).length} / ${d.total_rows} dòng${d.truncated ? " (đã rút gọn 200 dòng đầu)" : ""}.</div>
        <div class="overflow-x-auto rounded-lg border"><table class="ll-tbl"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
    } else if (ext === ".md") {
      const res = await fetch(`/api/runs/${encodeURIComponent(runId)}/markdown?file=${encodeURIComponent(relPath)}`);
      const d = await res.json();
      $("#modal-body").innerHTML = `<pre class="log-terminal" style="max-height:70vh">${escHtml(d.content || d.error || "")}</pre>`;
    }
  }

  function openDashModal() {
    const runId = $("#ctx-run").value;
    if (!runId) return;
    $("#preview-modal").classList.remove("hidden");
    $("#modal-title").textContent = `Dash FC HTML · ${runId}`;
    $("#modal-sheet-sel").classList.add("hidden");
    $("#modal-download-link").classList.add("hidden");
    $("#modal-body").innerHTML = `<iframe src="/api/runs/${encodeURIComponent(runId)}/dash" style="width:100%;height:75vh;border:1.5px solid var(--ll-line);border-radius:8px;background:#fff"></iframe>`;
  }

  // ==================== 8. STREAMING CLAUDE.EXE AI CO-PILOT ====================
  function renderAiMarkdown(text) {
    let safe = escHtml(text || "");
    safe = safe.replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => `<pre><code>${code}</code></pre>`);
    safe = safe.replace(/`([^`]+)`/g, `<code style="background:var(--ll-soft);padding:1px 4px;border-radius:4px">$1</code>`);
    safe = safe.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
    safe = safe.replace(/\n/g, "<br>");
    return safe;
  }

  function extractFcAction(text) {
    const m = /```fc-action\s*\n([\s\S]*?)```/.exec(text || "");
    if (!m) return null;
    try {
      return JSON.parse(m[1].trim());
    } catch (e) {
      return null;
    }
  }

  function applyFcActionToStep1(act) {
    if (!act || typeof act !== "object") return;
    if (act.mode && ["roll", "phasing", "replay", "stress", "audit"].includes(act.mode)) {
      selectPurposeMode(act.mode);
    }
    if (act.run_id && $$("#ctx-run option").some(o => o.value === act.run_id)) {
      $("#ctx-run").value = act.run_id;
    }
    if (act.config_file && $$("#ctx-config option").some(o => o.value === act.config_file)) {
      $("#ctx-config").value = act.config_file;
      loadConfigPreview();
    }
    if (act.plan_sheet && $$("#ctx-plan option").some(o => o.value === act.plan_sheet)) {
      $("#ctx-plan").value = act.plan_sheet;
    }
    if (act.netwo_target != null) $("#ph-netwo").value = act.netwo_target;
    if (act.rfw_rel != null) { $("#lv-rfw").value = act.rfw_rel; updateLeverLabels(); }
    if (act.r34_rel != null) { $("#lv-r34").value = act.r34_rel; updateLeverLabels(); }
    if (act.close_rel != null) { $("#lv-close").value = act.close_rel; updateLeverLabels(); }
    if (act.gn_rel != null) { $("#lv-gn").value = act.gn_rel; updateLeverLabels(); }
    goStep("1");
    refreshStagePlan();
    showToast("Đã điền cấu hình gợi ý của Trợ lý AI vào Bước 1!");
  }

  function appendChatBubble(role, text, tools = []) {
    const feed = $("#ai-feed");
    const div = document.createElement("div");
    div.className = `ai-msg ${role}`;
    const toolsHtml = (tools || []).map(t => `<span class="ai-tool-pill">${escHtml(t.name)}${t.summary ? ": " + escHtml(t.summary.slice(0, 36)) : ""}</span>`).join("");
    div.innerHTML = `<div class="ai-tools-slot">${toolsHtml}</div><div class="ai-body-slot">${renderAiMarkdown(text)}</div><div class="ai-act-slot"></div>`;
    const act = role === "assistant" ? extractFcAction(text) : null;
    if (act) {
      const btn = document.createElement("button");
      btn.className = "btn-primary pine mt-2";
      btn.style.padding = "5px 10px";
      btn.innerHTML = `${ic("ic-target")} Điền cấu hình vào Bước 1`;
      btn.addEventListener("click", () => applyFcActionToStep1(act));
      div.querySelector(".ai-act-slot").appendChild(btn);
    }
    feed.appendChild(div);
    feed.scrollTop = feed.scrollHeight;
    return div;
  }

  async function loadChatSessions() {
    try {
      const res = await fetch("/api/chat/sessions");
      const data = await res.json();
      const list = data.sessions || [];
      $("#ai-session-sel").innerHTML = `<option value="">Phiên mới</option>` + list.map(s =>
        `<option value="${escHtml(s.ui_session_id)}">${escHtml(s.title)} (${s.msg_count})</option>`
      ).join("");
      if (state.chatSessionId) $("#ai-session-sel").value = state.chatSessionId;
    } catch (e) { /* ignore */ }
  }

  async function openChatSession(sid) {
    state.chatSessionId = sid || null;
    const feed = $("#ai-feed");
    if (!sid) {
      feed.innerHTML = "";
      revealAiFeed(false);
      return;
    }
    try {
      const res = await fetch(`/api/chat/sessions/${encodeURIComponent(sid)}`);
      const s = await res.json();
      if (s.error) return;
      setAiExpanded(true);
      revealAiFeed(true);
      feed.innerHTML = "";
      (s.messages || []).forEach(m => appendChatBubble(m.role, m.text, m.tools || []));
    } catch (e) { /* ignore */ }
  }

  async function sendChatPrompt(promptText) {
    const text = (promptText || $("#ai-input").value || "").trim();
    if (!text) return;
    $("#ai-input").value = "";
    setAiExpanded(true);
    revealAiFeed(true);
    appendChatBubble("user", text);

    const ctx = {
      attach: true,
      step: state.step,
      purpose_mode: state.purposeMode,
      topic: $("#ctx-topic").value,
      year: $("#ctx-year").value,
      snapshot: $("#ctx-snapshot").value,
      scope: $("#ctx-scope").value,
      run_id: $("#ctx-run").value,
      compare_run_id: $("#ctx-compare").value,
      config_file: $("#ctx-config").value,
      plan_sheet: $("#ctx-plan").value,
      layer_filter: `${$("#flt-asset").value}/${$("#flt-cus").value}/${$("#flt-ctr").value}`,
    };

    const replyDiv = appendChatBubble("assistant", "Đang suy luận và đọc ngữ cảnh repo...");
    const bodySlot = replyDiv.querySelector(".ai-body-slot");
    const toolsSlot = replyDiv.querySelector(".ai-tools-slot");
    const actSlot = replyDiv.querySelector(".ai-act-slot");
    if ($("#ai-gourd-badge")) $("#ai-gourd-badge").classList.add("gourd-glow");
    if ($("#ai-gourd-sm")) $("#ai-gourd-sm").classList.add("gourd-glow");
    if ($("#fc-ai-live-pill")) $("#fc-ai-live-pill").classList.remove("hidden");
    $("#btn-ai-send").classList.add("hidden");
    $("#btn-ai-stop").classList.remove("hidden");

    // Auto-open live AI stage & animate across ai_think -> ai_craft -> ai_exec -> ai_verify
    state.aiStageActive = true;
    state.bgWatchActive = false;
    state.stageForcedOpen = true;
    state.stageManualClosed = false;
    state.aiLastScene = "ai_think";
    state.aiLastTarget = "Đọc ngữ cảnh FC";
    state.aiTodos = [];
    syncStageVisibility();
    startAiTimer();
    setScene("ai_think", "running", `Trợ lý AI đang phân tích yêu cầu: "${text.slice(0, 70)}"`, "Phân tích yêu cầu");
    updateAiHud({
      stepBadge: "Bước 1",
      stepText: "Tiếp nhận yêu cầu & Khảo sát ngữ cảnh",
      doingText: `Đang khởi tạo claude.exe đọc ngữ cảnh (${$("#ctx-run").value || "repo FC"})...`,
      nextText: "Lập lộ trình các bước thực hiện, dò đúng tệp nguồn/config và triển khai xử lý.",
      todos: [
        { content: "Tiếp nhận & đọc dữ liệu", status: "in_progress" },
        { content: "Xử lý / Chạy lệnh", status: "pending" },
        { content: "Trả kết quả", status: "pending" },
      ],
    });
    $("#mini-job-pill").classList.remove("hidden");
    $("#mini-job-pill").textContent = "AI đang ra phép...";

    const pillById = new Map();
    let stepMentioned = "";

    try {
      const res = await fetch("/api/chat/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: text,
          ui_session_id: state.chatSessionId,
          mode: state.chatMode,
          context: ctx,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        bodySlot.innerHTML = `<span style="color:var(--ll-cinnabar)">${escHtml(data.error || "Lỗi gọi chat")}</span>`;
        setScene("ai_think", "failed", data.error || "Lỗi gọi Trợ lý AI");
        finishChatUi();
        return;
      }
      state.chatReqId = data.req_id;
      state.chatSessionId = data.ui_session_id;

      let accText = "";
      const es = new EventSource(`/api/chat/stream/${encodeURIComponent(data.req_id)}`);
      state.chatES = es;
      es.onmessage = ev => {
        try {
          const msg = JSON.parse(ev.data);
          if (msg.type === "ai_phase") {
            state.aiLastScene = msg.scene || "ai_think";
            setScene(state.aiLastScene, "running", msg.doing_vi, "Soi dữ liệu");
            updateAiHud({
              stepText: msg.wb_step || "Bước 1 · Tiếp nhận & Phân tích",
              doingText: msg.doing_vi,
              nextText: msg.expected_vi,
            });
          } else if (msg.type === "thinking") {
            if (state.aiLastScene !== "ai_think") {
              state.aiLastScene = "ai_think";
              setScene("ai_think", "running", "Hồ Lô & 4 sợi lông kim quang đang suy luận phương án tối ưu...", "AI Suy luận");
            }
            updateAiHud({ doingText: "Đang suy luận phân tích logic & đối chiếu số liệu..." });
          } else if (msg.type === "todo" && Array.isArray(msg.todos) && msg.todos.length) {
            const doneCnt = msg.todos.filter(t => t.status === "completed").length;
            const curT = msg.todos.find(t => t.status === "in_progress");
            const nxtT = msg.todos.find(t => t.status === "pending");
            const badge = `Bước ${Math.min(doneCnt + 1, msg.todos.length)}/${msg.todos.length}`;
            updateAiHud({
              stepBadge: badge,
              stepText: curT ? (curT.activeForm || curT.content) : `Hoàn thành ${doneCnt}/${msg.todos.length} bước`,
              nextText: nxtT ? `Bước kế tiếp: ${nxtT.content}` : "Hoàn tất các bước & tổng hợp kết quả cuối cùng vào khung chat",
              todos: msg.todos,
            });
          } else if (msg.type === "tool_start") {
            const tid = msg.id || `tmp_${pillById.size}`;
            const pill = document.createElement("span");
            pill.className = "ai-tool-pill pending";
            pill.textContent = `${msg.name}...`;
            toolsSlot.appendChild(pill);
            pillById.set(tid, pill);
            // Instant magic scene transition on tool start
            const preScene = (msg.name === "Edit" || msg.name === "Write" || msg.name === "MultiEdit")
              ? "ai_craft"
              : (msg.name === "Bash" ? "ai_exec" : "ai_think");
            state.aiLastScene = preScene;
            setScene(preScene, "running", `Trợ lý AI đang chuẩn bị gọi công cụ ${msg.name}...`, msg.name);
            updateAiHud({ doingText: `Đang gọi công cụ ${msg.name}...` });
          } else if (msg.type === "tool") {
            const tid = msg.id || "";
            const label = msg.name + (msg.summary ? ": " + msg.summary.slice(0, 52) : "");
            let pill = tid ? pillById.get(tid) : null;
            if (!pill) {
              pill = document.createElement("span");
              toolsSlot.appendChild(pill);
              if (tid) pillById.set(tid, pill);
            }
            pill.className = "ai-tool-pill";
            pill.title = msg.summary || msg.name;
            pill.textContent = label;

            if (msg.name !== "TodoWrite") {
              const nextScene = msg.scene || "ai_think";
              const targetLbl = msg.target || msg.name;
              state.aiLastScene = nextScene;
              state.aiLastTarget = targetLbl;
              setScene(nextScene, "running", msg.doing_vi || label, targetLbl);
              const patch = {
                doingText: msg.doing_vi || label,
                nextText: msg.expected_vi || undefined,
              };
              if (!state.aiTodos.length || state.aiTodos.every(t => t.content === "Tiếp nhận & đọc dữ liệu" || t.content === "Xử lý / Chạy lệnh" || t.content === "Trả kết quả")) {
                patch.stepText = stepMentioned ? `${stepMentioned} · ${msg.wb_step || ""}` : (msg.wb_step || "Đang thực hiện");
                patch.stepBadge = nextScene === "ai_think" ? "Bước 1" : (nextScene === "ai_verify" ? "Bước 3" : "Bước 2");
                patch.todos = [
                  { content: "Khảo sát & đọc dữ liệu", status: nextScene === "ai_think" ? "in_progress" : "completed" },
                  { content: "Chế tác / Chạy lệnh", status: (nextScene === "ai_craft" || nextScene === "ai_exec") ? "in_progress" : (nextScene === "ai_verify" ? "completed" : "pending") },
                  { content: "Kiểm chuẩn & Trả kết quả", status: nextScene === "ai_verify" ? "in_progress" : "pending" },
                ];
              }
              updateAiHud(patch);
            }
          } else if (msg.type === "bg_task") {
            state.bgCountdownSec = state.bgIntervalSec;
            showToast("Phát hiện tác vụ chạy nền mới — đã bật Canh Lửa Nền!");
            enterBgWatchMode(true);
            setTimeout(() => pollBgTasks(true, "AI vừa chạy nền"), 700);
          } else if (msg.type === "delta") {
            accText += msg.text;
            bodySlot.innerHTML = renderAiMarkdown(accText);
            $("#ai-feed").scrollTop = $("#ai-feed").scrollHeight;
            // Detect explicit "Bước X" announcements in Claude's Vietnamese text
            const mStep = accText.match(/Bước\s+(\d+)\s*[:\-–.]?\s*([^\n.]{0,42})/gi);
            if (mStep && mStep.length) {
              stepMentioned = mStep[mStep.length - 1].trim().slice(0, 46);
              const numM = /Bước\s+(\d+)/i.exec(stepMentioned);
              updateAiHud({
                stepBadge: numM ? `Bước ${numM[1]}` : $("#ai-hud-step-badge").textContent,
                stepText: stepMentioned,
              });
            }
          } else if (msg.type === "done") {
            es.close();
            state.chatES = null;
            // Clear any remaining pending pulse on pills
            pillById.forEach(p => p.classList.remove("pending"));
            const act = extractFcAction(accText);
            if (act) {
              const btn = document.createElement("button");
              btn.className = "btn-primary pine mt-2";
              btn.style.padding = "5px 10px";
              btn.innerHTML = `${ic("ic-target")} Điền cấu hình vào Bước 1`;
              btn.addEventListener("click", () => applyFcActionToStep1(act));
              actSlot.appendChild(btn);
            }
            const touched = msg.touched_files || [];
            const sec = Math.max(1, Math.floor((Date.now() - state.aiStartedAt) / 1000));
            const finalScene = msg.is_error ? "ai_think" : "ai_verify";
            setScene(
              finalScene,
              msg.is_error ? "failed" : "done",
              msg.is_error ? "Lượt xử lý AI gặp lỗi — xem chi tiết trong khung chat." : `Bàn Họp AI đã hoàn tất trong ${sec}s (${msg.tools_count || 0} thao tác công cụ).`,
              msg.is_error ? "LỖI" : "XONG"
            );
            updateAiHud({
              stepBadge: msg.is_error ? "Lỗi" : "Hoàn tất",
              stepText: msg.is_error ? "Tiến trình AI dừng do lỗi" : "Đã hoàn tất toàn bộ các bước yêu cầu",
              doingText: msg.is_error ? "Kiểm tra thông báo lỗi trong khung chat bên phải." : `Hoàn tất sau ${sec} giây · ${msg.tools_count || 0} công cụ đã gọi.`,
              nextText: touched.length
                ? `Tệp vừa cập nhật: ${touched.slice(0, 3).join(", ")}${touched.length > 3 ? ` (+${touched.length - 3})` : ""} · Xem báo cáo đầy đủ bên khung chat.`
                : "Kết quả phân tích đã hiển thị đầy đủ trong khung chat bên phải.",
              todos: (state.aiTodos || []).map(t => ({ ...t, status: msg.is_error ? t.status : "completed" })),
            });
            finishChatUi();
            loadChatSessions();
            setTimeout(() => pollBgTasks(false, ""), 1200);
          } else if (msg.type === "error") {
            bodySlot.innerHTML = `<span style="color:var(--ll-cinnabar)">${escHtml(msg.message)}</span>`;
            setScene("ai_think", "failed", msg.message);
            es.close();
            finishChatUi();
          }
        } catch (err) { /* ignore */ }
      };
      es.onerror = () => {
        es.close();
        state.chatES = null;
        finishChatUi();
      };
    } catch (e) {
      bodySlot.innerHTML = `<span style="color:var(--ll-cinnabar)">Lỗi kết nối chat: ${escHtml(e.message)}</span>`;
      setScene("ai_think", "failed", e.message);
      finishChatUi();
    }
  }

  function finishChatUi() {
    state.chatReqId = null;
    stopAiTimer();
    if ($("#ai-gourd-badge")) $("#ai-gourd-badge").classList.remove("gourd-glow");
    if ($("#ai-gourd-sm")) $("#ai-gourd-sm").classList.remove("gourd-glow");
    if ($("#fc-ai-live-pill")) $("#fc-ai-live-pill").classList.add("hidden");
    $("#btn-ai-send").classList.remove("hidden");
    $("#btn-ai-stop").classList.add("hidden");
    $("#mini-job-pill").classList.add("hidden");
    $("#stage-panel").classList.remove("ai-magic-active");
  }

  // ==================== 9. UI EVENT WIRING ====================
  const MODE_META = {
    roll: { mod: "run_headless.py · mob_behavior.py · fc_variance.py", scene: "engine" },
    phasing: { mod: "theta_target.py · tune_feasible.py · fc_tuning.py · plan_solver.py", scene: "solver" },
    replay: { mod: "quick_fc.py · replay_report.py", scene: "quickwin" },
    stress: { mod: "fc_sensitivity.py · sensitivity_*.xlsx", scene: "stress" },
    audit: { mod: "fc_standards.py · fc_check.py · wo_cohort_explain.py · rfw_explain.py", scene: "gate" },
  };

  function selectPurposeMode(m) {
    state.purposeMode = m;
    $$(".mode-card").forEach(c => c.classList.toggle("active", c.dataset.mode === m));
    $$(".mode-pane").forEach(p => p.classList.toggle("hidden", p.id !== "mp-" + m));
    const meta = MODE_META[m] || MODE_META.replay;
    $("#mode-module-badge").textContent = "Module: " + meta.mod;
    state.bgWatchActive = false;
    setScene(meta.scene, state.activeJobES ? "running" : "idle");
    refreshStagePlan();
    if (m === "stress") loadSensitivity();
  }

  function updateLeverLabels() {
    const f = id => {
      const v = parseFloat($(id).value) || 0;
      return `${v > 0 ? "+" : ""}${v}%`;
    };
    $("#lv-rfw-val").textContent = f("#lv-rfw");
    $("#lv-r34-val").textContent = f("#lv-r34");
    $("#lv-close-val").textContent = f("#lv-close");
    $("#lv-gn-val").textContent = f("#lv-gn");
  }

  // Navigation & Theme
  $$(".flow-step").forEach(b => b.addEventListener("click", () => goStep(b.dataset.step)));
  $$(".mode-card").forEach(c => c.addEventListener("click", () => selectPurposeMode(c.dataset.mode)));
  $("#btn-pop-stage").addEventListener("click", () => {
    const isVisible = !$("#stage-panel").classList.contains("hidden");
    if (isVisible) {
      state.stageForcedOpen = false;
      state.stageManualClosed = true;
      state.aiStageActive = false;
      state.bgWatchActive = false;
    } else {
      state.stageForcedOpen = true;
      state.stageManualClosed = false;
    }
    syncStageVisibility();
  });
  $("#btn-hide-stage").addEventListener("click", () => {
    state.stageForcedOpen = false;
    state.stageManualClosed = true;
    state.aiStageActive = false;
    state.bgWatchActive = false;
    syncStageVisibility();
  });
  // Unified Scene Popover Controls (Chapter Switcher + Time-of-Day + Holiday + Random + Dialogue Cycle)
  const fcSceneMenu = $("#fc-scene-menu");
  const btnFcSceneMenu = $("#btn-fc-scene-menu");
  if (btnFcSceneMenu && fcSceneMenu) {
    btnFcSceneMenu.addEventListener("click", e => {
      e.stopPropagation();
      fcSceneMenu.classList.toggle("hidden");
    });
    fcSceneMenu.addEventListener("click", e => e.stopPropagation());
    document.addEventListener("click", () => fcSceneMenu.classList.add("hidden"));
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") fcSceneMenu.classList.add("hidden");
    });
  }
  if ($("#btn-fc-prev-scene")) $("#btn-fc-prev-scene").addEventListener("click", () => stepFcChapter(-1));
  if ($("#btn-fc-next-scene")) $("#btn-fc-next-scene").addEventListener("click", () => stepFcChapter(1));
  if ($("#btn-fc-random-scene")) {
    $("#btn-fc-random-scene").addEventListener("click", () => {
      state.sceneRandomMode = !state.sceneRandomMode;
      syncFcRandomTimer();
      showToast(state.sceneRandomMode ? "Đã bật đổi hồi ngẫu nhiên mỗi 15 giây." : "Đã tắt chế độ đổi hồi ngẫu nhiên.");
    });
  }
  if ($("#sel-fc-scene")) {
    $("#sel-fc-scene").addEventListener("change", e => {
      const val = e.target.value;
      state.dialogueBeatIdx = 0;
      state.dialogueActiveIdx = 0;
      if (val === "ai_think") {
        enterAiStageMode();
      } else if (val === "bg_watch") {
        enterBgWatchMode(true);
      } else {
        state.aiStageActive = false;
        state.bgWatchActive = false;
        setScene(val, state.activeJobES ? "running" : "idle");
      }
    });
  }
  if ($("#sel-fc-time")) {
    $("#sel-fc-time").addEventListener("change", e => {
      state.sceneTimeOverride = e.target.value || "auto";
      setScene(state.currentSceneKey, state.currentSceneStatus, state.currentSceneCaption, state.currentSceneTarget, state.currentSceneExtra);
    });
  }
  if ($("#sel-fc-holiday")) {
    $("#sel-fc-holiday").addEventListener("change", e => {
      state.sceneHolidayOverride = e.target.value || "auto";
      setScene(state.currentSceneKey, state.currentSceneStatus, state.currentSceneCaption, state.currentSceneTarget, state.currentSceneExtra);
    });
  }
  if ($("#btn-fc-cycle-dialogue")) {
    $("#btn-fc-cycle-dialogue").addEventListener("click", () => {
      const beats = buildFcDialogues(state.currentSceneKey, state.currentSceneExtra);
      state.dialogueBeatIdx = (state.dialogueBeatIdx + 1) % Math.max(1, beats.length);
      state.dialogueActiveIdx = 0;
      renderFcBubbles();
    });
  }
  if ($("#stage-svg-host")) {
    $("#stage-svg-host").addEventListener("pointerenter", () => { state.dialogueHoverPause = true; });
    $("#stage-svg-host").addEventListener("pointerleave", () => { state.dialogueHoverPause = false; });
  }
  $("#btn-mini-bg-pill").addEventListener("click", () => enterBgWatchMode(true));
  $("#bg-interval-sel").addEventListener("change", e => {
    const val = parseInt(e.target.value || "300", 10);
    state.bgIntervalSec = isNaN(val) ? 300 : val;
    state.bgCountdownSec = state.bgIntervalSec;
    renderBgWatch(false, "");
    showToast(`Đã đổi chu kỳ tự động cập nhật: mỗi ${fmtMmSs(state.bgIntervalSec)}.`);
  });
  $("#btn-bg-ping-now").addEventListener("click", () => {
    state.bgCountdownSec = state.bgIntervalSec;
    pollBgTasks(true, "Soi tức thì");
  });
  $("#btn-bg-view-log").addEventListener("click", openBgLogModal);
  $("#btn-bg-open-run").addEventListener("click", async () => {
    const sel = getSelectedBgTask();
    if (!sel || !sel.run_id) return;
    await loadCatalog(true);
    if ($$("#ctx-run option").some(o => o.value === sel.run_id)) {
      $("#ctx-run").value = sel.run_id;
    }
    goStep("3");
  });

  $("#btn-theme").addEventListener("click", () => {
    const app = $("#langlang-app");
    const isNight = app.getAttribute("data-ll-theme") === "night";
    app.setAttribute("data-ll-theme", isNight ? "xuan" : "night");
    $("#btn-theme").innerHTML = isNight ? ic("ic-moon") : ic("ic-sun-hill");
  });
  $("#btn-toggle-ai").addEventListener("click", () => {
    setAiExpanded(!state.aiExpanded);
    if (state.aiExpanded) $("#ai-input").focus();
  });
  if ($("#btn-fc-ai-expand")) {
    $("#btn-fc-ai-expand").addEventListener("click", () => {
      setAiExpanded(true);
      $("#ai-input").focus();
    });
  }
  if ($("#btn-fc-ai-collapse")) {
    $("#btn-fc-ai-collapse").addEventListener("click", () => setAiExpanded(false));
  }
  if ($("#btn-fc-ai-clear")) {
    $("#btn-fc-ai-clear").addEventListener("click", () => revealAiFeed(false));
  }
  if ($("#btn-toggle-more-scope")) {
    $("#btn-toggle-more-scope").addEventListener("click", () => {
      const hidden = $("#more-scope-row").classList.toggle("hidden");
      $("#btn-toggle-more-scope").innerHTML = hidden
        ? `<span>Tham số nâng cao</span>${ic("ic-chev")}`
        : `<span>Thu gọn tham số ▲</span>`;
    });
  }
  $("#btn-refresh-all").addEventListener("click", () => loadCatalog(true));

  // Scope bar changes
  $("#ctx-topic").addEventListener("change", () => loadCatalog(true));
  $("#ctx-year").addEventListener("change", () => {
    $("#stress-year").value = $("#ctx-year").value;
    loadCatalog(true);
  });
  $("#ctx-config").addEventListener("change", async () => {
    await loadConfigPreview();
    await refreshStagePlan();
    updateAiContextLine();
  });
  $("#ctx-run").addEventListener("change", () => {
    refreshStagePlan();
    updateAiContextLine();
    if (state.purposeMode === "stress") loadSensitivity();
    if (state.step === "3") {
      loadReportData(false);
      loadRunArtifacts();
    }
  });
  $("#ctx-compare").addEventListener("change", () => {
    updateAiContextLine();
    if (state.step === "3") loadReportData(true);
  });
  ["#ctx-snapshot", "#ctx-scope", "#roll-mob-sel", "#ms-ob", "#ms-nd", "#ms-seas", "#ms-rr", "#ms-cc"].forEach(id => {
    $(id).addEventListener("change", () => {
      refreshStagePlan();
      updateAiContextLine();
    });
  });

  // Step 1 Mode 1 Actions (Roll / Headless / Precheck / Variance)
  $("#btn-run-mob-precheck").addEventListener("click", () => {
    startJob("mob_precheck", { snapshot: parseInt($("#ctx-snapshot").value || "202611", 10) });
  });
  $("#btn-run-variance").addEventListener("click", () => {
    startJob("fc_variance", {
      run_id: $("#ctx-run").value,
      to: parseInt($("#ctx-snapshot").value || "202611", 10),
      months: 6,
      compare: $("#ctx-compare").value || "",
    });
  });
  $("#btn-run-headless").addEventListener("click", async () => {
    const plan = state.stagePlan || {};
    const isFresh = plan.tier === "fresh_full";
    const stages = isFresh
      ? ["historical", "statistics", "seasonal", "baseline", "forecast_inputs", "forecast", "report"]
      : (plan.tier === "baseline_resume" ? ["baseline", "forecast", "report"] : ["forecast", "report"]);
    startJob("run_headless", {
      topic: $("#ctx-topic").value,
      config_file: $("#ctx-config").value,
      run_id: ($("#roll-run-id").value || "ui_roll").trim(),
      resume_from: isFresh ? "" : (plan.base_run || $("#ctx-run").value),
      overwrite_resume: false,
      stages,
      snapshot: parseInt($("#ctx-snapshot").value || "202611", 10),
      plan_sheet: $("#ctx-plan").value,
      macro_scenario: $("#roll-macro").value,
    });
  });

  // Step 1 Mode 2 Actions (Phasing)
  $("#btn-run-plan-solver").addEventListener("click", () => {
    startJob("plan_solver", {
      run_id: $("#ctx-run").value,
      plan_sheet: $("#ctx-plan").value,
      end: parseInt($("#ph-end").value || "202712", 10),
      rfw_ref: $("#ph-rfw-mode").value === "plan" ? "plan" : "phasing",
    });
  });
  $("#btn-run-fc-tuning").addEventListener("click", () => {
    startJob("fc_tuning", {
      topic: $("#ctx-topic").value,
      run_id: $("#ctx-run").value,
      plan_sheet: $("#ctx-plan").value,
      end: parseInt($("#ph-end").value || "202712", 10),
      rfw: $("#ph-rfw-mode").value,
      config_src: $("#ctx-config").value,
      config_dst: ($("#ph-dst-cfg").value || "").trim(),
    });
  });
  $("#btn-run-tune-feasible").addEventListener("click", () => {
    startJob("tune_feasible", {
      topic: $("#ctx-topic").value,
      run_id: $("#ctx-run").value,
      config_src: $("#ctx-config").value,
      config_dst: ($("#ph-dst-cfg").value || "").trim(),
      plan_sheet: $("#ctx-plan").value,
      end: parseInt($("#ph-end").value || "202712", 10),
      nw_target: $("#ph-nw").value || "",
      b3b4_target: $("#ph-r34").value ? (parseFloat($("#ph-r34").value) / 100.0) : "",
    });
  });
  $("#btn-run-theta-target").addEventListener("click", () => {
    startJob("theta_target", {
      topic: $("#ctx-topic").value,
      run_id: $("#ctx-run").value,
      config_src: $("#ctx-config").value,
      config_dst: ($("#ph-dst-cfg").value || "").trim(),
      snapshot: parseInt($("#ctx-snapshot").value || "202611", 10),
      year: parseInt($("#ctx-year").value || "2027", 10),
      netwo: parseFloat($("#ph-netwo").value || "11.6"),
      r34: $("#ph-r34").value || "",
      keep: $("#ph-keep").value || "",
    });
  });

  // Step 1 Mode 3 Actions (Replay Quick-win + Levers)
  ["#lv-rfw", "#lv-r34", "#lv-close", "#lv-gn"].forEach(id => $(id).addEventListener("input", updateLeverLabels));
  $("#btn-reset-levers").addEventListener("click", () => {
    ["#lv-rfw", "#lv-r34", "#lv-close", "#lv-gn"].forEach(id => { $(id).value = 0; });
    updateLeverLabels();
  });
  $("#btn-save-derived-cfg").addEventListener("click", () => saveDerivedConfig());
  $("#btn-run-quickfc").addEventListener("click", () => {
    const plan = state.stagePlan || {};
    startJob("quick_fc", {
      topic: $("#ctx-topic").value,
      base_run: plan.base_run || $("#ctx-run").value,
      config_file: $("#ctx-config").value,
      run_id: ($("#qw-run-id").value || "ui_qw").trim(),
      plan_sheet: $("#ctx-plan").value,
    });
  });

  // Step 1 Mode 4 Actions (Stress & Sensitivity)
  $("#btn-run-sensitivity").addEventListener("click", () => {
    startJob("fc_sensitivity", {
      run_id: $("#ctx-run").value,
      year: parseInt($("#stress-year").value || "2027", 10),
      shock: parseFloat($("#stress-shock").value || "-0.05"),
    });
  });
  $("#btn-reload-sensitivity").addEventListener("click", loadSensitivity);

  // Step 1 Mode 5 Actions (Audit & Explain)
  $$(".aud-btn").forEach(btn => btn.addEventListener("click", () => {
    const act = btn.dataset.action;
    const runId = $("#ctx-run").value;
    const snap = parseInt($("#ctx-snapshot").value || "202611", 10);
    const nxtM = (Math.floor(snap / 100) + (snap % 100 === 12 ? 1 : 0)) * 100 + (snap % 100 === 12 ? 1 : (snap % 100) + 1);
    const params = {
      run_id: runId,
      gate: $("#aud-gate").value,
      year: parseInt($("#ctx-year").value || "2027", 10),
      end: parseInt($("#ctx-year").value || "2027", 10) * 100 + 12,
      month: nxtM,
      ref: "yoy",
      by: "mob",
      node: ($("#aud-kg-node").value || "FCS-02").trim(),
      depth: 2,
    };
    startJob(act, params);
  }));

  // Step 1 <-> Step 2 <-> Step 3 Buttons
  $("#btn-s1-to-s2").addEventListener("click", () => goStep("2"));
  $("#btn-s1-to-s3").addEventListener("click", () => goStep("3"));
  $("#btn-s2-back").addEventListener("click", () => goStep("1"));
  $("#btn-s2-to-s3").addEventListener("click", () => goStep("3"));
  $("#btn-s2-exec-planned").addEventListener("click", () => {
    const plan = state.stagePlan || {};
    if (plan.tier === "quick_replay") {
      $("#btn-run-quickfc").click();
    } else {
      $("#btn-run-headless").click();
    }
  });
  $("#btn-job-kill").addEventListener("click", async () => {
    if (!state.activeJobId) return;
    await fetch(`/api/jobs/${encodeURIComponent(state.activeJobId)}/kill`, { method: "POST" });
    showToast("Đã gửi lệnh dừng tiến trình.");
  });
  $("#btn-job-open-run").addEventListener("click", async () => {
    await loadCatalog(true);
    if (state.lastCreatedRunId && $$("#ctx-run option").some(o => o.value === state.lastCreatedRunId)) {
      $("#ctx-run").value = state.lastCreatedRunId;
    }
    goStep("3");
  });
  $("#job-history-select").addEventListener("change", e => inspectHistoricalJob(e.target.value));

  // Step 3 Report Tabs, Benchmarks & Layer Filters
  $$(".rpt-tab").forEach(btn => btn.addEventListener("click", () => {
    state.reportTab = btn.dataset.rt;
    $$(".rpt-tab").forEach(x => x.classList.toggle("active", x === btn));
    $$(".rpt-pane").forEach(p => p.classList.toggle("hidden", p.id !== "rp-" + state.reportTab));
  }));
  ["#cmp-hist", "#cmp-plan", "#cmp-base"].forEach(id => $(id).addEventListener("change", renderAllReportTabs));
  ["#flt-asset", "#flt-cus", "#flt-ctr"].forEach(id => $(id).addEventListener("change", () => loadReportData(true)));
  $$(".coh-mode").forEach(b => b.addEventListener("click", () => {
    state.cohortMode = b.dataset.cmode;
    $$(".coh-mode").forEach(x => x.classList.toggle("active", x === b));
    if (state.reportData) renderCohortTab(state.reportData);
  }));
  $$(".coh-gran").forEach(b => b.addEventListener("click", () => {
    state.cohortGran = b.dataset.cgran;
    $$(".coh-gran").forEach(x => x.classList.toggle("active", x === b));
    if (state.reportData) renderCohortTab(state.reportData);
  }));
  $$(".tr-metric").forEach(b => b.addEventListener("click", () => {
    state.trendMetric = b.dataset.m;
    $$(".tr-metric").forEach(x => x.classList.toggle("active", x === b));
    if (state.reportData) renderTrendingTab(state.reportData);
  }));
  $("#btn-open-dash").addEventListener("click", openDashModal);

  // Modal Close
  $("#btn-modal-close").addEventListener("click", () => $("#preview-modal").classList.add("hidden"));
  $("#preview-modal").addEventListener("click", e => {
    if (e.target === $("#preview-modal")) $("#preview-modal").classList.add("hidden");
  });

  // AI Chat Controls
  $$(".ai-mode").forEach(b => b.addEventListener("click", () => {
    state.chatMode = b.dataset.amode;
    $$(".ai-mode").forEach(x => x.classList.toggle("active", x === b));
  }));
  $("#ai-session-sel").addEventListener("change", e => openChatSession(e.target.value));
  $("#btn-ai-new").addEventListener("click", () => {
    $("#ai-session-sel").value = "";
    openChatSession("");
  });
  $$(".ai-quick").forEach(b => b.addEventListener("click", () => sendChatPrompt(b.dataset.q)));
  $("#btn-ai-send").addEventListener("click", () => sendChatPrompt());
  $("#ai-input").addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendChatPrompt();
    }
  });
  $("#btn-ai-stop").addEventListener("click", async () => {
    if (!state.chatReqId) return;
    await fetch("/api/chat/stop", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ req_id: state.chatReqId }),
    });
  });

  // ==================== 10. INITIAL BOOT ====================
  if (IS_STATIC_DEMO) {
    ["#rig-hdr-boar", "#fc-home-brand", "#fc-back-os"].forEach(sel => {
      const a = $(sel);
      if (a) a.setAttribute("href", "./index.html");
    });
  }
  const urlQs = new URLSearchParams(window.location.search || "");
  const qsTod = urlQs.get("tod");
  const qsHol = urlQs.get("hol");
  if (qsTod && (qsTod === "auto" || TIME_OF_DAY_META[qsTod])) {
    state.sceneTimeOverride = qsTod;
    if ($("#sel-fc-time")) $("#sel-fc-time").value = qsTod;
  }
  if (qsHol && (qsHol === "auto" || HOLIDAY_META[qsHol])) {
    state.sceneHolidayOverride = qsHol;
    if ($("#sel-fc-holiday")) $("#sel-fc-holiday").value = qsHol;
  }

  updateLeverLabels();
  const qsMode = urlQs.get("mode");
  if (qsMode && MODE_META[qsMode]) {
    selectPurposeMode(qsMode);
  }
  const qsStep = urlQs.get("step");
  goStep(qsStep && ["1", "2", "3"].includes(qsStep) ? qsStep : "1");

  const qsRtab = urlQs.get("rtab");
  if (qsRtab) {
    const rBtn = $(`.rpt-tab[data-rt="${qsRtab}"]`);
    if (rBtn) rBtn.click();
  }
  const qsScene = urlQs.get("scene");
  if (qsScene && SCENES[qsScene]) {
    setScene(qsScene, "idle");
  }
  if (urlQs.get("sceneMenu") === "1" && $("#fc-scene-menu")) {
    $("#fc-scene-menu").classList.remove("hidden");
  }

  startFcDialogueTimers();
  loadCatalog(false);
  loadChatSessions();
  loadJobsHistory();
  pollBgTasks(false, "");

  // 1-second countdown ticker for periodic Golden Messenger Sparrow progress reports
  setInterval(() => {
    const activeCnt = (state.bgTasks || []).filter(t => t.status === "running").length;
    if (activeCnt > 0) {
      state.bgCountdownSec -= 1;
      if (state.bgCountdownSec <= 0) {
        state.bgCountdownSec = state.bgIntervalSec;
        pollBgTasks(true, "Mốc định kỳ");
      } else {
        const cdEl = $("#bg-next-countdown");
        if (cdEl) cdEl.textContent = `Báo mốc sau ${fmtMmSs(state.bgCountdownSec)}`;
        const miniTxt = $("#mini-bg-pill-txt");
        if (miniTxt) miniTxt.textContent = `${activeCnt} tác vụ nền · ${fmtMmSs(state.bgCountdownSec)}`;
      }
    }
  }, 1000);

  // Silent 25-second scan to detect new background tasks or stage completions promptly
  setInterval(() => pollBgTasks(false, ""), 25000);

  // Compact Opaque Character Hover Card on Live FC Workbench (Icon-only buttons with 180ms hover-intent delay)
  const fcHc = $("#fc-hover-card");
  let fcTipEl = null;
  let fcTipTimer = null;
  const hideFcTip = () => {
    clearTimeout(fcTipTimer);
    fcTipTimer = null;
    fcTipEl = null;
    if (fcHc) fcHc.classList.add("hidden");
  };
  const showFcTip = el => {
    if (!fcHc || !el) return;
    const title = el.dataset.tipTitle || "";
    if (!title) return;
    const chKey = el.dataset.tipChar || "boar";
    const cMeta = FC_CHAR_MAP[chKey] || FC_CHAR_MAP.boar;
    const desc = el.dataset.tipDesc || "";
    fcHc.innerHTML = `<div class="gh-hc-rig">${getFcCharSvg(chKey)}</div>
      <div class="gh-hc-body">
        <div class="gh-hc-head"><span class="gh-hc-title">${escHtml(title)}</span><span class="gh-hc-char">${escHtml(cMeta.name)}</span></div>
        ${desc ? `<div class="gh-hc-desc">${escHtml(desc)}</div>` : ""}
      </div>`;
    fcHc.classList.remove("hidden");
    const r = el.getBoundingClientRect();
    const cw = fcHc.offsetWidth || 256;
    const ch = fcHc.offsetHeight || 60;
    let left = r.left + (r.width - cw) / 2;
    let top = r.bottom + 9;
    if (top + ch > window.innerHeight - 10) top = r.top - ch - 9;
    left = Math.max(10, Math.min(left, window.innerWidth - cw - 10));
    top = Math.max(10, Math.min(top, window.innerHeight - ch - 10));
    fcHc.style.left = Math.round(left) + "px";
    fcHc.style.top = Math.round(top) + "px";
  };
  document.addEventListener("pointerover", e => {
    const el = e.target && e.target.closest ? e.target.closest('[data-tip-icon="1"]') : null;
    if (el === fcTipEl) return;
    hideFcTip();
    if (!el) return;
    fcTipEl = el;
    fcTipTimer = setTimeout(() => {
      if (fcTipEl === el) showFcTip(el);
    }, 180);
  });
  document.addEventListener("pointerout", e => {
    if (!fcTipEl) return;
    const next = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('[data-tip-icon="1"]') : null;
    if (!next || next !== fcTipEl) hideFcTip();
  });
  document.addEventListener("pointerdown", hideFcTip);
  window.addEventListener("scroll", hideFcTip, true);
})();
