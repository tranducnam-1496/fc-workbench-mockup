/* Risk OS — GitHub Primer UX-First Controller (Top Copilot AI Dock + Outline Icons + Progressive Disclosure) */
import {
  CHARACTER_BUILDERS,
  HOLIDAY_META,
  RISK_OS_SCENES,
  SCENE_ORDER,
  TIME_OF_DAY_META,
  detectHoliday,
  detectTimeOfDay,
  escHtml,
} from "./characters_and_scenes.js?v=17";
import {
  AGENT_ROSTER_ADMIN,
  AI_ONE_CLICK_SKILLS,
  BG_TASKS_MOCK,
  CHARACTER_CAST,
  CLAIMS_EVIDENCE,
  CONCISE_AI_TASKS,
  DAILY_DRILLDOWN_DATA,
  DAILY_PROGRAMS,
  DAILY_REPORTS_CATALOG,
  DAILY_STEPS,
  DATA_STORES_B1_B2,
  DEBATE_HOLES,
  DEBATE_SEVEN_AXES,
  EXECUTIVE_INSIGHTS_DIGEST,
  EXTENSIBLE_PLUGINS,
  FC_RUNS_KH5,
  FOURTEEN_BLOCKS,
  GRAPH_EDGES,
  GRAPH_NODES,
  GV_TICKETS,
  KNOWLEDGE_REPOS_14,
  KVRR_B33,
  MAPPINGS_B32,
  METRICS_CATALOG,
  MONTHLY_STEPS,
  PARTNER_PACKS_B11,
  PNL_5_REGIONS,
  POLI88_PLATFORM_META,
  POLICY_TOPICS_B4,
  REPO_HEALTH,
  ROLES,
  SCENE_DIALOGUES,
  STANDARD_SOURCES,
  SYNC_JOBS,
  TEAM_PRESENCE,
  UNIFIED_REPORTS_CATALOG,
} from "./mock_ecosystem_data.js?v=17";

const IS_STATIC_DEMO =
  /\.github\.io$/i.test(window.location.hostname) || window.location.protocol === "file:";
const FC_LIVE_HREF = IS_STATIC_DEMO ? "./fc-workbench.html" : "/";

const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];
const ic = (name, cls = "") => `<svg class="os-ic${cls ? " " + cls : ""}"><use href="#${name}"/></svg>`;

const CHAR_META = {
  buddha: { name: "Phật Tổ Như Lai", short: "Phật Tổ", tag: "Điều phối tối cao" },
  boar: { name: "Tiểu Trư Yêu", short: "Tiểu Trư", tag: "Điều phối nhanh" },
  frog: { name: "Ếch Xanh", short: "Ếch Xanh", tag: "Cổng kiểm chuẩn" },
  weasel: { name: "Chồn Vàng", short: "Chồn Vàng", tag: "Chỉ số & Công thức" },
  gorilla: { name: "Khỉ Đột", short: "Khỉ Đột", tag: "Vận hành nặng" },
  gourd: { name: "Hồ Lô Tiên", short: "Hồ Lô", tag: "Trợ lý AI 1 chạm" },
  crow: { name: "Quạ Đốc Công", short: "Quạ Đốc", tag: "Giao việc đội" },
  tiger: { name: "Pháp Sư Sơn Quân", short: "Sơn Quân", tag: "Phản biện 7 trục" },
  elder: { name: "Ông Thổ Địa", short: "Thổ Địa", tag: "Kho tri thức 6 lớp" },
  dog: { name: "Chó Vàng Canh Cổng", short: "Chó Vàng", tag: "Git & An toàn" },
  mother: { name: "Mẹ Heo Rừng", short: "Mẹ Heo", tag: "Quản trị & Thông báo" },
};
const SCENE_CHAR_MAP = {
  command_patrol: "boar",
  reporting_pavilion: "boar",
  monthly_cauldron: "gorilla",
  dispatch_cliff: "crow",
  debate_arena: "tiger",
  knowledge_banyan: "elder",
  fc_pilgrimage: "boar",
  git_relay: "dog",
  ai_magic: "buddha",
  bg_watch: "boar",
};
const SKILL_CHAR_BY_NAME = {
  "Tiểu Trư Yêu": "boar",
  "Ếch Xanh": "frog",
  "Chồn Vàng": "weasel",
  "Khỉ Đột": "gorilla",
  "Quạ Đốc Công": "crow",
  "Pháp Sư Sơn Quân": "tiger",
  "Ông Thổ Địa": "elder",
  "Chó Vàng Canh Cổng": "dog",
  "Mẹ Heo Rừng": "mother",
};
const CHAR_SVG_CACHE = new Map();
function getCachedCharSvg(charId) {
  const key = CHARACTER_BUILDERS[charId] ? charId : "boar";
  if (!CHAR_SVG_CACHE.has(key)) {
    CHAR_SVG_CACHE.set(key, CHARACTER_BUILDERS[key]("hc-" + key));
  }
  return CHAR_SVG_CACHE.get(key);
}
function morphIcon(iconName, charId, uid, small = false) {
  const fn = CHARACTER_BUILDERS[charId] || CHARACTER_BUILDERS.boar;
  return `<span class="ico-morph${small ? " sm" : ""}"><span class="ico-line">${ic(iconName, small ? "sm" : "")}</span><span class="ico-char">${fn("mi-" + uid)}</span></span>`;
}

/* ==================== LEVEL 1 (SIDEBAR) -> LEVEL 2 (GITHUB UNDERLINE SUB-TABS) ==================== */
const NAV_SECTIONS = [
  {
    group: "",
    items: [
      {
        id: "home",
        title: "Tổng quan",
        desc: "Việc cần xử lý hôm nay, tiến trình đang chạy và lối tắt nhanh.",
        icon: "ic-home",
        char: "gourd",
        scene: "command_patrol",
        badge: "Kỳ 11/2026",
        tabs: [
          { id: "today", label: "Hôm nay", icon: "ic-home" },
          { id: "team", label: "Hoạt động đội", icon: "ic-list", count: "5" },
        ],
      },
    ],
  },
  {
    group: "Báo cáo, Dữ liệu & Mô hình",
    items: [
      {
        id: "reporting",
        title: "Báo cáo & Tracking",
        desc: "Trạm xem chung 14 báo cáo, 7 Dashboard HTML, Insight cảnh báo và Tracking Chính sách Poli88.",
        icon: "ic-chart",
        char: "boar",
        scene: "reporting_pavilion",
        badge: "Khối 10 · 12",
        countFn: () => String(UNIFIED_REPORTS_CATALOG.length),
        tabs: [
          { id: "all", label: "Tất cả báo cáo", icon: "ic-list", count: String(UNIFIED_REPORTS_CATALOG.length) },
          { id: "dashboards", label: "Dashboard HTML", icon: "ic-chart", count: "7" },
          { id: "insights", label: "Insight & Cảnh báo", icon: "ic-spark", count: String(EXECUTIVE_INSIGHTS_DIGEST.length) },
          { id: "policy_track", label: "Tracking Poli88", icon: "ic-shield" },
        ],
      },
      {
        id: "ops",
        title: "Vận hành định kỳ",
        desc: "Chuỗi 5 báo cáo Daily (Oshio, Linh, Hy), Drilldown ngày MTD, chuỗi Đầu tháng M00–M20 và đồng bộ 4 phiên/ngày.",
        icon: "ic-clock",
        char: "gorilla",
        scene: "monthly_cauldron",
        badge: "Khối 1 · 2 · 7",
        tabs: [
          { id: "daily", label: "Báo cáo ngày", icon: "ic-clock", count: "5" },
          { id: "drill", label: "Drilldown ngày", icon: "ic-network", count: "MTD" },
          { id: "monthly", label: "Đầu tháng", icon: "ic-play", count: "M18" },
          { id: "stores", label: "Đồng bộ & Kho", icon: "ic-repo" },
        ],
      },
      {
        id: "registry",
        title: "Danh mục chuẩn",
        desc: "139 chỉ số chuẩn, bảng phân nhóm Mapping, khẩu vị rủi ro, Chính sách Poli88 và tra cứu nhanh.",
        icon: "ic-book",
        char: "weasel",
        scene: "knowledge_banyan",
        badge: "Khối 3 · 6",
        tabs: [
          { id: "metrics", label: "Chỉ số", icon: "ic-book", countFn: () => String((state.liveEcosystem && state.liveEcosystem.metrics_count) || 139) },
          { id: "mappings", label: "Phân nhóm", icon: "ic-list" },
          { id: "kvrr", label: "Khẩu vị rủi ro", icon: "ic-shield" },
          { id: "poli88", label: "Poli88", icon: "ic-ext", countFn: () => String((state.liveEcosystem && state.liveEcosystem.policies_count) || 71) },
          { id: "query", label: "Tra cứu nhanh", icon: "ic-search" },
        ],
      },
      {
        id: "forecast",
        title: "Dự báo",
        desc: "Dự báo danh mục đa tầng (FC), lợi nhuận vòng đời 5 vùng và phân tích chính sách.",
        icon: "ic-chart",
        char: "boar",
        scene: "fc_pilgrimage",
        badge: "Khối 4 · 5",
        tabs: [
          { id: "fc", label: "Dự báo FC", icon: "ic-chart" },
          { id: "pnl", label: "Lợi nhuận vùng", icon: "ic-list" },
          { id: "policy", label: "Phân tích chính sách", icon: "ic-book" },
        ],
      },
    ],
  },
  {
    group: "Công việc & Tri thức",
    items: [
      {
        id: "dispatch",
        title: "Giao việc",
        desc: "Phát phiếu giao việc theo nhóm phụ trách và rà soát nộp kết quả 8 bước.",
        icon: "ic-task",
        char: "crow",
        scene: "dispatch_cliff",
        badge: "Khối 8 · 12",
        countFn: () => String(state.gvList.length),
        tabs: [
          { id: "list", label: "Danh sách việc", icon: "ic-list", countFn: () => String(state.gvList.length) },
          { id: "create", label: "Giao việc mới", icon: "ic-plus" },
          { id: "submit", label: "Nộp kết quả", icon: "ic-task", count: "8 bước" },
        ],
      },
      {
        id: "debate",
        title: "Phản biện",
        desc: "Hội đồng đánh giá độc lập 7 trục, quét 25 điểm hở và đối chứng số liệu gốc.",
        icon: "ic-shield",
        char: "tiger",
        scene: "debate_arena",
        badge: "Khối 9",
        tabs: [
          { id: "axes", label: "Đánh giá 7 trục", icon: "ic-shield" },
          { id: "holes", label: "Điểm hở logic", icon: "ic-list", count: "2" },
          { id: "claims", label: "Đối chứng số", icon: "ic-book" },
        ],
      },
      {
        id: "knowledge",
        title: "Kho tri thức",
        desc: "Đồ thị 687 nút liên kết, 6 lớp tài liệu A–F và xưởng đúc rút tri thức 2 lớp.",
        icon: "ic-network",
        char: "elder",
        scene: "knowledge_banyan",
        badge: "Khối 14",
        tabs: [
          { id: "graph", label: "Mạng liên kết", icon: "ic-network", count: "687" },
          { id: "docs", label: "Tài liệu 6 lớp", icon: "ic-book", count: "565" },
          { id: "extract", label: "Cập nhật tri thức", icon: "ic-plus" },
        ],
      },
      {
        id: "publish",
        title: "Xuất bản & Git",
        desc: "Đẩy nhánh Git, mở PR theo phân quyền, kiểm số lời văn và gửi mail đội.",
        icon: "ic-git-pr",
        char: "dog",
        scene: "git_relay",
        badge: "Khối 10 · 11 · 13",
        tabs: [
          { id: "git", label: "Đẩy Git & PR", icon: "ic-git-pr" },
          { id: "signoff", label: "Kiểm số & Ký", icon: "ic-task" },
          { id: "partner", label: "Dữ liệu đối tác", icon: "ic-repo" },
          { id: "mail", label: "Gửi mail đội", icon: "ic-mail" },
        ],
      },
    ],
  },
  {
    group: "Hệ thống",
    sep: true,
    items: [
      {
        id: "admin",
        title: "Quản trị",
        desc: "Tiến độ khung 14 khối, hồ sơ Agent & 10 nhân vật, cấu hình kho và mở rộng.",
        icon: "ic-gear",
        char: "buddha",
        scene: "ai_magic",
        badge: "Hệ thống",
        tabs: [
          { id: "project", label: "Tiến độ khung", icon: "ic-list", count: "14 khối" },
          { id: "agents", label: "Agent & Nhân vật", icon: "ic-spark" },
          { id: "config", label: "Cấu hình kho", icon: "ic-gear" },
          { id: "plugins", label: "Mở rộng", icon: "ic-plus" },
        ],
      },
    ],
  },
];

const CHANGELOG_FEED = [
  { time: "08:31 hôm nay", tone: "warn", title: "SharePoint phát hiện 2 dòng chính sách mới", dest: ["ops", "daily"] },
  { time: "07:33 hôm nay", tone: "ok", title: "Daily Tracking hoàn tất 6/7 bước, chờ ký gửi", dest: ["ops", "daily"] },
  { time: "15/12/2026", tone: "ok", title: "Chốt FC v24 (New WO 2.620 tỷ) & 18 chỉ số chính thức", dest: ["forecast", "fc"] },
  { time: "14/12/2026", tone: "ok", title: "Cập nhật quy trình đúc rút tri thức 2 lớp", dest: ["knowledge", "extract"] },
];

const state = {
  roleId: "samten",
  activeMod: "home",
  activeTabs: {
    home: "today",
    reporting: "all",
    ops: "daily",
    registry: "metrics",
    forecast: "fc",
    dispatch: "list",
    debate: "axes",
    knowledge: "graph",
    publish: "git",
    admin: "project",
  },
  aiOpen: true, // Expanded on Home by default; auto-compact on sub-modules for UX focus
  aiLiveClaude: false,
  aiLiveES: null,
  aiShowAllSkills: false,
  aiShowSettings: false,
  aiShowPrompt: false,
  aiMode: "plan",
  selectedSkillId: "tinh_chi_so",
  sceneOpen: true, // Visible by default; collapsible anytime via Đóng / Ẩn hoạt cảnh
  scenePinned: true,
  activeSceneKey: "command_patrol",
  sceneRandom: false,
  sceneTimeOverride: "auto",
  sceneHolidayOverride: "auto",
  dialogueBatchIdx: 0,
  dialogueSpotIdx: 0,
  dialoguePaused: false,
  bgOpen: false,
  chatHistory: [],
  aiTimers: [],

  rptCycleFilter: "ALL",
  rptOnlyAlert: false,
  rptSearch: "",
  poliSearch: "",
  liveEcosystem: null,
  openDailyAcc: "daily_main",
  dailyStatusFilter: "ALL",
  dailyOwnerFilter: "ALL",
  openDailyCardId: "",
  dailyDashTab: 0,
  drillKpi: "rfw_b0b1",
  drillMode: "mtd",
  openDrillNodes: { root: true, xm: true, oto: true },
  dailyLiveSources: null,
  openMonthlyPhase: 3,
  selectedGvId: "GV-20261208-D08",
  gvFilterMine: false,
  gvB5Fixed: false,
  gvCheckRan: false,
  openB8Step: "B5",
  gvList: GV_TICKETS.map((g) => ({ ...g })),
  debateSession: "P1",
  openAxisId: "diem_ho",
  holesShowAll: false,
  debateRound2Added: false,
  jigmeLearned: false,
  graphNodeId: "rfw_b0b1_rate",
  graphDepth: 1,
  metricFilter: "ALL",
  metricSearch: "",
  queryRan: false,
  d168Passed: false,
  fcSelectedRun: FC_RUNS_KH5[0].id,
  gitSelectedRepo: "agentic_risk",
  gitLog: [
    "[16:20] Sẵn sàng kiểm tra và đẩy Git theo phân quyền.",
    "[16:21] Kiểm tra an toàn: Đạt · Không có dữ liệu cá nhân trong thư mục.",
  ],
  numcheckRan: false,
  numcheckFixed: false,
  signedD118: false,
  openBlockGroup: "",
  deployMode: "workstation",
  stalePruned: false,
  plugins: EXTENSIBLE_PLUGINS.map((p) => ({ ...p })),
  agents: AGENT_ROSTER_ADMIN.map((a) => ({ ...a })),
};

let toastTimer = null;
function showToast(msg) {
  const el = $("#os-toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 3400);
}

function getRole() {
  return ROLES.find((r) => r.id === state.roleId) || ROLES[0];
}

function getAllNavItems() {
  const list = [];
  NAV_SECTIONS.forEach((s) => s.items.forEach((it) => list.push(it)));
  state.plugins.filter((p) => p.enabled).forEach((p) => {
    list.push({
      id: `plugin_${p.id}`,
      title: p.name,
      icon: "ic-bolt",
      char: p.charId,
      scene: p.scene,
      badge: "Mở rộng",
      tabs: [{ id: "main", label: "Tổng quan", icon: "ic-chart" }],
    });
  });
  return list;
}

function getActiveModMeta() {
  return getAllNavItems().find((x) => x.id === state.activeMod) || NAV_SECTIONS[0].items[0];
}

function openModal(title, html, wide = false) {
  $("#os-modal-title").textContent = title;
  $("#os-modal-body").innerHTML = html;
  const dlg = $("#os-modal-backdrop .os-modal");
  if (dlg) dlg.classList.toggle("xl", Boolean(wide));
  $("#os-modal-backdrop").classList.remove("hidden");
}
function closeModal() {
  $("#os-modal-backdrop").classList.add("hidden");
}

function getLiveStreamMeta(streamId) {
  return (state.dailyLiveSources && state.dailyLiveSources.streams && state.dailyLiveSources.streams[streamId]) || null;
}

function getLiveInboxCard(inboxKey) {
  return (state.dailyLiveSources && state.dailyLiveSources.inbox_live && state.dailyLiveSources.inbox_live[inboxKey]) || null;
}

function openDailyHtmlModal(reportId, initialTabIdx = 0, useLiveIframe = false) {
  const rep = DAILY_REPORTS_CATALOG.find((x) => x.id === reportId);
  if (!rep) return;
  const liveStream = getLiveStreamMeta(rep.id);
  const liveInbox = getLiveInboxCard(rep.inboxKey);
  const hasLiveHtml = Boolean(liveStream && liveStream.has_live_html);
  const showIframe = Boolean(useLiveIframe && hasLiveHtml);
  const tabIdx = Math.max(0, Math.min(initialTabIdx, rep.dashTabs.length - 1));
  const curTab = rep.dashTabs[tabIdx];

  const sourceBadge = hasLiveHtml
    ? `<span class="os-status ok"><span class="os-dot ok"></span>HTML thật trên đĩa (${escHtml(liveStream.live_html_name || "")})</span>`
    : liveInbox
      ? `<span class="os-status ok"><span class="os-dot ok"></span>Nạp sống Inbox ${escHtml(liveInbox.task_id)} (${escHtml(liveInbox.ky)})</span>`
      : `<span class="os-status warn"><span class="os-dot warn"></span>Bản xem Dashboard theo Khung 7 khối</span>`;

  const bodyHtml = `<div class="dl-html-viewer">
    <div class="dl-viewer-bar">
      <div class="os-row-gap" style="flex-wrap:wrap">
        <span class="os-status ${rep.status}"><span class="os-dot ${rep.status}"></span>${escHtml(rep.statusLabel)}</span>
        <span class="os-semibold">${escHtml(rep.owner)} (${escHtml(rep.ownerCode)})</span>
        <span class="os-muted">· ${escHtml(rep.outlookThread)}</span>
        ${sourceBadge}
      </div>
      <div class="os-row-gap">
        ${hasLiveHtml ? `<button class="os-subtle-btn" id="btn-toggle-live-iframe">${showIframe ? "Xem chế độ Tóm tắt 7 khối" : "Mở tệp HTML gốc (SharePoint)"}</button>
        <a class="os-subtle-btn" href="/api/daily/raw-html/${encodeURIComponent(rep.id)}" target="_blank" rel="noopener">Mở tab riêng ↗</a>` : ""}
        <button class="os-subtle-btn" id="btn-viewer-drill">Mở Drilldown →</button>
      </div>
    </div>

    ${
      showIframe
        ? `<iframe class="dl-live-iframe" src="/api/daily/raw-html/${encodeURIComponent(rep.id)}" sandbox="allow-scripts allow-same-origin"></iframe>`
        : `<div class="dl-headline">${escHtml((liveInbox && liveInbox.headline) || rep.headline)}</div>
           <div class="dl-kpi-strip">
             ${rep.kpis
               .map(
                 (k) => `<div class="dl-kpi-box">
                   <span class="dl-kpi-lbl">${escHtml(k.label)}</span>
                   <span class="dl-kpi-val ${k.tone}">${escHtml(k.val)}</span>
                   <span class="dl-kpi-sub">${escHtml(k.delta)}</span>
                 </div>`
               )
               .join("")}
           </div>
           <div class="dl-viewer-tabs">
             ${rep.dashTabs
               .map((t, i) => `<button class="dl-vtab${i === tabIdx ? " active" : ""}" data-dtab="${i}">${escHtml(t.name)}</button>`)
               .join("")}
           </div>
           <div class="os-muted" style="font-size:12px">${escHtml(curTab.summary)}</div>
           <div class="dl-bar-list">
             ${curTab.bars
               .map(
                 (b) => `<div class="dl-bar-row">
                   <span class="os-semibold">${escHtml(b.label)}</span>
                   <div class="dl-bar-track"><div class="dl-bar-fill ${b.tone}" style="width:${Math.min(100, Math.max(4, b.pct))}%"></div></div>
                   <span class="os-mono os-semibold" style="text-align:right">${escHtml(b.val)}</span>
                 </div>`
               )
               .join("")}
           </div>
           <div class="os-table-wrap"><table class="os-table">
             <thead><tr>${curTab.tableHead.map((h) => `<th>${escHtml(h)}</th>`).join("")}</tr></thead>
             <tbody>${curTab.tableRows
               .map((row) => `<tr>${row.map((cell, ci) => `<td${ci === 0 ? ' class="os-semibold"' : ""}>${escHtml(cell)}</td>`).join("")}</tr>`)
               .join("")}</tbody>
           </table></div>
           <div class="os-muted" style="font-size:11.4px">Nguồn chuẩn: <span class="os-mono">${escHtml(rep.sharePointPath)}</span> · Code: <span class="os-mono">${escHtml(rep.codePath)}</span></div>`
    }
  </div>`;

  openModal(`Dashboard HTML · ${rep.title}`, bodyHtml, true);
  const bodyEl = $("#os-modal-body");
  $$("[data-dtab]", bodyEl).forEach((b) =>
    b.addEventListener("click", () => openDailyHtmlModal(reportId, Number(b.dataset.dtab), false))
  );
  $("#btn-toggle-live-iframe", bodyEl)?.addEventListener("click", () => openDailyHtmlModal(reportId, tabIdx, !showIframe));
  $("#btn-viewer-drill", bodyEl)?.addEventListener("click", () => {
    closeModal();
    state.drillKpi = rep.drillKpi || "rfw_b0b1";
    navigate("ops", "drill");
  });
}

function openNamtdDashboardModal(initialTabIdx = 0, useLiveIframe = false) {
  const tabs = DAILY_DRILLDOWN_DATA.namtdTabs;
  const liveStream = getLiveStreamMeta("namtd_drill");
  const hasLiveHtml = Boolean(liveStream && liveStream.has_live_html);
  const showIframe = Boolean(useLiveIframe && hasLiveHtml);
  const tabIdx = Math.max(0, Math.min(initialTabIdx, tabs.length - 1));
  const cur = tabs[tabIdx];

  const html = `<div class="dl-html-viewer">
    <div class="dl-viewer-bar">
      <div class="os-row-gap" style="flex-wrap:wrap">
        <span class="os-status ok"><span class="os-dot ok"></span>namtd.jr Engine v4 · 7 Tab Offline HTML</span>
        <span class="os-muted">Chế độ: <b>${state.drillMode === "mtd" ? "MTD đến D-1" : "Tháng đóng (Closed)"}</b> · Đối soát Rate + Mix = Δ cha (≤ 1e-10)</span>
      </div>
      <div class="os-row-gap">
        ${hasLiveHtml ? `<button class="os-subtle-btn" id="btn-namtd-iframe">${showIframe ? "Xem chế độ tóm tắt 7 tab" : "Mở dashboard.html gốc"}</button>
        <a class="os-subtle-btn" href="/api/daily/raw-html/namtd_drill" target="_blank" rel="noopener">Mở tab riêng ↗</a>` : ""}
      </div>
    </div>
    ${
      showIframe
        ? `<iframe class="dl-live-iframe" src="/api/daily/raw-html/namtd_drill" sandbox="allow-scripts allow-same-origin"></iframe>`
        : `<div class="dl-viewer-tabs">
             ${tabs.map((t, i) => `<button class="dl-vtab${i === tabIdx ? " active" : ""}" data-ntab="${i}">${escHtml(t.name)}</button>`).join("")}
           </div>
           <div class="dl-headline">${escHtml(cur.summary)}</div>
           <div class="os-table-wrap"><table class="os-table">
             <thead><tr><th>Phân khúc / Mục</th><th>Giá trị</th><th>Biến động</th><th>Phân rã Rate/Mix &amp; Ghi chú</th></tr></thead>
             <tbody>${cur.rows
               .map((r) => `<tr><td class="os-semibold">${escHtml(r[0])}</td><td class="os-mono os-semibold">${escHtml(r[1])}</td><td class="os-mono">${escHtml(r[2])}</td><td>${escHtml(r[3])}</td></tr>`)
               .join("")}</tbody>
           </table></div>
           <div class="os-muted" style="font-size:11.4px">Bản đồng bộ chỉ đọc tại <span class="os-mono">f88-agentic-risk/namtd.jr/4_reporting/dashboard/</span> · Số chính thức cấp HĐCC đối soát qua <span class="os-mono">policy_pipeline/daily_drill.py</span>.</div>`
    }
  </div>`;

  openModal("Dashboard Drilldown 7 Tab · namtd.jr × f88-agentic-risk", html, true);
  const bodyEl = $("#os-modal-body");
  $$("[data-ntab]", bodyEl).forEach((b) =>
    b.addEventListener("click", () => openNamtdDashboardModal(Number(b.dataset.ntab), false))
  );
  $("#btn-namtd-iframe", bodyEl)?.addEventListener("click", () => openNamtdDashboardModal(tabIdx, !showIframe));
}

/* ==================== SIDEBAR, REPO RAIL & GITHUB SUBNAV ==================== */
function renderSidebar() {
  const nav = $("#os-nav");
  const activePlugins = state.plugins.filter((p) => p.enabled);
  let html = "";
  NAV_SECTIONS.forEach((sec) => {
    if (sec.sep) html += `<div class="os-nav-sep"></div>`;
    if (sec.group) html += `<div class="os-nav-group">${escHtml(sec.group)}</div>`;
    sec.items.forEach((it) => {
      const cnt = it.countFn ? it.countFn() : "";
      const cMeta = CHAR_META[it.char] || CHAR_META.boar;
      html += `<button class="os-nav-item${it.id === state.activeMod ? " active" : ""}" data-nav="${it.id}" data-tip-collapsed-only="1" data-tip-char="${it.char}" data-tip-title="${escHtml(it.title)}" data-tip-desc="${escHtml(it.desc || "")}" data-tip-side="right">
        ${morphIcon(it.icon, it.char, "nav-" + it.id)}
        <span class="os-nav-label">${escHtml(it.title)}</span>
        <span class="os-nav-char-tag">${escHtml(cMeta.short)}</span>
        ${cnt ? `<span class="gh-count-pill">${escHtml(cnt)}</span>` : ""}
      </button>`;
    });
    if (sec.group === "Công việc & Tri thức" && activePlugins.length) {
      activePlugins.forEach((p) => {
        const pid = `plugin_${p.id}`;
        const pChar = p.charId || "boar";
        const pMeta = CHAR_META[pChar] || CHAR_META.boar;
        html += `<button class="os-nav-item${pid === state.activeMod ? " active" : ""}" data-nav="${pid}" data-tip-collapsed-only="1" data-tip-char="${pChar}" data-tip-title="${escHtml(p.name)}" data-tip-desc="${escHtml(p.sub || p.summary || "")}" data-tip-side="right">
          ${morphIcon("ic-bolt", pChar, "nav-" + pid)}
          <span class="os-nav-label">${escHtml(p.name)}</span>
          <span class="os-nav-char-tag">${escHtml(pMeta.short)}</span>
        </button>`;
      });
    }
  });
  nav.innerHTML = html;
  $$("[data-nav]", nav).forEach((b) => b.addEventListener("click", () => navigate(b.dataset.nav)));

  const rail = $("#os-repo-rail");
  const liveWs = (state.liveEcosystem && state.liveEcosystem.workspaces && state.liveEcosystem.workspaces.workspaces) || [];
  const repoRows = REPO_HEALTH.map((r) => {
    const match = liveWs.find((w) => w.id === r.id);
    const branch = (match && match.git && match.git.branch) || r.branch;
    const dirty = match && match.git && typeof match.git.dirty_count === "number" ? match.git.dirty_count : r.dirty;
    return `<button class="gh-repo-item" data-repo-jump="${r.id}">
      <span class="os-dot ${dirty > 0 ? "warn" : "ok"}"></span>
      <span class="gh-repo-name">${escHtml(r.name.split(" ")[0])}</span>
      <span class="gh-repo-br">${escHtml(String(branch).slice(0, 12))}</span>
    </button>`;
  }).join("");
  const poliRow = `<a class="gh-repo-item gh-ext-link" href="${POLI88_PLATFORM_META.url}" target="_blank" rel="noopener noreferrer">
    <span class="os-dot ok"></span>
    <span class="gh-repo-name">Poli88</span>
    <span class="gh-repo-br">Mở web ↗</span>
  </a>`;
  rail.innerHTML = repoRows + poliRow;
  $$("[data-repo-jump]", rail).forEach((b) =>
    b.addEventListener("click", () => {
      state.gitSelectedRepo = b.dataset.repoJump;
      navigate("publish", "git");
    })
  );
}

function renderSubnav() {
  const meta = getActiveModMeta();
  const curTab = state.activeTabs[meta.id] || meta.tabs[0].id;
  $("#os-breadcrumb").textContent = meta.title;
  $("#os-page-title").textContent = meta.title;
  $("#os-page-badge").textContent = meta.badge || "Kỳ 11/2026";
  $("#lbl-toggle-scene").textContent = state.sceneOpen ? "Ẩn hoạt cảnh" : "Hoạt cảnh";
  $("#lbl-subnav-ai").textContent = state.aiOpen ? "Thu gọn AI" : "Mở Trợ lý AI";
  $("#btn-toggle-ai-top").classList.toggle("active", state.aiOpen);

  $("#os-subtabs").innerHTML = meta.tabs
    .map((t) => {
      const cnt = t.countFn ? t.countFn() : t.count || "";
      return `<button class="os-tab${t.id === curTab ? " active" : ""}" data-subtab="${t.id}">
        ${ic(t.icon || "ic-list")}
        <span>${escHtml(t.label)}</span>
        ${cnt ? `<span class="gh-count-pill">${escHtml(cnt)}</span>` : ""}
      </button>`;
    })
    .join("");
  $$("[data-subtab]", $("#os-subtabs")).forEach((b) =>
    b.addEventListener("click", () => {
      state.activeTabs[meta.id] = b.dataset.subtab;
      renderSubnav();
      renderContent();
    })
  );

  const sel = $("#os-role-select");
  if (!sel.options.length) {
    sel.innerHTML = ROLES.map((r) => `<option value="${r.id}">${escHtml(r.name.split(" ")[0])}${r.id === "samten" ? " · Quản trị" : ""}</option>`).join("");
    sel.addEventListener("change", () => {
      state.roleId = sel.value;
      renderAiDock();
      renderContent();
      showToast(`Đang xem với tài khoản ${getRole().name.split(" ")[0]}`);
    });
  }
  sel.value = state.roleId;
}

let dialogueSpotTimer = null;
let dialogueBatchTimer = null;
let sceneRandomTimer = null;

function stopDialogueTimers() {
  if (dialogueSpotTimer) { clearInterval(dialogueSpotTimer); dialogueSpotTimer = null; }
  if (dialogueBatchTimer) { clearInterval(dialogueBatchTimer); dialogueBatchTimer = null; }
}

function stopRandomSceneTimer() {
  if (sceneRandomTimer) { clearInterval(sceneRandomTimer); sceneRandomTimer = null; }
}

function pickRandomSceneKey(excludeKey) {
  const pool = SCENE_ORDER.filter((k) => k !== excludeKey);
  return pool[Math.floor(Math.random() * pool.length)] || SCENE_ORDER[0];
}

function syncRandomSceneTimer() {
  stopRandomSceneTimer();
  const btn = $("#btn-random-scene");
  if (btn) {
    btn.classList.toggle("active", state.sceneRandom);
    btn.textContent = state.sceneRandom ? "Ngẫu nhiên · Bật" : "Ngẫu nhiên";
  }
  if (state.sceneRandom && state.sceneOpen) {
    sceneRandomTimer = setInterval(() => {
      if (!state.sceneOpen || state.dialoguePaused || !state.sceneRandom) return;
      renderSceneDrawer(pickRandomSceneKey(state.activeSceneKey));
    }, 15000);
  }
}

function stepSceneChapter(delta) {
  const idx = SCENE_ORDER.indexOf(state.activeSceneKey);
  const cur = idx >= 0 ? idx : 0;
  const nextIdx = (cur + delta + SCENE_ORDER.length) % SCENE_ORDER.length;
  state.dialogueBatchIdx = 0;
  renderSceneDrawer(SCENE_ORDER[nextIdx]);
}

function formatBubbleText(str) {
  return escHtml(str).replace(
    /(?:[+\-−]?\d+(?:[.,]\d+)?(?:\s*(?:%|bps|tỷ|tr|M|đ%|s|p))?|#\d+|\b(?:v\d+|M\d+|B\d+)\b)/g,
    '<span class="os-b-num">$&</span>'
  );
}

function renderSceneBubbles(sceneKey) {
  const host = $("#os-stage-host");
  if (!host) return;
  const old = host.querySelector(".os-scene-bubbles");
  if (old) old.remove();
  const batches = SCENE_DIALOGUES[sceneKey] || SCENE_DIALOGUES.command_patrol;
  const totalBatches = batches.length;
  const batchIdx = state.dialogueBatchIdx % totalBatches;
  const items = batches[batchIdx] || [];
  const btnCycle = $("#btn-cycle-dialogue");
  if (btnCycle) {
    btnCycle.textContent = totalBatches > 1 ? `Đổi tin nóng (${batchIdx + 1}/${totalBatches}) ↻` : "Tin nóng cảnh";
    btnCycle.classList.toggle("hidden", totalBatches <= 1);
  }
  const layer = document.createElement("div");
  layer.className = "os-scene-bubbles";
  layer.innerHTML = items
    .map(
      (b, idx) => `<button class="os-char-bubble tone-${b.tone || "ok"} tier-${b.tier}${idx === (state.dialogueSpotIdx % Math.max(1, items.length)) ? " speaking" : ""}" style="--bx:${b.x}%;animation-delay:${idx * 55}ms" data-bubble-go="${escHtml(b.go || "reporting:all")}" data-bubble-idx="${idx}">
        <div class="os-b-head">
          <span class="os-b-scope ${b.tone}">${escHtml(b.scope)}</span>
          <span class="os-b-who">${escHtml(b.name)}</span>
        </div>
        <div class="os-b-txt">${formatBubbleText(b.text)}</div>
        ${b.tier === "a" ? '<span class="os-bubble-stem"></span>' : ""}
      </button>`
    )
    .join("");
  host.appendChild(layer);
  $$("[data-bubble-go]", layer).forEach((btn) =>
    btn.addEventListener("click", () => {
      const [m, t] = btn.dataset.bubbleGo.split(":");
      navigate(m, t);
    })
  );
}

function startDialogueTimers(sceneKey) {
  stopDialogueTimers();
  const batches = SCENE_DIALOGUES[sceneKey] || SCENE_DIALOGUES.command_patrol;
  dialogueSpotTimer = setInterval(() => {
    if (!state.sceneOpen || state.dialoguePaused) return;
    const cur = batches[state.dialogueBatchIdx % batches.length] || [];
    if (!cur.length) return;
    state.dialogueSpotIdx = (state.dialogueSpotIdx + 1) % cur.length;
    $$(".os-char-bubble", $("#os-stage-host")).forEach((el, idx) => {
      el.classList.toggle("speaking", idx === state.dialogueSpotIdx);
    });
  }, 3200);
  if (batches.length > 1) {
    dialogueBatchTimer = setInterval(() => {
      if (!state.sceneOpen || state.dialoguePaused) return;
      state.dialogueBatchIdx = (state.dialogueBatchIdx + 1) % batches.length;
      state.dialogueSpotIdx = 0;
      renderSceneBubbles(state.activeSceneKey);
    }, 11500);
  }
}

function renderSceneDrawer(sceneKey = null, extra = {}) {
  const drawer = $("#os-scene-drawer");
  drawer.classList.toggle("hidden", !state.sceneOpen);
  $("#lbl-toggle-scene").textContent = state.sceneOpen ? "Ẩn hoạt cảnh" : "Hoạt cảnh";
  $("#btn-toggle-scene").classList.toggle("active", state.sceneOpen);
  if (!state.sceneOpen) {
    stopDialogueTimers();
    stopRandomSceneTimer();
    return;
  }
  const key = sceneKey || getActiveModMeta().scene || "command_patrol";
  state.activeSceneKey = key;
  state.dialogueSpotIdx = 0;
  const sc = RISK_OS_SCENES[key] || RISK_OS_SCENES.command_patrol;
  const leadChar = SCENE_CHAR_MAP[key] || getActiveModMeta().char || "boar";
  const cMeta = CHAR_META[leadChar] || CHAR_META.boar;
  const effTod = state.sceneTimeOverride === "auto" ? detectTimeOfDay() : state.sceneTimeOverride;
  const effHol = state.sceneHolidayOverride === "auto" ? detectHoliday() : state.sceneHolidayOverride;
  const todMeta = TIME_OF_DAY_META[effTod] || TIME_OF_DAY_META.morning;
  const holMeta = HOLIDAY_META[effHol] || HOLIDAY_META.normal;
  const timeBadge = holMeta.badge ? `${todMeta.short} · ${holMeta.badge}` : todMeta.short;

  if ($("#os-stage-ava")) $("#os-stage-ava").innerHTML = getCachedCharSvg(leadChar);
  if ($("#os-stage-pill")) $("#os-stage-pill").textContent = cMeta.name;
  if ($("#os-stage-time-pill")) $("#os-stage-time-pill").textContent = timeBadge;
  $("#os-stage-label").textContent = sc.badge;
  $("#os-stage-caption").textContent = sc.caption;
  $("#os-stage-host").setAttribute("data-scene-tod", effTod);
  $("#os-stage-host").innerHTML = sc.svg("", { ...extra, timeOfDay: effTod, holiday: effHol });
  renderSceneBubbles(key);
  startDialogueTimers(key);
  syncRandomSceneTimer();
}

function navigate(modId, subTab = null) {
  const prevMod = state.activeMod;
  state.activeMod = modId;
  if (subTab) state.activeTabs[modId] = subTab;
  // UX-first: Expanded Copilot Hero on Home; sleek 1-line AI bar when jumping into operational modules
  if (prevMod !== modId) {
    state.aiOpen = modId === "home";
    if (!state.scenePinned) state.sceneOpen = false;
  }
  const meta = getActiveModMeta();
  $("#os-ai-context").value = `Kỳ 11/2026 · ${meta.title}`;
  renderSidebar();
  renderSubnav();
  renderSceneDrawer(meta.scene);
  renderAiDock();
  renderContent();
}

/* ==================== TOP COPILOT-STYLE AI DOCK (MASCOT + 1-CLICK HIDDEN PROMPTS) ==================== */
function renderAiDock() {
  const meta = getActiveModMeta();
  const roleName = getRole().name.split(" ")[0];
  const mascotFn = CHARACTER_BUILDERS[meta.char] || CHARACTER_BUILDERS.gourd;

  $("#os-ai-compact").classList.toggle("hidden", state.aiOpen);
  $("#os-ai-expanded").classList.toggle("hidden", !state.aiOpen);
  $("#lbl-subnav-ai").textContent = state.aiOpen ? "Thu gọn AI" : "Hỏi AI";
  $("#btn-subnav-ai").classList.toggle("active", state.aiOpen);
  $("#btn-toggle-ai-top").classList.toggle("active", state.aiOpen);

  $("#os-ai-mascot-sm").innerHTML = mascotFn("ai-sm-" + meta.id);
  $("#os-ai-mascot-lg").innerHTML = mascotFn("ai-lg-" + meta.id);
  $("#os-ai-greeting").textContent =
    state.activeMod === "home" ? `Chào ${roleName}!` : `Trợ lý AI · ${meta.title}`;
  $("#os-ai-scope-badge").textContent =
    state.activeMod === "home" ? "15 công cụ chuẩn" : meta.badge || "Kỳ 11/2026";

  $("#os-ai-settings-box").classList.toggle("hidden", !state.aiShowSettings);
  $("#btn-toggle-all-skills").textContent = state.aiShowAllSkills ? "Theo mục đang mở" : "Tất cả tác vụ (12)";

  const modTasks = CONCISE_AI_TASKS[state.activeMod] || CONCISE_AI_TASKS.home;
  const fullList = state.aiShowAllSkills
    ? AI_ONE_CLICK_SKILLS.map((s) => ({ id: s.id, name: s.name, sub: s.sub }))
    : modTasks;

  const pillHtml = (scope) => (t, idx) => {
    const sk = AI_ONE_CLICK_SKILLS.find((x) => x.id === t.id);
    const ch = (sk && SKILL_CHAR_BY_NAME[sk.char]) || meta.char || "gourd";
    return `<button class="gh-task-pill" data-run-ai="${t.id}">${morphIcon("ic-bolt", ch, "ai-" + scope + "-" + idx, true)}<span>${escHtml(t.name)}</span></button>`;
  };

  $("#os-skill-row-sm").innerHTML = modTasks.slice(0, 3).map(pillHtml("sm")).join("");
  $("#os-skill-row").innerHTML = fullList.map(pillHtml("lg")).join("");
  $$("[data-run-ai]", $("#os-ai-dock")).forEach((b) =>
    b.addEventListener("click", () => runAiTask(b.dataset.runAi))
  );

  const fullSk = AI_ONE_CLICK_SKILLS.find((x) => x.id === state.selectedSkillId) || AI_ONE_CLICK_SKILLS[0];
  $("#os-hidden-prompt-wrap").classList.toggle("hidden", !state.aiShowPrompt);
  if (fullSk) {
    $("#os-hidden-prompt-box").textContent = fullSk.hiddenPrompt.replace(
      "{{CONTEXT}}",
      $("#os-ai-context").value || "Kỳ 11/2026"
    );
  }

  const feed = $("#os-ai-feed");
  const hasChat = state.chatHistory.length > 0;
  feed.classList.toggle("hidden", !hasChat);
  $("#btn-clear-chat").classList.toggle("hidden", !hasChat);
  if (hasChat) {
    feed.innerHTML = state.chatHistory
      .map((m, idx) =>
        m.role === "user"
          ? `<div class="os-msg user">${escHtml(m.text)}</div>`
          : `<div class="os-msg">
              <div class="os-semibold" style="margin-bottom:4px">${escHtml(m.title || "Trợ lý AI")}</div>
              <div>${m.html}</div>
              ${m.applyLabel ? `<div style="margin-top:8px"><button class="os-subtle-btn" data-ai-apply="${idx}">${escHtml(m.applyLabel)} →</button></div>` : ""}
            </div>`
      )
      .join("");
    feed.scrollTop = feed.scrollHeight;
    $$("[data-ai-apply]", feed).forEach((b) =>
      b.addEventListener("click", () => {
        const m = state.chatHistory[Number(b.dataset.aiApply)];
        if (m && m.applyAction) applyAiResult(m.applyAction);
      })
    );
  }
}

function applyAiResult(action) {
  const map = {
    open_graph_rfw: ["knowledge", "graph"],
    open_graph_d163: ["knowledge", "graph"],
    open_d168_workshop: ["knowledge", "extract"],
    goto_debate: ["debate", "axes"],
    open_gv_composer: ["dispatch", "create"],
    open_b8_submit: ["dispatch", "submit"],
    goto_ops_daily: ["ops", "daily"],
    goto_fc: ["forecast", "fc"],
    goto_git_signoff: ["publish", "signoff"],
  };
  const dest = map[action];
  if (dest) {
    navigate(dest[0], dest[1]);
    showToast("Đã chuyển tới màn hình áp dụng kết quả.");
  }
}

function runAiTask(skillId, freeText = null) {
  state.aiTimers.forEach(clearTimeout);
  state.aiTimers = [];
  if (state.aiLiveES) {
    state.aiLiveES.close();
    state.aiLiveES = null;
  }
  state.aiOpen = true;
  state.bgOpen = false;
  renderBgPanel();

  const sk = AI_ONE_CLICK_SKILLS.find((x) => x.id === skillId);
  if (sk) state.selectedSkillId = sk.id;
  const userText = sk ? sk.name : freeText;
  state.chatHistory.push({ role: "user", text: userText });
  renderAiDock();
  state.sceneOpen = true;
  renderSceneDrawer("ai_magic");

  const prog = $("#os-ai-progress");
  prog.classList.remove("hidden");

  if (state.aiLiveClaude) {
    const promptToSend = sk
      ? sk.hiddenPrompt.replace("{{CONTEXT}}", $("#os-ai-context").value || "Kỳ 11/2026")
      : String(freeText || "");
    $("#os-ai-prog-text").textContent = "Đang gọi Claude Live đa repo (f88-agentic-risk + fc-port-pipeline)...";
    $("#os-ai-prog-time").textContent = "SSE";
    fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt: promptToSend,
        mode: state.aiMode === "exec" ? "exec" : "plan",
        context: { module: state.activeMod, label: $("#os-ai-context").value || "Kỳ 11/2026" },
      }),
    })
      .then((r) => r.json())
      .then((res) => {
        if (!res || !res.ok || !res.req_id) throw new Error((res && res.error) || "Không thể khởi chạy Claude Live");
        const msgObj = { role: "assistant", title: "Claude Live Đa Repo", html: "<i>Đang nhận phản hồi...</i>" };
        state.chatHistory.push(msgObj);
        let acc = "";
        const es = new EventSource(`/api/chat/stream/${encodeURIComponent(res.req_id)}`);
        state.aiLiveES = es;
        es.onmessage = (ev) => {
          try {
            const p = JSON.parse(ev.data);
            if (p.type === "text" && p.text) {
              acc += p.text;
              msgObj.html = escHtml(acc).replace(/\n/g, "<br>");
              renderAiDock();
            } else if (p.type === "tool") {
              $("#os-ai-prog-text").textContent = `Claude đang dùng công cụ: ${p.name || "..."}`;
            } else if (p.type === "done" || p.type === "error") {
              prog.classList.add("hidden");
              if (p.type === "error" && !acc) msgObj.html = `<span class="os-status hot">Lỗi Claude Live: ${escHtml(p.error || "")}</span>`;
              es.close();
              state.aiLiveES = null;
              renderAiDock();
            }
          } catch (_) {
            /* ignore heartbeat */
          }
        };
        es.onerror = () => {
          prog.classList.add("hidden");
          es.close();
          state.aiLiveES = null;
          renderAiDock();
        };
      })
      .catch((err) => {
        prog.classList.add("hidden");
        state.chatHistory.push({
          role: "assistant",
          title: "Claude Live (Chưa khả dụng)",
          html: `Không gọi được <span class="os-mono">claude.exe</span> cục bộ (${escHtml(String(err.message || err))}). Anh có thể chuyển lại nút <b>AI: Mẫu nhanh</b> để xem mô phỏng tức thì.`,
        });
        renderAiDock();
      });
    return;
  }

  $("#os-ai-prog-text").textContent = "Đang đọc nguồn chuẩn và xử lý yêu cầu...";
  $("#os-ai-prog-time").textContent = "0.5s";

  state.aiTimers.push(
    setTimeout(() => {
      prog.classList.add("hidden");
      if (sk) {
        state.chatHistory.push({
          role: "assistant",
          title: sk.name,
          html: sk.outputHtml,
          applyLabel: sk.applyLabel,
          applyAction: sk.applyAction,
        });
        if (sk.scene) renderSceneDrawer(sk.scene);
      } else {
        state.chatHistory.push({
          role: "assistant",
          title: "Trợ lý AI",
          html: `Đã đối chiếu dữ liệu kỳ <b>11/2026</b> cho câu hỏi: <i>"${escHtml(freeText)}"</i>.<br>• Bản dự báo hiện hành là <b>v24</b> (New WO 2.620 tỷ, RFW 3,10%).<br>• Tỷ lệ RFW tháng 11 đạt <b>3,18%</b> (-14 bps so với tháng 10).`,
        });
      }
      renderAiDock();
    }, 650)
  );
}

function renderBgPanel() {
  $("#os-bg-panel").classList.toggle("hidden", !state.bgOpen);
  $("#btn-toggle-bg").classList.toggle("active", state.bgOpen);
  if (!state.bgOpen) return;
  $("#os-bg-list").innerHTML = BG_TASKS_MOCK.map(
    (t) => `<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 12px;background:var(--os-surface-2);border:1px solid var(--os-border);border-radius:6px">
      <div style="min-width:0;flex:1">
        <div class="os-semibold" style="font-size:12.6px">${escHtml(t.title)}</div>
        <div class="os-muted">${escHtml(t.stageLabel)} · ${escHtml(t.elapsed)}</div>
      </div>
      <div style="width:120px"><div class="os-prog"><div class="os-prog-fill" style="width:${t.pct}%"></div></div></div>
      <span class="os-status ${t.status === "done" ? "ok" : "warn"}">${t.pct}%</span>
    </div>`
  ).join("");
}

/* ==================== GLOBAL QUICK SEARCH MODAL (KEY /) ==================== */
function openQuickSearch() {
  const allEntries = [
    {
      kind: "Nền tảng ngoài",
      label: "Poli88 — Tra cứu & Nhập liệu Chính sách (88poli.vercel.app ↗)",
      sub: "Quản lý chính sách sản phẩm · GV-20261217-FNG02",
      act: () => window.open(POLI88_PLATFORM_META.url, "_blank", "noopener,noreferrer"),
    },
    ...UNIFIED_REPORTS_CATALOG.map((r) => ({
      kind: "Báo cáo",
      label: r.title,
      sub: `${r.cycleLabel} · ${r.owner}`,
      act: () => {
        navigate("reporting", "all");
        openUnifiedReportModal(r.id);
      },
    })),
    ...getAllNavItems().map((m) => ({ kind: "Phân hệ", label: m.title, sub: m.badge || "", act: () => navigate(m.id) })),
    ...state.gvList.map((g) => ({
      kind: "Phiếu việc",
      label: `${g.id} · ${g.title}`,
      sub: g.owner,
      act: () => {
        state.selectedGvId = g.id;
        navigate("dispatch", "list");
      },
    })),
    ...METRICS_CATALOG.slice(0, 8).map((m) => ({
      kind: "Chỉ số",
      label: `${m.id}@${m.ver}`,
      sub: m.shortcut,
      act: () => {
        state.metricSearch = m.id;
        navigate("registry", "metrics");
      },
    })),
    ...AI_ONE_CLICK_SKILLS.map((s) => ({
      kind: "Tác vụ AI",
      label: s.name,
      sub: s.sub,
      act: () => runAiTask(s.id),
    })),
  ];

  openModal(
    "Tìm nhanh trong F88 Risk OS",
    `<input id="qs-input" class="os-input" placeholder="Gõ tên phân hệ, mã phiếu GV, chỉ số hoặc tác vụ AI..." autofocus />
     <div id="qs-list" class="gh-search-list"></div>`
  );

  const renderHits = (q) => {
    const k = q.trim().toLowerCase();
    const hits = allEntries
      .filter((e) => !k || `${e.kind} ${e.label} ${e.sub}`.toLowerCase().includes(k))
      .slice(0, 12);
    const box = $("#qs-list");
    box.innerHTML = hits.length
      ? hits
          .map(
            (h, i) => `<button class="gh-search-row" data-qidx="${i}">
              <div><div class="os-semibold" style="font-size:12.6px">${escHtml(h.label)}</div><div class="os-muted">${escHtml(h.sub)}</div></div>
              <span class="gh-count-pill">${escHtml(h.kind)}</span>
            </button>`
          )
          .join("")
      : `<div class="os-muted" style="padding:12px 4px">Không tìm thấy kết quả phù hợp.</div>`;
    $$("[data-qidx]", box).forEach((b) =>
      b.addEventListener("click", () => {
        const hit = hits[Number(b.dataset.qidx)];
        closeModal();
        if (hit) hit.act();
      })
    );
  };

  renderHits("");
  const inp = $("#qs-input");
  inp.focus();
  inp.addEventListener("input", () => renderHits(inp.value));
}

/* ==================== 1. TỔNG QUAN (GITHUB DASHBOARD 2-COLUMN LAYOUT) ==================== */
function renderHome(root) {
  const tab = state.activeTabs.home || "today";
  const role = getRole();

  if (tab === "team") {
    root.innerHTML = `<div class="gh-box">
      <div class="gh-box-head"><h2 class="os-h2">Nhịp độ làm việc của đội (5 thành viên)</h2><span class="os-muted">Đồng bộ theo nhánh làm việc</span></div>
      <div class="os-table-wrap"><table class="os-table">
        <thead><tr><th>Thành viên</th><th>Cách làm việc</th><th>Việc đang xử lý</th><th>Cập nhật</th></tr></thead>
        <tbody>
          ${TEAM_PRESENCE.map(
            (u) => `<tr>
              <td class="os-semibold">${escHtml(u.name)}</td>
              <td class="os-muted">${escHtml(u.mode)}</td>
              <td>${escHtml(u.activity)}</td>
              <td class="os-muted">${escHtml(u.lastPing)}</td>
            </tr>`
          ).join("")}
        </tbody>
      </table></div>
    </div>`;
    return;
  }

  const todoItems =
    role.id === "samten"
      ? [
          { title: "Chuỗi 5 báo cáo Daily (Oshio, Linh, Hy): 2 cảnh báo · 2 theo dõi · 1 an toàn", tag: "Báo cáo ngày", tone: "hot", dest: ["ops", "daily"] },
          { title: "2 yêu cầu duyệt code (PR #62, #63) đang chờ duyệt", tag: "Cần duyệt", tone: "warn", dest: ["publish", "git"] },
          { title: "Phiếu GV-20261208-D08 cần bổ sung đối chứng số Bước 5", tag: "Phản biện", tone: "hot", dest: ["dispatch", "submit"] },
          { title: "SharePoint sáng nay có 2 dòng chính sách mới", tag: "08:30", tone: "warn", dest: ["ops", "daily"] },
        ]
      : [
          { title: `Phiếu việc đang giao cho ${role.name.split(" ")[0]}`, tag: "Đang làm", tone: "warn", dest: ["dispatch", "list"] },
          { title: "Kiểm tra đủ 8 bước trước khi nộp kết quả", tag: "Nộp bài", tone: "hot", dest: ["dispatch", "submit"] },
          { title: "Kéo dữ liệu mới đầu ngày trên nhánh làm việc", tag: "Sáng nay", tone: "ok", dest: ["publish", "git"] },
        ];

  const shortcuts = [
    { go: "reporting:all", ic: "ic-chart", char: "boar", t: "Báo cáo & Tracking", s: "14 báo cáo · 7 HTML", d: "Xem tập trung toàn bộ Dashboard Daily, BOM, PTĐT, FC và Tracking Chính sách." },
    { go: "ops:daily", ic: "ic-clock", char: "gorilla", t: "Vận hành sáng nay", s: "5 luồng Daily & Drill", d: "Kiểm tra 5 báo cáo ngày (Oshio, Linh, Hy), Drilldown MTD và SharePoint 08:30." },
    { go: "registry:poli88", ic: "ic-shield", char: "elder", t: "Poli88", s: "71 CS · 88poli ↗", d: "Mở nền tảng tra cứu/nhập chính sách Poli88 và theo dõi ánh xạ 3 tầng." },
    { go: "dispatch:submit", ic: "ic-task", char: "frog", t: "Nộp kết quả", s: "Kiểm tra 8 bước", d: "Rà soát tự động 8 bước bắt buộc trước khi gửi duyệt kết quả." },
    { go: "debate:axes", ic: "ic-shield", char: "tiger", t: "Chạy phản biện", s: "Chấm 7 tiêu chí", d: "Mở hội đồng phản biện độc lập 7 trục, quét 25 điểm hở logic." },
    { go: "forecast:fc", ic: "ic-play", char: "weasel", t: "Dự báo FC", s: "Chạy nhanh 35s", d: "Chạy nhanh kịch bản FC v24 và đối chiếu lợi nhuận 5 vùng." },
  ];

  root.innerHTML = `<div class="gh-home-grid">
    <div class="gh-home-main">
      <div class="os-quick-strip">
        ${shortcuts
          .map(
            (q, idx) => `<button class="os-quick-tile" data-go="${q.go}">
              ${morphIcon(q.ic, q.char, "qt-" + idx)}
              <div><div class="os-quick-t">${escHtml(q.t)}</div><div class="os-quick-s">${escHtml(q.s)}</div></div>
            </button>`
          )
          .join("")}
      </div>

      <div class="gh-box">
        <div class="gh-box-head">
          <div class="os-row-gap">
            <h2 class="os-h2">Cần xử lý hôm nay (${escHtml(role.name.split(" ")[0])})</h2>
            <span class="gh-count-pill">${todoItems.length}</span>
          </div>
          <button class="os-text-btn" data-go="dispatch:list">Xem tất cả phiếu →</button>
        </div>
        <div class="os-table-wrap"><table class="os-table">
          <tbody>
            ${todoItems
              .map(
                (it) => `<tr class="clickable" data-go="${it.dest[0]}:${it.dest[1]}">
                  <td><span class="os-dot ${it.tone}" style="margin-right:8px"></span>${escHtml(it.title)}</td>
                  <td class="r"><span class="os-status ${it.tone}">${escHtml(it.tag)}</span></td>
                </tr>`
              )
              .join("")}
          </tbody>
        </table></div>
      </div>
    </div>

    <aside class="gh-home-rail">
      <div class="gh-box">
        <div class="gh-box-head">
          <h2 class="os-h2">Đang chạy</h2>
          <button class="os-text-btn" id="btn-home-open-bg">Chi tiết</button>
        </div>
        <div class="gh-box-body os-bg-list">
          ${BG_TASKS_MOCK.filter((t) => t.status === "running")
            .map(
              (t) => `<div style="display:flex;flex-direction:column;gap:5px">
                <div style="display:flex;justify-content:space-between;gap:8px;font-size:12.4px">
                  <span class="os-semibold">${escHtml(t.title.split("(")[0].trim())}</span>
                  <span class="os-status warn">${t.pct}%</span>
                </div>
                <div class="os-prog"><div class="os-prog-fill" style="width:${t.pct}%"></div></div>
                <div class="os-muted" style="font-size:11.2px">${escHtml(t.stageLabel)}</div>
              </div>`
            )
            .join("")}
        </div>
      </div>

      <div class="gh-box">
        <div class="gh-box-head"><h2 class="os-h2">Cập nhật mới nhất</h2></div>
        <div class="gh-box-body">
          <div class="gh-timeline">
            ${CHANGELOG_FEED.map(
              (c) => `<div class="gh-tl-item" style="cursor:pointer" data-go="${c.dest[0]}:${c.dest[1]}">
                <span class="gh-tl-dot ${c.tone}"></span>
                <div class="gh-tl-time">${escHtml(c.time)}</div>
                <div class="gh-tl-title">${escHtml(c.title)}</div>
              </div>`
            ).join("")}
          </div>
        </div>
      </div>
    </aside>
  </div>`;

  $$("[data-go]", root).forEach((el) =>
    el.addEventListener("click", () => {
      const [m, t] = el.dataset.go.split(":");
      navigate(m, t);
    })
  );
  $("#btn-home-open-bg", root).addEventListener("click", () => {
    state.bgOpen = true;
    renderBgPanel();
  });
}

/* ==================== 1B. BÁO CÁO & TRACKING (KHỐI 10 · 12 — ONE-STOP REPORTING HUB) ==================== */
function openUnifiedReportModal(rptId) {
  const rpt = UNIFIED_REPORTS_CATALOG.find((x) => x.id === rptId);
  if (!rpt) return;
  if (rpt.dailyStreamId) return openDailyHtmlModal(rpt.dailyStreamId, 0, false);
  if (rpt.id === "namtd_7tab") return openNamtdDashboardModal(0, false);
  const pv = rpt.preview;
  if (!pv) return showToast(`Đã mở thông tin báo cáo: ${rpt.title}`);

  const html = `<div class="dl-html-viewer">
    <div class="dl-viewer-bar">
      <div class="os-row-gap" style="flex-wrap:wrap">
        <span class="os-status ${rpt.status}"><span class="os-dot ${rpt.status}"></span>${escHtml(rpt.statusLabel)}</span>
        <span class="os-semibold">${escHtml(rpt.owner)}</span>
        <span class="os-muted">· ${escHtml(rpt.cycleLabel)} · ${escHtml(rpt.updated)}</span>
      </div>
      <div class="os-row-gap">
        ${rpt.openLiveFc ? `<a class="os-btn-primary" href="${FC_LIVE_HREF}" style="text-decoration:none">${IS_STATIC_DEMO ? "Mở FC Workbench ↗" : "Mở trên FC Chạy Thật (/) ↗"}</a>` : ""}
        ${rpt.policyId ? `<a class="os-subtle-btn" href="${POLI88_PLATFORM_META.url}" target="_blank" rel="noopener noreferrer" style="text-decoration:none">Tra chính sách Poli88 ↗</a>` : ""}
        ${rpt.gvId ? `<button class="dl-gv-btn" id="btn-rpt-gv">${escHtml(rpt.gvId)} →</button>` : ""}
      </div>
    </div>
    <div class="dl-headline">${escHtml(rpt.insight)}</div>
    <div class="os-muted" style="font-size:12px">${escHtml(pv.summary)}</div>
    <div class="dl-kpi-strip">
      ${pv.kpis
        .map(
          (k) => `<div class="dl-kpi-box">
            <span class="dl-kpi-lbl">${escHtml(k.label)}</span>
            <span class="dl-kpi-val ${k.tone}">${escHtml(k.val)}</span>
            <span class="dl-kpi-sub">${escHtml(k.delta)}</span>
          </div>`
        )
        .join("")}
    </div>
    <div class="dl-bar-list">
      ${pv.bars
        .map(
          (b) => `<div class="dl-bar-row">
            <span class="os-semibold">${escHtml(b.label)}</span>
            <div class="dl-bar-track"><div class="dl-bar-fill ${b.tone}" style="width:${Math.min(100, Math.max(4, b.pct))}%"></div></div>
            <span class="os-mono os-semibold" style="text-align:right">${escHtml(b.val)}</span>
          </div>`
        )
        .join("")}
    </div>
    <div class="os-table-wrap"><table class="os-table">
      <thead><tr>${pv.head.map((h) => `<th>${escHtml(h)}</th>`).join("")}</tr></thead>
      <tbody>${pv.rows
        .map((row) => `<tr>${row.map((cell, ci) => `<td${ci === 0 ? ' class="os-semibold"' : ""}>${escHtml(cell)}</td>`).join("")}</tr>`)
        .join("")}</tbody>
    </table></div>
  </div>`;

  openModal(`Báo cáo & Tracking · ${rpt.title}`, html, true);
  $("#btn-rpt-gv", $("#os-modal-body"))?.addEventListener("click", () => {
    closeModal();
    state.selectedGvId = rpt.gvId;
    navigate("dispatch", "list");
  });
}

function renderReporting(root) {
  const tab = state.activeTabs.reporting || "all";

  if (tab === "all") {
    const q = (state.rptSearch || "").trim().toLowerCase();
    const list = UNIFIED_REPORTS_CATALOG.filter((r) => {
      if (state.rptCycleFilter !== "ALL" && r.cycle !== state.rptCycleFilter) return false;
      if (state.rptOnlyAlert && r.status === "ok") return false;
      if (q && !`${r.title} ${r.owner} ${r.insight} ${r.gvId || ""}`.toLowerCase().includes(q)) return false;
      return true;
    });

    root.innerHTML = `
      <div class="dl-toolbar">
        <div class="dl-filter-grp">
          ${[
            ["ALL", `Tất cả (${UNIFIED_REPORTS_CATALOG.length})`],
            ["daily", "Hàng ngày (5)"],
            ["monthly", "Tháng & BOM (5)"],
            ["forecast", "Dự báo & Vùng (2)"],
            ["policy", "Tracking CS (2)"],
          ]
            .map(([k, l]) => `<button class="os-chip${state.rptCycleFilter === k ? " active" : ""}" data-rcyc="${k}">${l}</button>`)
            .join("")}
          <button class="os-chip${state.rptOnlyAlert ? " active" : ""}" id="btn-rpt-alert-only">Chỉ Cảnh báo / Theo dõi</button>
        </div>
        <div class="os-row-gap">
          <input id="inp-rpt-q" class="os-input" style="width:210px" placeholder="Tìm báo cáo, chủ đề, mã GV..." value="${escHtml(state.rptSearch)}" />
          <a class="poli-cta" style="padding:5px 11px;font-size:12px" href="${POLI88_PLATFORM_META.url}" target="_blank" rel="noopener noreferrer">${ic("ic-ext", "sm")}<span>Mở Poli88</span></a>
        </div>
      </div>

      <div class="rpt-list">
        ${list
          .map(
            (r) => `<div class="rpt-item ${r.status}">
              <div class="rpt-item-main">
                <div class="dl-title-row">
                  <span class="os-status ${r.status}"><span class="os-dot ${r.status}"></span>${escHtml(r.statusLabel)}</span>
                  <span class="os-semibold" style="font-size:13.6px">${escHtml(r.title)}</span>
                  <span class="gh-count-pill">${escHtml(r.cycleLabel)}</span>
                  <span class="gh-count-pill">${escHtml(r.format)}</span>
                </div>
                <div style="font-size:12.4px;color:var(--os-ink-2)">${escHtml(r.insight)}</div>
                <div class="dl-meta-row" style="margin-top:1px">
                  <span>Phụ trách: <b>${escHtml(r.owner)}</b></span>
                  <span>· ${escHtml(r.updated)}</span>
                  ${r.gvId ? `<button class="dl-gv-btn" data-rgv="${escHtml(r.gvId)}">${escHtml(r.gvId)}</button>` : ""}
                </div>
              </div>
              <div class="os-row-gap">
                <button class="os-btn-primary" data-open-rpt="${r.id}">${r.hasHtmlDash ? "Xem Dashboard HTML" : "Xem báo cáo"}</button>
                ${r.openLiveFc ? `<a class="os-subtle-btn" href="${FC_LIVE_HREF}" style="text-decoration:none">${IS_STATIC_DEMO ? "FC Workbench ↗" : "FC Chạy Thật ↗"}</a>` : ""}
              </div>
            </div>`
          )
          .join("")}
      </div>`;

    $$("[data-rcyc]", root).forEach((b) =>
      b.addEventListener("click", () => {
        state.rptCycleFilter = b.dataset.rcyc;
        renderReporting(root);
      })
    );
    $("#btn-rpt-alert-only", root).addEventListener("click", () => {
      state.rptOnlyAlert = !state.rptOnlyAlert;
      renderReporting(root);
    });
    $("#inp-rpt-q", root).addEventListener("input", (e) => {
      state.rptSearch = e.target.value;
      renderReporting(root);
    });
    $$("[data-open-rpt]", root).forEach((b) => b.addEventListener("click", () => openUnifiedReportModal(b.dataset.openRpt)));
    $$("[data-rgv]", root).forEach((b) =>
      b.addEventListener("click", () => {
        state.selectedGvId = b.dataset.rgv;
        navigate("dispatch", "list");
      })
    );
    return;
  }

  if (tab === "dashboards") {
    const dashes = UNIFIED_REPORTS_CATALOG.filter((r) => r.hasHtmlDash);
    root.innerHTML = `
      <div class="gh-box" style="margin-bottom:12px">
        <div class="gh-box-head">
          <h2 class="os-h2">Kệ 7 Dashboard HTML Tương Tác (1 chạm mở khung rộng 1140px)</h2>
          <button class="os-subtle-btn" id="btn-dash-go-drill">Chuyển sang Drilldown ngày →</button>
        </div>
        <div class="gh-box-body">
          <div class="rpt-dash-grid">
            ${dashes
              .map(
                (d) => `<div class="rpt-dash-card ${d.status}">
                  <div style="display:flex;flex-direction:column;gap:6px">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                      <span class="os-status ${d.status}"><span class="os-dot ${d.status}"></span>${escHtml(d.statusLabel)}</span>
                      <span class="gh-count-pill">${escHtml(d.cycleLabel)} · ${escHtml(d.format)}</span>
                    </div>
                    <div class="os-semibold" style="font-size:13.8px">${escHtml(d.title)}</div>
                    <div class="os-muted" style="font-size:12.2px;line-height:1.45">${escHtml(d.insight)}</div>
                  </div>
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:8px;border-top:1px solid var(--os-border-muted)">
                    <span class="os-muted" style="font-size:11.6px">${escHtml(d.owner)} · ${escHtml(d.updated)}</span>
                    <div class="os-row-gap">
                      <button class="os-btn-primary" data-open-rpt="${d.id}">Mở Dashboard HTML</button>
                      ${d.openLiveFc ? `<a class="os-subtle-btn" href="${FC_LIVE_HREF}" style="text-decoration:none">${IS_STATIC_DEMO ? "Mở FC ↗" : "Mở / ↗"}</a>` : ""}
                    </div>
                  </div>
                </div>`
              )
              .join("")}
          </div>
        </div>
      </div>`;
    $$("[data-open-rpt]", root).forEach((b) => b.addEventListener("click", () => openUnifiedReportModal(b.dataset.openRpt)));
    $("#btn-dash-go-drill", root)?.addEventListener("click", () => navigate("ops", "drill"));
    return;
  }

  if (tab === "insights") {
    root.innerHTML = `<div class="gh-box">
      <div class="gh-box-head">
        <div>
          <h2 class="os-h2">Bản tin Điều hành 60 giây · Tổng hợp Insight &amp; Cảnh báo (Chuẩn 4 vế D-167)</h2>
          <div class="os-muted" style="font-size:11.8px">Gom tự động các phát hiện định lượng trọng yếu từ Daily, Monthly BOM, FC v24 và Tracking Chính sách</div>
        </div>
        <button class="os-btn-primary" id="btn-ai-digest">Sinh bản tóm tắt gửi lãnh đạo</button>
      </div>
      <div class="gh-box-body" style="display:flex;flex-direction:column;gap:10px">
        ${EXECUTIVE_INSIGHTS_DIGEST.map(
          (ins) => `<div class="rpt-item ${ins.level}" style="align-items:flex-start">
            <div class="rpt-item-main">
              <div class="dl-title-row">
                <span class="dl-tag ${ins.level}">${escHtml(ins.tag)}</span>
                <span class="os-semibold" style="font-size:12.6px">${escHtml(ins.source)}</span>
                ${ins.gvId ? `<button class="dl-gv-btn" data-igv="${escHtml(ins.gvId)}">${escHtml(ins.gvId)}</button>` : ""}
              </div>
              <div style="font-size:12.7px;line-height:1.5;color:var(--os-ink)">${escHtml(ins.text)}</div>
            </div>
            <div class="os-row-gap">
              <button class="os-subtle-btn" data-open-rpt="${ins.reportId}">Mở báo cáo gốc</button>
              ${ins.policyId ? `<a class="os-subtle-btn" href="${POLI88_PLATFORM_META.url}" target="_blank" rel="noopener noreferrer" style="text-decoration:none">Poli88 ↗</a>` : ""}
            </div>
          </div>`
        ).join("")}
      </div>
    </div>`;
    $$("[data-open-rpt]", root).forEach((b) => b.addEventListener("click", () => openUnifiedReportModal(b.dataset.openRpt)));
    $$("[data-igv]", root).forEach((b) =>
      b.addEventListener("click", () => {
        state.selectedGvId = b.dataset.igv;
        navigate("dispatch", "list");
      })
    );
    $("#btn-ai-digest", root)?.addEventListener("click", () => runAiTask("nhan_dinh_d167"));
    return;
  }

  // tab === "policy_track": Tracking Chính sách & Poli88
  root.innerHTML = `
    <div class="poli-hero">
      <div style="min-width:0;flex:1">
        <div class="dl-title-row">
          <span class="os-status ok"><span class="os-dot ok"></span>Nền tảng Chính sách F88</span>
          <span class="os-semibold" style="font-size:14.5px">${escHtml(POLI88_PLATFORM_META.name)}</span>
          <span class="gh-count-pill">${(state.liveEcosystem && state.liveEcosystem.policies_count) || POLI88_PLATFORM_META.registerCount} chính sách</span>
        </div>
        <div class="os-muted" style="font-size:12.4px;margin-top:4px">${escHtml(POLI88_PLATFORM_META.tagline)}</div>
      </div>
      <div class="os-row-gap">
        <a class="poli-cta" href="${POLI88_PLATFORM_META.url}" target="_blank" rel="noopener noreferrer">${ic("ic-ext", "sm")}<span>Mở Poli88 (88poli.vercel.app)</span></a>
        <button class="os-subtle-btn" id="btn-pt-go-reg">Cầu mapping Khối 3.2 →</button>
      </div>
    </div>

    <div class="gh-box">
      <div class="gh-box-head">
        <h2 class="os-h2">Đối chiếu Chính sách ban hành (Poli88) ↔ Kết quả Tracking thực tế</h2>
        <button class="dl-gv-btn" id="btn-pt-fng02">${escHtml(POLI88_PLATFORM_META.gvId)} · Cầu đồng bộ Poli88 →</button>
      </div>
      <div class="os-table-wrap"><table class="os-table">
        <thead><tr><th>Mã &amp; Chính sách</th><th>Phạm vi (Scope)</th><th>Hiệu lực</th><th>Kết quả Tracking hậu ban hành</th><th class="r">Thao tác</th></tr></thead>
        <tbody>${POLI88_PLATFORM_META.policies
          .map(
            (p) => `<tr>
              <td><div class="os-semibold">${escHtml(p.name)}</div><div class="os-mono os-muted" style="font-size:11.2px">${escHtml(p.id)} · ${escHtml(p.docNo)}</div></td>
              <td class="os-muted">${escHtml(p.scope)}</td>
              <td>${escHtml(p.effective)}</td>
              <td><span class="os-status ${p.tone}"><span class="os-dot ${p.tone}"></span>${escHtml(p.trackingStatus)}</span></td>
              <td class="r"><div class="os-row-gap" style="justify-content:flex-end">
                <button class="os-subtle-btn" data-open-rpt="${p.trackingReportId}">Xem Tracking</button>
                <a class="os-subtle-btn" href="${POLI88_PLATFORM_META.url}" target="_blank" rel="noopener noreferrer" style="text-decoration:none">Poli88 ↗</a>
              </div></td>
            </tr>`
          )
          .join("")}</tbody>
      </table></div>
    </div>`;

  $$("[data-open-rpt]", root).forEach((b) => b.addEventListener("click", () => openUnifiedReportModal(b.dataset.openRpt)));
  $("#btn-pt-go-reg", root)?.addEventListener("click", () => navigate("registry", "poli88"));
  $("#btn-pt-fng02", root)?.addEventListener("click", () => {
    state.selectedGvId = POLI88_PLATFORM_META.gvId;
    navigate("dispatch", "list");
  });
}

/* ==================== 2. VẬN HÀNH ĐỊNH KỲ (KHỐI 1 · 2 · 7) ==================== */
function renderOps(root) {
  const tab = state.activeTabs.ops || "daily";

  if (tab === "daily") {
    const cntHot = DAILY_REPORTS_CATALOG.filter((r) => r.status === "hot").length;
    const cntWarn = DAILY_REPORTS_CATALOG.filter((r) => r.status === "warn").length;
    const cntOk = DAILY_REPORTS_CATALOG.filter((r) => r.status === "ok").length;
    const filtered = DAILY_REPORTS_CATALOG.filter((r) => {
      if (state.dailyStatusFilter !== "ALL" && r.status !== state.dailyStatusFilter) return false;
      if (state.dailyOwnerFilter !== "ALL" && r.ownerCode !== state.dailyOwnerFilter) return false;
      return true;
    });

    const liveInboxCount = state.dailyLiveSources && state.dailyLiveSources.inbox_live
      ? Object.keys(state.dailyLiveSources.inbox_live).length
      : 0;

    root.innerHTML = `
      <div class="dl-toolbar">
        <div class="dl-filter-grp">
          ${[
            ["ALL", `Tất cả (${DAILY_REPORTS_CATALOG.length})`],
            ["hot", `Cảnh báo (${cntHot})`],
            ["warn", `Theo dõi (${cntWarn})`],
            ["ok", `An toàn (${cntOk})`],
          ]
            .map(([k, l]) => `<button class="os-chip${state.dailyStatusFilter === k ? " active" : ""}" data-dl-st="${k}">${l}</button>`)
            .join("")}
          <span class="gh-hsep"></span>
          ${[
            ["ALL", "Mọi phụ trách"],
            ["D", "Oshio (D)"],
            ["L", "Linh (L)"],
            ["H", "Hy (H)"],
          ]
            .map(([k, l]) => `<button class="os-chip${state.dailyOwnerFilter === k ? " active" : ""}" data-dl-ow="${k}">${l}</button>`)
            .join("")}
        </div>
        <div class="os-row-gap">
          ${liveInboxCount ? `<span class="os-status ok"><span class="os-dot ok"></span>Nạp sống ${liveInboxCount} phiếu Inbox</span>` : ""}
          <button class="os-subtle-btn" id="btn-dl-open-drill">Mở Drilldown ngày →</button>
          <button class="os-btn-primary" id="btn-dl-sync-notes">Tổng hợp Note gửi lãnh đạo</button>
        </div>
      </div>

      <div class="dl-stream-list">
        ${filtered
          .map((rep) => {
            const isOpen = state.openDailyCardId === rep.id;
            const liveInbox = getLiveInboxCard(rep.inboxKey);
            const liveStream = getLiveStreamMeta(rep.id);
            const displayHeadline = (liveInbox && liveInbox.headline) || rep.headline;
            return `<article class="dl-card ${rep.status}">
              <div class="dl-card-head">
                <div style="min-width:0;flex:1">
                  <div class="dl-title-row">
                    <span class="os-status ${rep.status}"><span class="os-dot ${rep.status}"></span>${escHtml(rep.statusLabel)}</span>
                    <span class="dl-title">${escHtml(rep.title)}</span>
                    <span class="gh-count-pill">${escHtml(rep.owner)} (${escHtml(rep.ownerCode)})</span>
                    ${liveInbox ? `<span class="os-muted" style="font-size:11.2px">· Inbox ${escHtml(liveInbox.ky)}</span>` : ""}
                  </div>
                  <div class="dl-meta-row">
                    <span>${escHtml(rep.schedule)}</span>
                    <span>·</span>
                    <span>${escHtml(rep.outlookThread)}</span>
                    ${rep.gvIds.map((gid) => `<button class="dl-gv-btn" data-open-gv="${escHtml(gid)}">${escHtml(gid)}</button>`).join("")}
                  </div>
                </div>
                <div class="dl-card-actions">
                  <button class="os-btn-primary" data-open-dash="${rep.id}">Xem Dashboard HTML</button>
                  <button class="os-subtle-btn" data-open-drill-kpi="${rep.drillKpi}">Drilldown →</button>
                  <button class="os-subtle-btn" data-toggle-dl="${rep.id}">${isOpen ? "Thu gọn ▲" : "Việc & Khung 7 khối ▾"}</button>
                </div>
              </div>

              <div class="dl-card-body">
                <div class="dl-headline">${escHtml(displayHeadline)}</div>

                <div class="dl-kpi-strip">
                  ${rep.kpis
                    .map(
                      (k) => `<div class="dl-kpi-box">
                        <span class="dl-kpi-lbl">${escHtml(k.label)}</span>
                        <span class="dl-kpi-val ${k.tone}">${escHtml(k.val)}</span>
                        <span class="dl-kpi-sub">${escHtml(k.delta)}</span>
                      </div>`
                    )
                    .join("")}
                </div>

                <div class="dl-notes-box">
                  ${rep.notes
                    .map(
                      (n) => `<div class="dl-note-item">
                        <span class="dl-tag ${n.level}">${escHtml(n.tag)}</span>
                        <span>${escHtml(n.text)}</span>
                      </div>`
                    )
                    .join("")}
                </div>

                <div class="dl-foot-row">
                  <span>Mã nguồn: <span class="os-mono">${escHtml(rep.codePath)}</span></span>
                  <span>${liveStream && liveStream.has_live_html ? `HTML trên đĩa: ${escHtml(liveStream.live_html_name)}` : rep.inRepo ? "Đã vào repo f88-agentic-risk" : "Chạy trên SharePoint (chờ đưa vào repo)"}</span>
                </div>

                ${
                  isOpen
                    ? `<div class="dl-detail-drawer">
                        <div class="os-semibold" style="font-size:12.4px">Bảng Việc cần làm trích từ Note Daily (${rep.actions.length} mục)</div>
                        <div class="os-table-wrap"><table class="os-table">
                          <thead><tr><th>Mức độ</th><th>Việc cần xử lý</th><th>Phụ trách</th><th>Số liệu neo</th></tr></thead>
                          <tbody>${rep.actions
                            .map(
                              (a) => `<tr>
                                <td><span class="dl-tag ${a.level === "CẦN XỬ LÝ" ? "hot" : a.level === "THÔNG TIN" ? "ok" : "warn"}">${escHtml(a.level)}</span></td>
                                <td>${escHtml(a.item)}</td>
                                <td class="os-muted">${escHtml(a.owner)}</td>
                                <td class="os-mono">${escHtml(a.metric)}</td>
                              </tr>`
                            )
                            .join("")}</tbody>
                        </table></div>
                        <div class="os-muted" style="font-size:11.8px"><b>Rà chuẩn daily_khung_chung.md:</b> ${escHtml(rep.frameworkCheck)}</div>
                      </div>`
                    : ""
                }
              </div>
            </article>`;
          })
          .join("")}
      </div>

      <div class="gh-box" style="margin-top:12px">
        <div class="gh-box-head">
          <div class="os-row-gap">
            <span class="os-dot warn"></span>
            <h2 class="os-h2">Quét biến động SharePoint RRTD (08:30 sáng nay · D-165)</h2>
          </div>
          <button class="os-subtle-btn" id="btn-approve-sp">Đưa 2 dòng mới vào kho tri thức</button>
        </div>
        <div class="gh-box-body os-muted" style="font-size:12.4px">
          Phát hiện <b>2 dòng chính sách mới</b> trên <span class="os-mono">Tracking Policy.xlsx</span> (gói ưu đãi Xe máy &amp; room Ô tô ĐNB) → đã sinh bản vá <span class="os-mono">_pending/policy_patch.yaml</span> chờ duyệt.
        </div>
      </div>`;

    $$("[data-dl-st]", root).forEach((b) =>
      b.addEventListener("click", () => {
        state.dailyStatusFilter = b.dataset.dlSt;
        renderOps(root);
      })
    );
    $$("[data-dl-ow]", root).forEach((b) =>
      b.addEventListener("click", () => {
        state.dailyOwnerFilter = b.dataset.dlOw;
        renderOps(root);
      })
    );
    $$("[data-open-dash]", root).forEach((b) =>
      b.addEventListener("click", () => openDailyHtmlModal(b.dataset.openDash, 0, false))
    );
    $$("[data-open-drill-kpi]", root).forEach((b) =>
      b.addEventListener("click", () => {
        state.drillKpi = b.dataset.openDrillKpi || "rfw_b0b1";
        navigate("ops", "drill");
      })
    );
    $$("[data-toggle-dl]", root).forEach((b) =>
      b.addEventListener("click", () => {
        state.openDailyCardId = state.openDailyCardId === b.dataset.toggleDl ? "" : b.dataset.toggleDl;
        renderOps(root);
      })
    );
    $$("[data-open-gv]", root).forEach((b) =>
      b.addEventListener("click", () => {
        state.selectedGvId = b.dataset.openGv;
        navigate("dispatch", "list");
      })
    );
    $("#btn-dl-open-drill", root)?.addEventListener("click", () => navigate("ops", "drill"));
    $("#btn-dl-sync-notes", root)?.addEventListener("click", () => runAiTask("daily_comment"));
    $("#btn-approve-sp", root)?.addEventListener("click", () => showToast("Đã chuyển 2 thay đổi chính sách vào hàng chờ kho tri thức."));
    return;
  }

  if (tab === "drill") {
    const kpiKey = DAILY_DRILLDOWN_DATA.kpis[state.drillKpi] ? state.drillKpi : "rfw_b0b1";
    const cur = DAILY_DRILLDOWN_DATA.kpis[kpiKey];
    const isMtd = state.drillMode === "mtd";

    const renderTreeRows = (nodes, depth = 0) => {
      let html = "";
      nodes.forEach((n) => {
        const hasKids = Array.isArray(n.children) && n.children.length > 0;
        const expanded = Boolean(state.openDrillNodes[n.id]);
        const valShow = isMtd ? n.valMtd : n.valClosed;
        const rSign = n.rateBps > 0 ? `+${n.rateBps}` : String(n.rateBps);
        const mSign = n.mixBps > 0 ? `+${n.mixBps}` : String(n.mixBps);
        html += `<div class="dd-tree-row">
          <div style="padding-left:${depth * 18}px;min-width:0">
            <button class="dd-node-btn" ${hasKids ? `data-dd-node="${n.id}"` : ""}>
              <span class="os-muted" style="width:12px;display:inline-block">${hasKids ? (expanded ? "▾" : "▸") : "•"}</span>
              <span>${escHtml(n.label)}</span>
            </button>
            <div class="os-muted" style="font-size:11px;padding-left:18px">${escHtml(n.dim)} · Tỷ trọng ${escHtml(n.share)}</div>
          </div>
          <div class="os-mono os-semibold">${escHtml(valShow)}</div>
          <div class="os-mono ${n.quadTone === "hot" ? "dl-kpi-val hot" : n.quadTone === "warn" ? "dl-kpi-val warn" : "dl-kpi-val ok"}" style="font-size:12.2px">${escHtml(n.delta)}</div>
          <div class="dd-rm-pills">
            <span class="dd-rm-pill">Rate ${rSign}</span>
            <span class="dd-rm-pill">Mix ${mSign}</span>
          </div>
          <div><span class="dd-quad ${n.quadTone}">${escHtml(n.quad)}</span></div>
        </div>`;
        if (hasKids && expanded) {
          html += renderTreeRows(n.children, depth + 1);
        }
      });
      return html;
    };

    root.innerHTML = `
      <div class="dl-toolbar">
        <div class="dl-filter-grp">
          ${Object.entries(DAILY_DRILLDOWN_DATA.kpis)
            .map(([k, v]) => `<button class="os-chip${kpiKey === k ? " active" : ""}" data-dd-kpi="${k}">${escHtml(v.label)}</button>`)
            .join("")}
          <span class="gh-hsep"></span>
          <button class="os-chip${isMtd ? " active" : ""}" data-dd-mode="mtd">MTD đến D-1</button>
          <button class="os-chip${!isMtd ? " active" : ""}" data-dd-mode="closed">Tháng đóng (Closed)</button>
        </div>
        <div class="os-row-gap">
          <button class="os-btn-primary" id="btn-open-namtd-7tab">Mở Dashboard 7 Tab (namtd.jr)</button>
          <button class="os-subtle-btn" id="btn-dd-ai">Chẩn đoán AI 8 pha</button>
        </div>
      </div>

      <div class="dl-kpi-strip" style="margin-bottom:12px">
        <div class="dl-kpi-box">
          <span class="dl-kpi-lbl">${escHtml(cur.label)} (${isMtd ? "MTD" : "Closed"})</span>
          <span class="dl-kpi-val ${cur.deltaDir}">${escHtml(isMtd ? cur.mtd : cur.closed)}</span>
          <span class="dl-kpi-sub">Biến động: ${escHtml(isMtd ? cur.deltaMtd : cur.deltaClosed)} so cùng kỳ</span>
        </div>
        <div class="dl-kpi-box">
          <span class="dl-kpi-lbl">Hiệu ứng Rủi ro thuần (Rate)</span>
          <span class="dl-kpi-val ok">${escHtml(cur.rateTotal)}</span>
          <span class="dl-kpi-sub">Khớp Rate + Mix = Δ cha</span>
        </div>
        <div class="dl-kpi-box">
          <span class="dl-kpi-lbl">Hiệu ứng Cơ cấu (Mix)</span>
          <span class="dl-kpi-val ok">${escHtml(cur.mixTotal)}</span>
          <span class="dl-kpi-sub">Tách theo b04_lib.decompose</span>
        </div>
        <div class="dl-kpi-box">
          <span class="dl-kpi-lbl">Đối soát PARAMS workbook D</span>
          <span class="dl-kpi-val ok">Lệch ${escHtml(cur.reconcileDiff)}</span>
          <span class="dl-kpi-sub">Kỳ ${escHtml(DAILY_DRILLDOWN_DATA.meta.asOfDate)}</span>
        </div>
      </div>

      <div class="dd-grid">
        <div class="gh-box">
          <div class="gh-box-head">
            <h2 class="os-h2">Cây phân rã nguyên nhân đa chiều (Rate × Mix &amp; Góc phần tư KD × RR)</h2>
            <span class="os-muted">Bấm từng nhánh để mở rộng</span>
          </div>
          <div class="dd-tree-row head">
            <div>Nhánh phân rã (Chiều × Tỷ trọng)</div>
            <div>Giá trị</div>
            <div>Δ M-1</div>
            <div>Tách Rate / Mix</div>
            <div>Góc KD × RR</div>
          </div>
          <div>${renderTreeRows(cur.nodes, 0)}</div>
        </div>

        <aside style="display:flex;flex-direction:column;gap:12px">
          <div class="gh-box">
            <div class="gh-box-head">
              <h2 class="os-h2">Điểm nóng chéo 2 chiều (Hotspots)</h2>
              <span class="gh-count-pill">${DAILY_DRILLDOWN_DATA.hotspots2D.length}</span>
            </div>
            <div class="gh-box-body" style="display:flex;flex-direction:column;gap:9px">
              ${DAILY_DRILLDOWN_DATA.hotspots2D
                .map(
                  (h) => `<div style="padding:8px 10px;border:1px solid var(--os-border-muted);border-radius:6px;background:var(--os-surface-2);display:flex;flex-direction:column;gap:4px">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                      <span class="os-semibold" style="font-size:12.4px">${escHtml(h.pair)}</span>
                      <span class="dd-quad ${h.tone}">${escHtml(h.quad)}</span>
                    </div>
                    <div class="os-mono" style="font-size:11.6px;color:var(--os-ink-2)">${escHtml(h.metric)}</div>
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:2px">
                      <span class="os-muted" style="font-size:11.4px">${escHtml(h.impact)}</span>
                      <button class="dl-gv-btn" data-dd-gv="${escHtml(h.gvId)}">${escHtml(h.gvId)} →</button>
                    </div>
                  </div>`
                )
                .join("")}
            </div>
          </div>

          <div class="gh-box">
            <div class="gh-box-head"><h2 class="os-h2">Cầu nối Engine: agentic × namtd.jr</h2></div>
            <div class="gh-box-body" style="display:flex;flex-direction:column;gap:7px;font-size:12px">
              <div><b>1. Chuẩn số HĐCC (f88-agentic-risk):</b> <span class="os-muted">${escHtml(DAILY_DRILLDOWN_DATA.meta.agenticEngine)}</span></div>
              <div><b>2. Trình duyệt 7 Tab (namtd.jr):</b> <span class="os-muted">${escHtml(DAILY_DRILLDOWN_DATA.meta.namtdEngine)}</span></div>
              <div><b>3. Đóng gói Brief cho AI:</b> <span class="os-muted">Tự nén <span class="os-mono">brief_input.md</span> (~20KB) cho Agent Jamyang viết nhận định daily không tự tính lại.</span></div>
            </div>
          </div>
        </aside>
      </div>`;

    $$("[data-dd-kpi]", root).forEach((b) =>
      b.addEventListener("click", () => {
        state.drillKpi = b.dataset.ddKpi;
        renderOps(root);
      })
    );
    $$("[data-dd-mode]", root).forEach((b) =>
      b.addEventListener("click", () => {
        state.drillMode = b.dataset.ddMode;
        renderOps(root);
      })
    );
    $$("[data-dd-node]", root).forEach((b) =>
      b.addEventListener("click", () => {
        const nid = b.dataset.ddNode;
        state.openDrillNodes[nid] = !state.openDrillNodes[nid];
        renderOps(root);
      })
    );
    $$("[data-dd-gv]", root).forEach((b) =>
      b.addEventListener("click", () => {
        state.selectedGvId = b.dataset.ddGv;
        navigate("dispatch", "list");
      })
    );
    $("#btn-open-namtd-7tab", root)?.addEventListener("click", () => openNamtdDashboardModal(0, false));
    $("#btn-dd-ai", root)?.addEventListener("click", () => runAiTask("phan_tich_8pha"));
    return;
  }

  if (tab === "monthly") {
    const phases = [
      { id: 1, name: "Chặng 1 · Kéo DWH & Xuất dữ liệu nguồn (M00–M06)", items: MONTHLY_STEPS.filter((x) => x.phase === 1) },
      { id: 2, name: "Chặng 2 · Báo cáo PBI, Hạng PGD & Kiểm mapping (M07–M14)", items: MONTHLY_STEPS.filter((x) => x.phase === 2) },
      { id: 3, name: "Chặng 3 · Dựng kho tháng, Phân tích & Lịch sử chỉ số (M15–M20)", items: MONTHLY_STEPS.filter((x) => x.phase === 3) },
    ];
    root.innerHTML = `<div class="gh-box">
      <div class="gh-box-head">
        <h2 class="os-h2">Chuỗi dữ liệu đầu tháng · Kỳ 11/2026</h2>
        <div class="os-row-gap">
          <button class="os-subtle-btn" id="btn-m-gaps">Kiểm tra thiếu mapping</button>
          <button class="os-btn-primary" id="btn-m-mail">Bật gửi tiến độ 10 phút</button>
        </div>
      </div>
      <div class="gh-box-body os-acc-list">
        ${phases
          .map((ph) => {
            const open = state.openMonthlyPhase === ph.id;
            const done = ph.items.filter((i) => i.trang_thai === "xong" || i.trang_thai === "bo_qua").length;
            const running = ph.items.some((i) => i.trang_thai === "dang_chay");
            return `<div class="os-acc">
              <button class="os-acc-head" data-m-phase="${ph.id}">
                <span class="os-semibold">${escHtml(ph.name)}</span>
                <span class="os-row-gap">
                  <span class="os-status ${running ? "warn" : "ok"}"><span class="os-dot ${running ? "warn" : "ok"}"></span>${running ? "Đang chạy M18 (78%)" : `Hoàn tất ${done}/${ph.items.length}`}</span>
                  <span class="os-muted">${open ? "▲" : "▾"}</span>
                </span>
              </button>
              ${
                open
                  ? `<div class="os-acc-body" style="padding:0">
                      <div class="os-table-wrap"><table class="os-table">
                        <thead><tr><th>Mã</th><th>Công việc</th><th>Phụ trách</th><th>Trạng thái</th><th class="r">Thao tác</th></tr></thead>
                        <tbody>${ph.items
                          .map(
                            (m) => `<tr>
                              <td class="os-semibold os-mono">${m.ma}</td>
                              <td>${escHtml(m.viec)}<div class="os-muted" style="font-size:11.4px">${escHtml(m.ghi_chu)}</div></td>
                              <td class="os-muted">${escHtml(m.nguoi)}</td>
                              <td><span class="os-status ${m.trang_thai === "xong" ? "ok" : m.trang_thai === "dang_chay" ? "warn" : "muted"}"><span class="os-dot ${m.trang_thai === "xong" ? "ok" : m.trang_thai === "dang_chay" ? "warn" : "muted"}"></span>${escHtml(m.luc)}</span></td>
                              <td class="r"><button class="os-subtle-btn" data-run-m="${m.ma}">Chạy</button></td>
                            </tr>`
                          )
                          .join("")}</tbody>
                      </table></div>
                    </div>`
                  : ""
              }
            </div>`;
          })
          .join("")}
      </div>
    </div>`;

    $$("[data-m-phase]", root).forEach((b) =>
      b.addEventListener("click", () => {
        const id = Number(b.dataset.mPhase);
        state.openMonthlyPhase = state.openMonthlyPhase === id ? 0 : id;
        renderOps(root);
      })
    );
    $$("[data-run-m]", root).forEach((b) =>
      b.addEventListener("click", () => {
        const st = MONTHLY_STEPS.find((x) => x.ma === b.dataset.runM);
        if (st) {
          st.trang_thai = "xong";
          st.luc = "Vừa xong";
        }
        state.sceneOpen = true;
        renderSceneDrawer("monthly_cauldron", { birdFlight: true, birdTag: `${b.dataset.runM} xong` });
        renderOps(root);
        showToast(`Đã chạy xong bước ${b.dataset.runM}.`);
      })
    );
    $("#btn-m-gaps", root).addEventListener("click", () => showToast("Kiểm tra mapping: Đạt 100%, không thiếu khóa dữ liệu."));
    $("#btn-m-mail", root).addEventListener("click", () => {
      state.sceneOpen = true;
      renderSceneDrawer("monthly_cauldron", { birdFlight: true, birdTag: "Gửi tiến độ 10p" });
      showToast("Đã bật thông báo tiến độ tự động qua Outlook mỗi 10 phút.");
    });
    return;
  }

  root.innerHTML = `<div class="os-grid-2">
    <div class="gh-box">
      <div class="gh-box-head"><h2 class="os-h2">Lịch đồng bộ tự động (4 phiên/ngày)</h2></div>
      <div class="os-table-wrap"><table class="os-table">
        <thead><tr><th>Tác vụ</th><th>Gần nhất</th><th>Trạng thái</th><th class="r">Chạy</th></tr></thead>
        <tbody>${SYNC_JOBS.map(
          (j) => `<tr>
            <td class="os-semibold">${escHtml(j.id)}<div class="os-muted" style="font-size:11.4px">${escHtml(j.dir)}</div></td>
            <td class="os-muted">${escHtml(j.lastRun)}</td>
            <td><span class="os-status ${j.status === "xong" ? "ok" : "warn"}"><span class="os-dot ${j.status === "xong" ? "ok" : "warn"}"></span>${j.status === "xong" ? "Ổn định" : "Có mới"}</span></td>
            <td class="r"><button class="os-subtle-btn" data-sync="${j.id}">Chạy</button></td>
          </tr>`
        ).join("")}</tbody>
      </table></div>
    </div>
    <div class="gh-box">
      <div class="gh-box-head"><h2 class="os-h2">Kho dữ liệu &amp; Nguồn tính sẵn (Khối 1–2)</h2></div>
      <div class="os-table-wrap"><table class="os-table">
        <thead><tr><th>Thành phần</th><th>Quy mô</th><th>Ghi chú</th></tr></thead>
        <tbody>${DATA_STORES_B1_B2.map(
          (s) => `<tr><td class="os-semibold">${escHtml(s.name)}</td><td class="os-status ok">${escHtml(s.ver)}</td><td class="os-muted">${escHtml(s.note)}</td></tr>`
        ).join("")}</tbody>
      </table></div>
    </div>
  </div>`;
  $$("[data-sync]", root).forEach((b) => b.addEventListener("click", () => showToast(`Đã kích hoạt đồng bộ "${b.dataset.sync}".`)));
}

/* ==================== 3. DANH MỤC CHUẨN (KHỐI 3 · 6) ==================== */
function renderRegistry(root) {
  const tab = state.activeTabs.registry || "metrics";

  if (tab === "metrics") {
    const rows = METRICS_CATALOG.filter((m) => {
      if (state.metricFilter !== "ALL" && m.status !== state.metricFilter) return false;
      if (state.metricSearch && !(m.id + " " + m.group).toLowerCase().includes(state.metricSearch.toLowerCase())) return false;
      return true;
    });
    root.innerHTML = `<div class="gh-box">
      <div class="gh-box-head">
        <div class="os-row-gap">
          <input id="inp-m-q" class="os-input" style="width:200px" placeholder="Lọc mã chỉ số..." value="${escHtml(state.metricSearch)}" />
          ${[["ALL", "Tất cả (139)"], ["active", "Chính thức (18)"], ["draft", "Khám phá (105)"], ["deprecated", "Đã thay (16)"]]
            .map(([k, l]) => `<button class="os-chip${state.metricFilter === k ? " active" : ""}" data-mf="${k}">${l}</button>`)
            .join("")}
        </div>
        <button class="os-subtle-btn" id="btn-eval-32">Kiểm chuẩn 32 câu hỏi</button>
      </div>
      <div class="os-table-wrap"><table class="os-table">
        <thead><tr><th>Mã chỉ số</th><th>Trạng thái</th><th>Nguồn lấy ưu tiên</th><th>Công thức</th></tr></thead>
        <tbody>${rows
          .map(
            (m) => `<tr>
              <td class="os-semibold os-mono">${escHtml(m.id)}@${m.ver}</td>
              <td><span class="os-status ${m.status === "active" ? "ok" : m.status === "draft" ? "warn" : "hot"}"><span class="os-dot ${m.status === "active" ? "ok" : m.status === "draft" ? "warn" : "hot"}"></span>${m.status === "active" ? "Chính thức" : m.status === "draft" ? "Khám phá" : "Đã thay"}</span></td>
              <td>${escHtml(m.shortcut)}</td>
              <td class="os-muted os-mono">${escHtml(m.formula)}</td>
            </tr>`
          )
          .join("")}</tbody>
      </table></div>
    </div>`;
    $("#inp-m-q", root).addEventListener("input", (e) => {
      state.metricSearch = e.target.value;
      renderRegistry(root);
    });
    $$("[data-mf]", root).forEach((b) =>
      b.addEventListener("click", () => {
        state.metricFilter = b.dataset.mf;
        renderRegistry(root);
      })
    );
    $("#btn-eval-32", root).addEventListener("click", () => showToast("Kiểm chuẩn tự động: Đạt 32/32 câu hỏi (100%)."));
    return;
  }

  if (tab === "mappings") {
    root.innerHTML = `<div class="gh-box">
      <div class="gh-box-head"><h2 class="os-h2">Bảng phân nhóm &amp; đối chiếu (3.2 Mapping)</h2></div>
      <div class="os-table-wrap"><table class="os-table">
        <thead><tr><th>Bảng phân nhóm</th><th>Phiên bản</th><th>Phạm vi</th><th>Ghi chú</th></tr></thead>
        <tbody>${MAPPINGS_B32.map(
          (m) => `<tr><td class="os-semibold">${escHtml(m.name)}</td><td class="os-mono">${m.ver}</td><td>${escHtml(m.scope)}</td><td class="os-muted">${escHtml(m.note)}</td></tr>`
        ).join("")}</tbody>
      </table></div>
    </div>`;
    return;
  }

  if (tab === "kvrr") {
    root.innerHTML = `<div class="gh-box">
      <div class="gh-box-head"><h2 class="os-h2">Khẩu vị rủi ro &amp; Hạn mức (3.3)</h2><span class="os-muted">Kỳ so sánh 11/2026</span></div>
      <div class="os-table-wrap"><table class="os-table">
        <thead><tr><th>Chỉ tiêu giám sát</th><th class="r">Thực tế</th><th class="r">Ngưỡng chuẩn</th><th>Trạng thái</th><th>Nhận xét</th></tr></thead>
        <tbody>${KVRR_B33.map(
          (k) => `<tr>
            <td class="os-semibold">${escHtml(k.target)}</td>
            <td class="r os-semibold">${k.actual}</td>
            <td class="r os-muted">${k.limit}</td>
            <td><span class="os-status ${k.state}"><span class="os-dot ${k.state}"></span>${k.state === "ok" ? "Trong ngưỡng" : k.state === "warn" ? "Theo dõi" : "Vượt ngưỡng"}</span></td>
            <td class="os-muted">${escHtml(k.note)}</td>
          </tr>`
        ).join("")}</tbody>
      </table></div>
    </div>`;
    return;
  }

  if (tab === "poli88") {
    const pq = (state.poliSearch || "").trim().toLowerCase();
    const rows = POLI88_PLATFORM_META.policies.filter(
      (p) => !pq || `${p.id} ${p.name} ${p.docNo} ${p.scope}`.toLowerCase().includes(pq)
    );
    const livePolCnt = (state.liveEcosystem && state.liveEcosystem.policies_count) || POLI88_PLATFORM_META.registerCount;
    root.innerHTML = `
      <div class="poli-hero">
        <div style="min-width:0;flex:1">
          <div class="dl-title-row">
            <span class="os-status ok"><span class="os-dot ok"></span>Trạm gốc Chính sách · Khối 3.2 &amp; 14</span>
            <span class="os-semibold" style="font-size:14.5px">Nền tảng Poli88 (88poli.vercel.app)</span>
            <span class="gh-count-pill">${livePolCnt} chính sách trong sổ</span>
          </div>
          <div class="os-muted" style="font-size:12.4px;margin-top:4px">${escHtml(POLI88_PLATFORM_META.tagline)}</div>
          <div class="os-muted" style="font-size:11.6px;margin-top:3px">${escHtml(POLI88_PLATFORM_META.syncRule)}</div>
        </div>
        <div class="os-row-gap">
          <a class="poli-cta" href="${POLI88_PLATFORM_META.url}" target="_blank" rel="noopener noreferrer">${ic("ic-ext", "sm")}<span>Mở Poli88 để Tra cứu / Nhập liệu</span></a>
          <button class="os-subtle-btn" id="btn-poli-fng02">Mở phiếu ${escHtml(POLI88_PLATFORM_META.gvId)} →</button>
        </div>
      </div>

      <div class="gh-box" style="margin-bottom:12px">
        <div class="gh-box-head">
          <h2 class="os-h2">Cầu ánh xạ 3 tầng LOAN_CODE × Chính sách Poli88 (Khối 3.2 · GV-20261217-FNG02)</h2>
          <span class="os-muted">${escHtml(POLI88_PLATFORM_META.owner)}</span>
        </div>
        <div class="os-table-wrap"><table class="os-table">
          <thead><tr><th>Tầng ánh xạ</th><th>Khóa nguồn DWH / Agentic</th><th>Khóa đích Poli88</th><th>Trạng thái triển khai</th></tr></thead>
          <tbody>${POLI88_PLATFORM_META.mappingLayers
            .map(
              (l) => `<tr>
                <td class="os-semibold">${escHtml(l.step)}</td>
                <td class="os-mono os-muted">${escHtml(l.source)}</td>
                <td>${escHtml(l.target)}</td>
                <td><span class="os-status ${l.tone}"><span class="os-dot ${l.tone}"></span>${escHtml(l.status)}</span></td>
              </tr>`
            )
            .join("")}</tbody>
        </table></div>
      </div>

      <div class="gh-box">
        <div class="gh-box-head">
          <div class="os-row-gap">
            <h2 class="os-h2">Sổ Chính sách trọng điểm (policy_register.yaml)</h2>
            <input id="inp-poli-q" class="os-input" style="width:220px" placeholder="Lọc mã QĐ, sản phẩm, phạm vi..." value="${escHtml(state.poliSearch)}" />
          </div>
          <button class="os-subtle-btn" id="btn-poli-track">Xem Tracking Chính sách →</button>
        </div>
        <div class="os-table-wrap"><table class="os-table">
          <thead><tr><th>Mã</th><th>Chính sách &amp; Văn bản</th><th>Phạm vi (Scope)</th><th>Hiệu lực</th><th class="r">Mở nhanh</th></tr></thead>
          <tbody>${rows
            .map(
              (p) => `<tr>
                <td class="os-mono os-semibold">${escHtml(p.id)}</td>
                <td><div class="os-semibold">${escHtml(p.name)}</div><div class="os-muted" style="font-size:11.4px">${escHtml(p.docNo)}</div></td>
                <td class="os-muted">${escHtml(p.scope)}</td>
                <td><span class="os-status ${p.tone}"><span class="os-dot ${p.tone}"></span>${escHtml(p.effective)}</span></td>
                <td class="r"><div class="os-row-gap" style="justify-content:flex-end">
                  <button class="os-subtle-btn" data-poli-rpt="${p.trackingReportId}">Tracking</button>
                  <a class="os-subtle-btn" href="${POLI88_PLATFORM_META.url}" target="_blank" rel="noopener noreferrer" style="text-decoration:none">Poli88 ↗</a>
                </div></td>
              </tr>`
            )
            .join("")}</tbody>
        </table></div>
      </div>`;

    $("#inp-poli-q", root)?.addEventListener("input", (e) => {
      state.poliSearch = e.target.value;
      renderRegistry(root);
    });
    $("#btn-poli-fng02", root)?.addEventListener("click", () => {
      state.selectedGvId = POLI88_PLATFORM_META.gvId;
      navigate("dispatch", "list");
    });
    $("#btn-poli-track", root)?.addEventListener("click", () => navigate("reporting", "policy_track"));
    $$("[data-poli-rpt]", root).forEach((b) => b.addEventListener("click", () => openUnifiedReportModal(b.dataset.poliRpt)));
    return;
  }

  root.innerHTML = `<div class="gh-box">
    <div class="gh-box-head"><h2 class="os-h2">Tra cứu nhanh số liệu chuẩn (Khối 6)</h2></div>
    <div class="gh-box-body">
      <div class="os-grid-3" style="margin-bottom:14px">
        <label class="os-field"><span>Chọn chỉ số</span>
          <select id="q-metric" class="os-input">
            <option value="rfw_b0b1_rate">Tỷ lệ chuyển nhóm RFW B0→B1</option>
            <option value="gn_cnt_hdcc">Số lượng HĐCC giải ngân</option>
            <option value="dpd30_mob3">Tỷ lệ quá hạn 30+ tại MOB3</option>
          </select>
        </label>
        <label class="os-field"><span>Tách theo chiều</span>
          <select id="q-dim" class="os-input">
            <option value="area">Vùng kinh doanh</option>
            <option value="cus_new_old">Khách hàng Mới / Cũ</option>
            <option value="asset_type">Xe máy / Ô tô</option>
          </select>
        </label>
        <div class="os-field"><span>Thực thi</span><button class="os-btn-primary" id="btn-run-b06" style="justify-content:center">Tra số liệu ngay</button></div>
      </div>
      ${
        state.queryRan
          ? `<div style="padding:12px 14px;border-radius:6px;border:1px solid var(--os-border);background:var(--os-accent-soft);color:var(--os-accent);font-weight:500">
              Kết quả kỳ 11/2026 (lấy từ kho tính sẵn M18): Toàn danh mục <b>3,18%</b> (-14 bps so tháng trước) · Tốt nhất: Miền Bắc <b>2,74%</b> · Cao nhất: Tây Nam Bộ 2 <b>3,92%</b>.
            </div>`
          : `<div class="os-muted">Chọn chỉ số và chiều phân tách rồi bấm "Tra số liệu ngay" để lấy số thống nhất từ nguồn chuẩn.</div>`
      }
    </div>
  </div>`;
  $("#btn-run-b06", root).addEventListener("click", () => {
    state.queryRan = true;
    renderRegistry(root);
    showToast("Đã lấy số liệu từ nguồn chuẩn kỳ 11/2026.");
  });
}

/* ==================== 4. DỰ BÁO & PNL (KHỐI 4 · 5) ==================== */
function renderForecast(root) {
  const tab = state.activeTabs.forecast || "fc";

  if (tab === "fc") {
    const sel = FC_RUNS_KH5.find((r) => r.id === state.fcSelectedRun) || FC_RUNS_KH5[0];
    root.innerHTML = `<div class="gh-box">
      <div class="gh-box-head">
        <h2 class="os-h2">Bản chạy Dự báo Danh mục (FC · Khối 5)</h2>
        <div class="os-row-gap">
          <button class="os-subtle-btn" id="btn-fc-replay">Chạy nhanh Replay 35s</button>
          <a href="${FC_LIVE_HREF}" class="os-btn-primary" style="text-decoration:none">${IS_STATIC_DEMO ? "Mở FC Workbench đầy đủ ↗" : "Mở màn hình FC đầy đủ ↗"}</a>
        </div>
      </div>
      <div class="os-table-wrap"><table class="os-table">
        <thead><tr><th>Bản chạy</th><th>Mục đích</th><th class="r">Giải ngân 2027</th><th class="r">Dư nợ B0</th><th class="r">New WO</th><th class="r">RFW</th><th>Kiểm chuẩn</th></tr></thead>
        <tbody>${FC_RUNS_KH5.map(
          (r) => `<tr class="clickable" data-pick-fc="${r.id}" style="${r.id === sel.id ? "background:var(--os-accent-soft)" : ""}">
            <td class="os-semibold os-mono">${escHtml(r.id.slice(-18))}</td>
            <td>${escHtml(r.tag)}</td>
            <td class="r">${r.gn} tỷ</td>
            <td class="r">${r.dpd0} tỷ</td>
            <td class="r os-semibold">${r.newWo} tỷ</td>
            <td class="r">${r.rfw}</td>
            <td><span class="os-status ok"><span class="os-dot ok"></span>14/14 đạt</span></td>
          </tr>`
        ).join("")}</tbody>
      </table></div>
    </div>`;
    $$("[data-pick-fc]", root).forEach((tr) =>
      tr.addEventListener("click", () => {
        state.fcSelectedRun = tr.dataset.pickFc;
        renderForecast(root);
      })
    );
    $("#btn-fc-replay", root).addEventListener("click", () => {
      state.sceneOpen = true;
      renderSceneDrawer("fc_pilgrimage");
      showToast(`Đã chạy mô phỏng Replay 35s từ bản ${sel.id.slice(-10)}.`);
    });
    return;
  }

  if (tab === "pnl") {
    root.innerHTML = `<div class="gh-box">
      <div class="gh-box-head"><h2 class="os-h2">Lợi nhuận vòng đời theo 5 vùng (PnL)</h2><span class="os-muted">Nối đường rủi ro từ bản FC b5 · Thu hồi riêng từng vùng</span></div>
      <div class="os-table-wrap"><table class="os-table">
        <thead><tr><th>Vùng kinh doanh</th><th class="r">Giải ngân 2027</th><th class="r">%WO vòng đời</th><th class="r">%Thu hồi</th><th class="r">RAcV</th><th class="r">%PBT/Tháng</th></tr></thead>
        <tbody>${PNL_5_REGIONS.map(
          (p) => `<tr>
            <td class="os-semibold">${escHtml(p.region)}</td>
            <td class="r">${p.gn}</td>
            <td class="r">${p.woLife}</td>
            <td class="r">${p.recov}</td>
            <td class="r">${p.racv}</td>
            <td class="r"><span class="os-status ${p.badge === "pine" ? "ok" : p.badge === "ochre" ? "warn" : "hot"}">${p.pbt}</span></td>
          </tr>`
        ).join("")}</tbody>
      </table></div>
    </div>`;
    return;
  }

  root.innerHTML = `<div class="gh-box">
    <div class="gh-box-head"><h2 class="os-h2">Phân tích vùng &amp; Chính sách (Khối 4)</h2></div>
    <div class="os-table-wrap"><table class="os-table">
      <thead><tr><th>Chuyên đề phân tích</th><th>Kỳ</th><th>Kết luận chính</th><th>Trạng thái</th></tr></thead>
      <tbody>${POLICY_TOPICS_B4.map(
        (t) => `<tr><td class="os-semibold">${escHtml(t.title)}</td><td class="os-muted">${t.period}</td><td>${escHtml(t.result)}</td><td><span class="os-status ${t.status}"><span class="os-dot ${t.status}"></span>${t.status === "ok" ? "Đã chốt" : "Đang trao đổi"}</span></td></tr>`
      ).join("")}</tbody>
    </table></div>
  </div>`;
}

/* ==================== 5. GIAO VIỆC (KHỐI 8 · 12) ==================== */
function renderDispatch(root) {
  const tab = state.activeTabs.dispatch || "list";
  const role = getRole();
  const selGv = state.gvList.find((g) => g.id === state.selectedGvId) || state.gvList[0];

  if (tab === "list") {
    const statusMap = {
      mo: ["Mới giao", "muted"],
      dang_lam: ["Đang làm", "warn"],
      phan_bien: ["Đang phản biện", "warn"],
      nop: ["Chờ duyệt", "hot"],
      xong: ["Hoàn tất", "ok"],
    };
    const items = state.gvFilterMine ? state.gvList.filter((g) => g.ownerId === role.id) : state.gvList;
    root.innerHTML = `<div class="gh-box">
      <div class="gh-box-head">
        <div class="os-row-gap">
          <h2 class="os-h2">Danh sách phiếu việc</h2>
          <span class="gh-count-pill">${items.length}</span>
          <button class="os-chip${!state.gvFilterMine ? " active" : ""}" id="btn-gv-all">Cả đội</button>
          <button class="os-chip${state.gvFilterMine ? " active" : ""}" id="btn-gv-mine">Việc của ${escHtml(role.name.split(" ")[0])}</button>
        </div>
        <button class="os-btn-primary" id="btn-gv-new-jump">${ic("ic-plus", "sm")}<span>Giao việc mới</span></button>
      </div>
      <div class="os-table-wrap"><table class="os-table">
        <thead><tr><th>Mã phiếu</th><th>Nội dung công việc</th><th>Phụ trách</th><th>Hạn</th><th>Trạng thái</th></tr></thead>
        <tbody>${items
          .map((g) => {
            const [lbl, tone] = statusMap[g.status] || ["Đang làm", "muted"];
            const open = g.id === selGv.id;
            return `<tr class="clickable" data-pick-gv="${g.id}" style="${open ? "background:var(--os-surface-2)" : ""}">
              <td class="os-semibold os-mono">${escHtml(g.id)}</td>
              <td>${escHtml(g.title)}</td>
              <td>${escHtml(g.owner)}</td>
              <td class="os-muted">${escHtml(g.due)}</td>
              <td><span class="os-status ${tone}"><span class="os-dot ${tone}"></span>${lbl}</span></td>
            </tr>
            ${
              open
                ? `<tr><td colspan="5" style="background:var(--os-surface-2);padding:12px 16px">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
                      <div>
                        <div style="margin-bottom:4px"><b>Mục tiêu:</b> ${escHtml(g.goal)}</div>
                        <div class="os-muted">Chỉ số gắn kèm: ${g.metrics.join(", ")} · Nhánh: ${escHtml(g.branch)}</div>
                      </div>
                      <div class="os-row-gap">
                        <button class="os-subtle-btn" id="btn-go-debate">Sang Phản biện</button>
                        <button class="os-btn-primary" id="btn-go-submit">Mở bước Nộp kết quả</button>
                      </div>
                    </div>
                  </td></tr>`
                : ""
            }`;
          })
          .join("")}</tbody>
      </table></div>
    </div>`;

    $("#btn-gv-all", root).addEventListener("click", () => { state.gvFilterMine = false; renderDispatch(root); });
    $("#btn-gv-mine", root).addEventListener("click", () => { state.gvFilterMine = true; renderDispatch(root); });
    $("#btn-gv-new-jump", root).addEventListener("click", () => navigate("dispatch", "create"));
    $$("[data-pick-gv]", root).forEach((tr) =>
      tr.addEventListener("click", () => {
        state.selectedGvId = state.selectedGvId === tr.dataset.pickGv ? "" : tr.dataset.pickGv;
        renderDispatch(root);
      })
    );
    $("#btn-go-debate", root)?.addEventListener("click", () => navigate("debate", "axes"));
    $("#btn-go-submit", root)?.addEventListener("click", () => navigate("dispatch", "submit"));
    return;
  }

  if (tab === "create") {
    root.innerHTML = `<div class="gh-box">
      <div class="gh-box-head"><h2 class="os-h2">Tạo &amp; Giao phiếu việc mới</h2></div>
      <div class="gh-box-body">
        <div class="os-grid-2" style="margin-bottom:12px">
          <label class="os-field"><span>Người nhận việc</span>
            <select id="gv-owner" class="os-input">
              <option value="oshio">Oshio (Dữ liệu &amp; Đối tác)</option>
              <option value="linh" selected>Linh (Chính sách &amp; Dự báo)</option>
              <option value="hy">Hy (Báo cáo &amp; Đối tác PTĐT)</option>
              <option value="vien">Viên (Kiểm định &amp; Vận hành sổ)</option>
            </select>
          </label>
          <label class="os-field"><span>Hạn hoàn thành</span><input id="gv-due" class="os-input" value="26/12/2026" /></label>
        </div>
        <label class="os-field" style="margin-bottom:12px"><span>Tên công việc</span><input id="gv-title" class="os-input" value="Thẩm định gói ưu đãi lãi suất Xe máy Q1/2027" /></label>
        <label class="os-field" style="margin-bottom:14px"><span>Mục tiêu cần trả lời</span><textarea id="gv-goal" rows="2" class="os-input">Làm rõ quy mô giải ngân ròng, tác động hòa vốn nguồn CIMB và tỷ lệ nợ sớm ở dải PTI 40–50%.</textarea></label>
        <div class="os-row-gap">
          <button class="os-btn-primary" id="btn-save-gv">Tạo phiếu &amp; Gửi thông báo</button>
          <button class="os-subtle-btn" id="btn-ai-gv">Nhờ AI gợi ý nội dung</button>
        </div>
      </div>
    </div>`;
    $("#btn-save-gv", root).addEventListener("click", () => {
      const oid = $("#gv-owner", root).value;
      const rObj = ROLES.find((x) => x.id === oid) || ROLES[2];
      const id = `GV-20261219-${rObj.code}07`;
      state.gvList.unshift({
        id,
        owner: rObj.name.split(" ")[0],
        ownerId: oid,
        title: $("#gv-title", root).value.trim() || "Công việc mới",
        status: "mo",
        due: $("#gv-due", root).value.trim(),
        worktree: `wt-gv-${rObj.code.toLowerCase()}07`,
        branch: `${rObj.code.toLowerCase()}/${id}`,
        flags: ["chinh_sach"],
        metrics: ["dpd30_mob3@v1", "rfw_b0b1_rate@v2"],
        goal: $("#gv-goal", root).value.trim(),
        hasClaims: false,
      });
      state.selectedGvId = id;
      navigate("dispatch", "list");
      showToast(`Đã tạo phiếu ${id} giao cho ${rObj.name.split(" ")[0]}.`);
    });
    $("#btn-ai-gv", root).addEventListener("click", () => runAiTask("soan_giao_viec"));
    return;
  }

  const b5Ok = state.gvB5Fixed || selGv.hasClaims;
  const steps = [
    { id: "B1", t: "Bước 1 · Tóm tắt kết luận chính", ok: true, d: "Trả lời thẳng câu hỏi mục tiêu của phiếu." },
    { id: "B2", t: "Bước 2 · Bảng số liệu theo chỉ số chuẩn", ok: true, d: "Đã gắn phiên bản chỉ số và nguồn tính sẵn." },
    { id: "B3", t: "Bước 3 · Phương pháp & kiểm tra lối tắt", ok: true, d: "Lấy từ kho tính sẵn M18, không tính lặp dữ liệu gốc." },
    { id: "B4", t: "Bước 4 · Độ chín dữ liệu & giới hạn cỡ mẫu", ok: true, d: "Cỡ mẫu n = 1.842 HĐCC, đủ độ chín MOB3+." },
    { id: "B5", t: "Bước 5 · Biên bản phản biện 7 trục", ok: b5Ok, d: b5Ok ? "Đã đính kèm đủ biên bản và 3 số đối chứng độc lập." : "Thiếu phần đối chiếu số liệu độc lập trong biên bản phản biện." },
    { id: "B6", t: "Bước 6 · Đề xuất hành động & chốt chặn", ok: true, d: "Đã đề xuất điều kiện chặn tự động trên LOS." },
    { id: "B7", t: "Bước 7 · Bài học / Tri thức mới rút ra", ok: true, d: "Đã bổ sung nguyên lý kiểm tra sức trả tại biên." },
    { id: "B8", t: "Bước 8 · Đường dẫn báo cáo & an toàn dữ liệu", ok: true, d: "Lưu báo cáo trên SharePoint, 0 thông tin cá nhân trên Git." },
  ];
  root.innerHTML = `<div class="gh-box">
    <div class="gh-box-head">
      <div><h2 class="os-h2">Nộp kết quả · ${escHtml(selGv.id)}</h2><div class="os-muted">${role.id === "vien" ? "Chế độ biểu mẫu Web — hệ thống tự đóng gói gửi duyệt không cần Git" : "Đạt 8/8 bước để mở nút gửi duyệt"}</div></div>
      <div class="os-row-gap">
        <button class="os-subtle-btn" id="btn-check-b8">Kiểm tra tự động</button>
        ${!b5Ok ? `<button class="os-subtle-btn" id="btn-fix-b5">Bổ sung bước 5</button>` : ""}
        <button class="os-btn-primary" id="btn-send-pr" ${b5Ok ? "" : "disabled"}>Gửi duyệt kết quả</button>
      </div>
    </div>
    <div class="gh-box-body os-acc-list">
      ${steps
        .map((s) => {
          const open = state.openB8Step === s.id;
          return `<div class="os-acc${!s.ok ? " hot" : ""}">
            <button class="os-acc-head" data-b8="${s.id}">
              <span class="os-semibold">${escHtml(s.t)}</span>
              <span class="os-row-gap"><span class="os-status ${s.ok ? "ok" : "hot"}"><span class="os-dot ${s.ok ? "ok" : "hot"}"></span>${s.ok ? "Đạt" : "Cần bổ sung"}</span><span class="os-muted">${open ? "▲" : "▾"}</span></span>
            </button>
            ${open ? `<div class="os-acc-body">${escHtml(s.d)}</div>` : ""}
          </div>`;
        })
        .join("")}
    </div>
  </div>`;
  $$("[data-b8]", root).forEach((b) => b.addEventListener("click", () => { state.openB8Step = state.openB8Step === b.dataset.b8 ? "" : b.dataset.b8; renderDispatch(root); }));
  $("#btn-check-b8", root).addEventListener("click", () => { state.gvCheckRan = true; state.openB8Step = b5Ok ? "" : "B5"; renderDispatch(root); showToast(b5Ok ? "Kiểm tra đạt 8/8 bước." : "Phát hiện 1 mục cần bổ sung ở Bước 5."); });
  $("#btn-fix-b5", root)?.addEventListener("click", () => { state.gvB5Fixed = true; state.openB8Step = ""; renderDispatch(root); showToast("Đã bổ sung Bước 5 — Đạt đủ 8/8 bước."); });
  $("#btn-send-pr", root).addEventListener("click", () => { navigate("publish", "git"); showToast("Đã chuyển bài nộp sang mục Đẩy Git & Gửi duyệt."); });
}

/* ==================== 6. PHẢN BIỆN (KHỐI 9) ==================== */
function renderDebate(root) {
  const tab = state.activeTabs.debate || "axes";

  if (tab === "axes") {
    root.innerHTML = `<div class="gh-box">
      <div class="gh-box-head">
        <div class="os-row-gap">
          <h2 class="os-h2">Đánh giá 7 trục phản biện</h2>
          ${["P1", "P2", "P3", "P4"].map((p) => `<button class="os-chip${state.debateSession === p ? " active" : ""}" data-ds="${p}">Phiên ${p}</button>`).join("")}
        </div>
        <button class="os-btn-primary" id="btn-ai-debate">Chạy phản biện bằng AI</button>
      </div>
      <div class="gh-box-body os-acc-list">
        ${DEBATE_SEVEN_AXES.map((a) => {
          const open = state.openAxisId === a.id;
          const ok = a.status === "dat";
          return `<div class="os-acc${!ok ? " hot" : ""}">
            <button class="os-acc-head" data-axis="${a.id}">
              <span class="os-semibold">${escHtml(a.name)}</span>
              <span class="os-row-gap"><span class="os-muted">${escHtml(a.owner)}</span><span class="os-status ${ok ? "ok" : "warn"}"><span class="os-dot ${ok ? "ok" : "warn"}"></span>${ok ? "Đạt" : "Mở vòng 2"}</span><span class="os-muted">${open ? "▲" : "▾"}</span></span>
            </button>
            ${open ? `<div class="os-acc-body">${escHtml(a.evidence)}</div>` : ""}
          </div>`;
        }).join("")}
      </div>
    </div>`;
    $$("[data-ds]", root).forEach((b) => b.addEventListener("click", () => { state.debateSession = b.dataset.ds; renderDebate(root); }));
    $$("[data-axis]", root).forEach((b) => b.addEventListener("click", () => { state.openAxisId = state.openAxisId === b.dataset.axis ? "" : b.dataset.axis; renderDebate(root); }));
    $("#btn-ai-debate", root).addEventListener("click", () => runAiTask("phan_bien_jigme"));
    return;
  }

  if (tab === "holes") {
    const visible = state.holesShowAll ? DEBATE_HOLES : DEBATE_HOLES.filter((h) => h.state === "hit");
    root.innerHTML = `<div class="gh-box">
      <div class="gh-box-head">
        <div class="os-row-gap">
          <h2 class="os-h2">Rà soát điểm hở phân tích</h2>
          <button class="os-chip${!state.holesShowAll ? " active" : ""}" id="btn-h-warn">Có cảnh báo (2)</button>
          <button class="os-chip${state.holesShowAll ? " active" : ""}" id="btn-h-all">Xem tất cả (${DEBATE_HOLES.length})</button>
        </div>
        <button class="os-btn-primary" id="btn-r2">${state.debateRound2Added ? "Đã mở Vòng 2" : "Mở đào sâu Vòng 2"}</button>
      </div>
      <div class="os-table-wrap"><table class="os-table">
        <thead><tr><th>Mã</th><th>Điểm kiểm tra</th><th>Trạng thái</th><th>Nhận xét</th></tr></thead>
        <tbody>${visible
          .map(
            (h) => `<tr>
              <td class="os-semibold os-mono">${h.id}</td>
              <td class="os-semibold">${escHtml(h.label)}</td>
              <td><span class="os-status ${h.state === "hit" ? "hot" : "ok"}"><span class="os-dot ${h.state === "hit" ? "hot" : "ok"}"></span>${h.state === "hit" ? "Cần đào sâu" : "Đã đạt"}</span></td>
              <td class="os-muted">${escHtml(h.desc)}</td>
            </tr>`
          )
          .join("")}</tbody>
      </table></div>
    </div>`;
    $("#btn-h-warn", root).addEventListener("click", () => { state.holesShowAll = false; renderDebate(root); });
    $("#btn-h-all", root).addEventListener("click", () => { state.holesShowAll = true; renderDebate(root); });
    $("#btn-r2", root).addEventListener("click", () => { state.debateRound2Added = true; renderDebate(root); showToast("Đã thêm 2 nội dung đào sâu Vòng 2 vào biên bản."); });
    return;
  }

  root.innerHTML = `<div class="gh-box">
    <div class="gh-box-head">
      <h2 class="os-h2">Bằng chứng đối chiếu số liệu độc lập</h2>
      <button class="os-subtle-btn" id="btn-learn">${state.jigmeLearned ? "Đã lưu câu hỏi mới" : "Lưu câu hỏi tự học"}</button>
    </div>
    <div class="os-table-wrap"><table class="os-table">
      <thead><tr><th>Nhận định kiểm chứng</th><th>Chỉ số</th><th>Kết quả đối chiếu</th></tr></thead>
      <tbody>${CLAIMS_EVIDENCE.map(
        (c) => `<tr><td>${escHtml(c.claim)}</td><td class="os-mono os-muted">${escHtml(c.metric)}</td><td class="os-status ok">${escHtml(c.result)}</td></tr>`
      ).join("")}</tbody>
    </table></div>
  </div>`;
  $("#btn-learn", root).addEventListener("click", () => { state.jigmeLearned = true; renderDebate(root); showToast("Đã lưu câu hỏi mới vào hàng chờ duyệt."); });
}

/* ==================== 7. KHO TRI THỨC (KHỐI 14) ==================== */
function getReachable(startId, depth) {
  const visited = new Map([[startId, 0]]);
  const queue = [startId];
  const edges = new Set();
  while (queue.length) {
    const cur = queue.shift();
    const d = visited.get(cur);
    if (d >= depth) continue;
    GRAPH_EDGES.forEach((e, idx) => {
      const nxt = e.from === cur ? e.to : e.to === cur ? e.from : null;
      if (nxt) {
        edges.add(idx);
        if (!visited.has(nxt)) {
          visited.set(nxt, d + 1);
          queue.push(nxt);
        }
      }
    });
  }
  return { visited, edges };
}

function renderKnowledge(root) {
  const tab = state.activeTabs.knowledge || "graph";

  if (tab === "graph") {
    const sel = GRAPH_NODES.find((n) => n.id === state.graphNodeId) || GRAPH_NODES[0];
    const { visited, edges } = getReachable(sel.id, state.graphDepth);
    const nmap = Object.fromEntries(GRAPH_NODES.map((n) => [n.id, n]));
    const fillMap = { metric: "#DAFBE1", nguon_tinh_san: "#FFF8C5", luong: "#DDF4FF", quyet_dinh: "#FFEBE9", phuong_phap: "#FBEFFF", chinh_sach: "#FFF8C5", phieu: "#DAFBE1", bai_hoc: "#FFEBE9" };

    const edgesSvg = GRAPH_EDGES.map((e, i) => {
      const a = nmap[e.from], b = nmap[e.to];
      if (!a || !b) return "";
      const hi = edges.has(i);
      return `<line class="os-g-edge${hi ? "" : " dimmed"}" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${hi ? "#0969DA" : "#AFB8C1"}" stroke-width="${hi ? 2 : 1.1}"/>`;
    }).join("");

    const nodesSvg = GRAPH_NODES.map((n) => {
      const inSet = visited.has(n.id);
      const isSel = n.id === sel.id;
      const w = Math.max(88, n.label.length * 6.3 + 16);
      return `<g class="os-g-node${inSet ? "" : " dimmed"}" data-gn="${n.id}" transform="translate(${n.x},${n.y})">
        <rect x="${-w / 2}" y="-14" width="${w}" height="28" rx="6" fill="${fillMap[n.type] || "#FFFFFF"}" stroke="${isSel ? "#1F2328" : "#D0D7DE"}" stroke-width="${isSel ? 2 : 1}"/>
        <text x="0" y="4" text-anchor="middle" font-family="'Be Vietnam Pro', sans-serif" font-size="10.2" font-weight="${isSel ? 700 : 500}" fill="#1F2328">${escHtml(n.label)}</text>
      </g>`;
    }).join("");

    root.innerHTML = `<div class="gh-box">
      <div class="gh-box-head">
        <h2 class="os-h2">Mạng liên kết tri thức (687 nút · 2.464 liên kết)</h2>
        <div class="os-row-gap">
          <button class="os-chip${state.graphDepth === 1 ? " active" : ""}" data-gd="1">Lan 1 bước</button>
          <button class="os-chip${state.graphDepth === 2 ? " active" : ""}" data-gd="2">Lan 2 bước</button>
        </div>
      </div>
      <div class="gh-box-body">
        <div class="os-graph-grid">
          <div class="os-graph-box">
            <svg viewBox="0 0 770 405" style="width:100%;height:385px;display:block">${edgesSvg}${nodesSvg}</svg>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px">
            <div class="os-semibold" style="font-size:14px">${escHtml(sel.label)}</div>
            <div class="os-muted os-mono">${escHtml(sel.file)}</div>
            <div style="font-size:12.8px;line-height:1.55">${escHtml(sel.summary)}</div>
            <div class="os-muted" style="margin-top:4px">Liên kết trực tiếp (${visited.size - 1} nút):</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px">
              ${[...visited.keys()].filter((id) => id !== sel.id).map((id) => `<button class="os-chip" data-gn="${id}">${escHtml(nmap[id].label)}</button>`).join("")}
            </div>
          </div>
        </div>
      </div>
    </div>`;
    $$("[data-gn]", root).forEach((el) => el.addEventListener("click", () => { state.graphNodeId = el.dataset.gn; renderKnowledge(root); }));
    $$("[data-gd]", root).forEach((b) => b.addEventListener("click", () => { state.graphDepth = Number(b.dataset.gd); renderKnowledge(root); }));
    return;
  }

  if (tab === "docs") {
    root.innerHTML = `<div class="os-grid-2">
      <div class="gh-box">
        <div class="gh-box-head"><h2 class="os-h2">Kho tài liệu 6 lớp (565 tệp)</h2></div>
        <div class="os-table-wrap"><table class="os-table">
          <thead><tr><th>Kho</th><th>Lớp</th><th class="r">Số tệp</th></tr></thead>
          <tbody>${KNOWLEDGE_REPOS_14.slice(0, 7).map((k) => `<tr><td class="os-semibold">${escHtml(k.ma)}<div class="os-muted" style="font-size:11.4px">${escHtml(k.desc)}</div></td><td>Lớp ${escHtml(k.lop)}</td><td class="r">${k.files}</td></tr>`).join("")}</tbody>
        </table></div>
      </div>
      <div class="gh-box">
        <div class="gh-box-head"><h2 class="os-h2">Sổ nguồn chuẩn hiện hành</h2></div>
        <div class="os-table-wrap"><table class="os-table">
          <thead><tr><th>Chủ đề</th><th>Đang dùng</th><th>Đã thay thế</th></tr></thead>
          <tbody>${STANDARD_SOURCES.map((s) => `<tr><td class="os-semibold">${escHtml(s.topic)}</td><td class="os-status ok" style="white-space:normal">${escHtml(s.current)}</td><td class="os-muted" style="white-space:normal">${escHtml(s.replaced)}</td></tr>`).join("")}</tbody>
        </table></div>
      </div>
    </div>`;
    return;
  }

  root.innerHTML = `<div class="gh-box">
    <div class="gh-box-head"><h2 class="os-h2">Cập nhật &amp; Đúc rút tri thức mới (2 lớp)</h2></div>
    <div class="gh-box-body">
      <div class="os-grid-2" style="margin-bottom:14px">
        <div style="display:flex;flex-direction:column;gap:10px">
          <div class="os-semibold">Lớp 1 · Ghi nhận tình huống vào kho A–F</div>
          <label class="os-field"><span>Chọn lớp lưu</span>
            <select class="os-input"><option>Lớp D · Bài học thực tế</option><option>Lớp C · Phương pháp phân tích</option><option>Lớp A · Định nghĩa &amp; Sản phẩm</option></select>
          </label>
          <label class="os-field"><span>Tình huống / Lỗi cần lưu</span>
            <textarea rows="3" class="os-input">Khi thẩm định gói ưu đãi giá, không ngoại suy tuyến tính sức trả nợ từ mức cũ và phải tính biên hòa vốn nguồn cố định.</textarea>
          </label>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px">
          <div class="os-semibold">Lớp 2 · Rút nguyên lý tư duy chung (áp cho nhiều mảng)</div>
          <label class="os-field"><span>Điểm mù tư duy gốc</span><input class="os-input" value="Ngoại suy tuyến tính tại biên chịu đựng" /></label>
          <label class="os-field"><span>Áp dụng được cho ≥ 2 mảng</span><input class="os-input" value="Chính sách tín dụng · Tái cấu trúc nợ · Hạn mức vùng" /></label>
        </div>
      </div>
      <div class="os-row-gap">
        <button class="os-btn-primary" id="btn-save-k2">${state.d168Passed ? "Đã lưu & tạo yêu cầu duyệt" : "Kiểm tra & Lưu tri thức"}</button>
        <button class="os-subtle-btn" id="btn-ai-k2">Nhờ AI tự rút nguyên lý Lớp 2</button>
      </div>
    </div>
  </div>`;
  $("#btn-save-k2", root).addEventListener("click", () => { state.d168Passed = true; renderKnowledge(root); showToast("Đã lưu tri thức đủ 2 lớp và tạo bản gửi duyệt."); });
  $("#btn-ai-k2", root).addEventListener("click", () => runAiTask("cap_nhat_tri_thuc"));
}

/* ==================== 8. XUẤT BẢN & GIT (KHỐI 10 · 11 · 13) ==================== */
function renderPublish(root) {
  const tab = state.activeTabs.publish || "git";
  const role = getRole();

  if (tab === "git") {
    const repo = REPO_HEALTH.find((r) => r.id === state.gitSelectedRepo) || REPO_HEALTH[0];
    root.innerHTML = `<div class="gh-box">
      <div class="gh-box-head">
        <div class="os-row-gap">
          <h2 class="os-h2">Đẩy Git &amp; Gửi duyệt</h2>
          ${REPO_HEALTH.map((r) => `<button class="os-chip${r.id === repo.id ? " active" : ""}" data-gr="${r.id}">${escHtml(r.name.split(" ")[0])}</button>`).join("")}
        </div>
        <span class="os-muted">${role.canPushMain ? "Quyền Quản trị" : "Quyền Thành viên (qua PR)"}</span>
      </div>
      <div class="gh-box-body">
        <div class="os-row-gap" style="margin-bottom:14px">
          <button class="os-subtle-btn" data-ga="pull">1. Kéo bản mới nhất</button>
          <button class="os-subtle-btn" data-ga="branch">2. Tạo nhánh việc</button>
          <button class="os-subtle-btn" data-ga="check">3. Kiểm tra an toàn</button>
          <button class="os-btn-primary" data-ga="pr">4. Đẩy nhánh &amp; Mở PR</button>
          <button class="os-subtle-btn" data-ga="main" ${role.canPushMain ? "" : "disabled"}>5. Đẩy lên nhánh chính</button>
        </div>
        <div class="os-grid-2">
          <div>
            <div class="os-muted" style="margin-bottom:6px">Tệp thay đổi tại ${escHtml(repo.name)} (${escHtml(repo.branch)}):</div>
            <div style="padding:10px 12px;border:1px solid var(--os-border);border-radius:6px;background:var(--os-surface-2)" class="os-mono">
              ${repo.changedFiles.map((f) => `<div style="margin-bottom:4px">• ${escHtml(f)}</div>`).join("")}
            </div>
          </div>
          <div>
            <div class="os-muted" style="margin-bottom:6px">Nhật ký thao tác:</div>
            <div class="os-log">${state.gitLog.map((l) => escHtml(l)).join("\n")}</div>
          </div>
        </div>
      </div>
    </div>`;
    $$("[data-gr]", root).forEach((b) => b.addEventListener("click", () => { state.gitSelectedRepo = b.dataset.gr; renderPublish(root); }));
    $$("[data-ga]", root).forEach((b) =>
      b.addEventListener("click", () => {
        const ts = new Date().toTimeString().slice(0, 5);
        const msgMap = {
          pull: `[${ts}] Đã kéo bản mới nhất cho ${repo.name}.`,
          branch: `[${ts}] Đã tạo nhánh mới ${role.code.toLowerCase()}/GV-20261219.`,
          check: `[${ts}] Kiểm tra an toàn đạt 100% (0 dữ liệu cá nhân, 0 lỗi cú pháp).`,
          pr: `[${ts}] Đã đẩy nhánh và mở yêu cầu duyệt (PR) chờ Samten.`,
          main: `[${ts}] Đã đẩy thay đổi lên nhánh chính origin/main.`,
        };
        state.gitLog.push(msgMap[b.dataset.ga]);
        state.sceneOpen = true;
        renderSceneDrawer("git_relay", { birdFlight: b.dataset.ga === "main", birdTag: "Đã đẩy Git" });
        renderPublish(root);
        showToast("Đã thực hiện thao tác Git.");
      })
    );
    return;
  }

  if (tab === "signoff") {
    root.innerHTML = `<div class="gh-box">
      <div class="gh-box-head"><h2 class="os-h2">Kiểm tra khớp số &amp; Ký phát hành báo cáo</h2></div>
      <div class="gh-box-body">
        <div style="padding:14px;border:1px solid var(--os-border);border-radius:6px;background:var(--os-surface-2);margin-bottom:14px;line-height:1.65">
          "Cohort giải ngân 2026 nhóm xe máy KH Cũ ghi nhận tỷ lệ quá hạn 30+ ngày tại MOB3 tăng gấp
          ${state.numcheckFixed ? `<span class="os-hl-ok">2,48 lần</span>` : `<span class="os-hl-err">2,68 lần</span>`}
          (từ <span class="os-hl-ok">5,80%</span> lên <span class="os-hl-ok">14,40%</span>, cỡ mẫu <span class="os-hl-ok">1.842 HĐCC</span>)."
        </div>
        ${state.numcheckRan && !state.numcheckFixed ? `<div style="margin-bottom:12px;color:var(--os-warm);font-weight:500">Phát hiện 1 số lệch: Lời văn ghi <b>2,68 lần</b>, nhưng số gốc tính là <b>2,48 lần</b>. Cần sửa trước khi ký phát hành.</div>` : ""}
        <div class="os-row-gap">
          <button class="os-subtle-btn" id="btn-chk-num">Kiểm tra số trong lời văn</button>
          ${!state.numcheckFixed ? `<button class="os-subtle-btn" id="btn-fix-num">Sửa thành 2,48 lần</button>` : ""}
          <button class="os-btn-primary" id="btn-sign" ${state.numcheckFixed ? "" : "disabled"}>${state.signedD118 ? `Đã ký: ${role.name.split(" ")[0]}` : `Ký chịu trách nhiệm (${role.name.split(" ")[0]})`}</button>
        </div>
      </div>
    </div>`;
    $("#btn-chk-num", root).addEventListener("click", () => { state.numcheckRan = true; renderPublish(root); });
    $("#btn-fix-num", root)?.addEventListener("click", () => { state.numcheckFixed = true; renderPublish(root); showToast("Đã khớp 100% số gốc."); });
    $("#btn-sign", root).addEventListener("click", () => { state.signedD118 = true; renderPublish(root); showToast(`Đã ghi nhận người ký phát hành: ${role.name.split(" ")[0]}.`); });
    return;
  }

  if (tab === "partner") {
    root.innerHTML = `<div class="gh-box">
      <div class="gh-box-head"><h2 class="os-h2">Gói dữ liệu cấp cho đối tác (Khối 11)</h2></div>
      <div class="os-table-wrap"><table class="os-table">
        <thead><tr><th>Đối tác</th><th>Kỳ dữ liệu</th><th>Trạng thái</th><th>Kiểm soát an toàn</th></tr></thead>
        <tbody>${PARTNER_PACKS_B11.map((p) => `<tr><td class="os-semibold">${escHtml(p.partner)}</td><td>${p.period}</td><td><span class="os-status ${p.status}"><span class="os-dot ${p.status}"></span>${p.status === "ok" ? "Sẵn sàng" : "Đang rà"}</span></td><td class="os-muted">${escHtml(p.check)}</td></tr>`).join("")}</tbody>
      </table></div>
    </div>`;
    return;
  }

  root.innerHTML = `<div class="gh-box">
    <div class="gh-box-head"><h2 class="os-h2">Gửi email thông báo cập nhật cho đội</h2><span class="os-muted">Gửi qua Outlook tới nhóm QTRR &amp; FNG</span></div>
    <div class="gh-box-body">
      <div style="padding:14px;border:1px solid var(--os-border);border-radius:6px;background:var(--os-surface-2);margin-bottom:14px;line-height:1.6">
        <div><b>Tiêu đề:</b> [QTRR] Cập nhật mới hệ thống ngày 19/12/2026</div>
        <div style="margin-top:6px">• Đã chuẩn hóa 18 chỉ số lõi tháng lên trạng thái chính thức (khớp 100% mốc đối soát).<br>• Cập nhật quy trình đúc rút tri thức 2 lớp và chuẩn trình bày 4 vế.<br>• Thành viên đồng bộ bộ công cụ bằng lệnh cập nhật tự động.</div>
      </div>
      <button class="os-btn-primary" id="btn-send-mail" ${role.canPushMain ? "" : "disabled"}>${role.canPushMain ? "Gửi email thông báo qua Outlook" : "Chỉ Quản trị mới được gửi thông báo toàn đội"}</button>
    </div>
  </div>`;
  $("#btn-send-mail", root).addEventListener("click", () => {
    state.sceneOpen = true;
    renderSceneDrawer("git_relay", { birdFlight: true, birdTag: "Đã gửi mail" });
    showToast("Đã gửi email thông báo cập nhật tới toàn đội.");
  });
}

/* ==================== 9. QUẢN TRỊ & CẤU HÌNH (14 KHỐI DẠNG XỔ · AGENT · CẤU HÌNH · MỞ RỘNG) ==================== */
function renderAdmin(root) {
  const tab = state.activeTabs.admin || "project";

  if (tab === "project") {
    const groups = [
      { id: "g1", title: "Cụm Dữ liệu & Vận hành (Khối 1, 2, 7)", pct: 86, items: FOURTEEN_BLOCKS.filter((b) => ["K1", "K2", "K7"].includes(b.id)) },
      { id: "g2", title: "Cụm Chuẩn & Mô hình (Khối 3, 4, 5, 6)", pct: 89, items: FOURTEEN_BLOCKS.filter((b) => ["K3", "K4", "K5", "K6"].includes(b.id)) },
      { id: "g3", title: "Cụm Agent, Phản biện & Tri thức (Khối 8, 9, 12, 14)", pct: 91, items: FOURTEEN_BLOCKS.filter((b) => ["K8", "K9", "K12", "K14"].includes(b.id)) },
      { id: "g4", title: "Cụm Báo cáo, Đối tác & Hạ tầng (Khối 10, 11, 13)", pct: 78, items: FOURTEEN_BLOCKS.filter((b) => ["K10", "K11", "K13"].includes(b.id)) },
    ];
    root.innerHTML = `<div class="gh-box">
      <div class="gh-box-head"><h2 class="os-h2">Tiến độ xây dựng khung hệ thống (14 khối)</h2><span class="os-muted">726 kiểm thử · 32/32 câu chuẩn đạt 100% · Bấm từng cụm để xem</span></div>
      <div class="gh-box-body os-acc-list">
        ${groups
          .map((g) => {
            const open = state.openBlockGroup === g.id;
            return `<div class="os-acc">
              <button class="os-acc-head" data-bg="${g.id}">
                <span class="os-semibold">${escHtml(g.title)}</span>
                <span class="os-row-gap"><span class="os-status ok">${g.pct}%</span><span class="os-muted">${open ? "▲" : "▾"}</span></span>
              </button>
              ${
                open
                  ? `<div class="os-acc-body" style="padding:0"><div class="os-table-wrap"><table class="os-table">
                      <tbody>${g.items.map((b) => `<tr><td class="os-semibold" style="width:240px">${escHtml(b.title)}</td><td>${escHtml(b.detail)}</td><td class="r os-status ok">${b.pct}%</td></tr>`).join("")}</tbody>
                    </table></div></div>`
                  : ""
              }
            </div>`;
          })
          .join("")}
      </div>
    </div>`;
    $$("[data-bg]", root).forEach((b) => b.addEventListener("click", () => { state.openBlockGroup = state.openBlockGroup === b.dataset.bg ? "" : b.dataset.bg; renderAdmin(root); }));
    return;
  }

  if (tab === "agents") {
    root.innerHTML = `
      <div class="gh-box">
        <div class="gh-box-head"><h2 class="os-h2">Hồ sơ đội ngũ Agent &amp; Mức tự chủ</h2><button class="os-subtle-btn" id="btn-add-task">${ic("ic-plus", "sm")}<span>Thêm tác vụ AI 1 chạm</span></button></div>
        <div class="os-table-wrap"><table class="os-table">
          <thead><tr><th>Agent</th><th>Vai trò</th><th>Người phụ trách</th><th>Mức tự chủ</th><th class="r">Trạng thái</th></tr></thead>
          <tbody>${state.agents
            .map(
              (a, i) => `<tr>
                <td class="os-semibold">${escHtml(a.name)}</td>
                <td>${escHtml(a.role)}</td>
                <td class="os-muted">${escHtml(a.owner)}</td>
                <td>${a.level}</td>
                <td class="r"><button class="os-chip${a.active ? " active" : ""}" data-tog-ag="${i}">${a.active ? "Đang bật" : "Đang tắt"}</button></td>
              </tr>`
            )
            .join("")}</tbody>
        </table></div>
      </div>
      <div class="gh-box">
        <div class="gh-box-head"><h2 class="os-h2">Bộ nhân vật minh họa Núi Lãng Lãng (10 nhân vật)</h2><span class="os-muted">Bấm nhân vật để xem hoạt cảnh</span></div>
        <div class="gh-box-body os-cast-grid">
          ${CHARACTER_CAST.map((c) => {
            const fn = CHARACTER_BUILDERS[c.id] || CHARACTER_BUILDERS.boar;
            return `<div class="os-cast-card" data-cast="${c.scene}">
              <div class="os-cast-rig">${fn("adm-" + c.id)}</div>
              <div><div class="os-semibold" style="font-size:12.6px">${escHtml(c.name)}</div><div class="os-muted" style="font-size:11.2px">${escHtml(c.role)}</div></div>
            </div>`;
          }).join("")}
        </div>
      </div>`;
    $$("[data-tog-ag]", root).forEach((b) => b.addEventListener("click", () => { const a = state.agents[Number(b.dataset.togAg)]; a.active = !a.active; renderAdmin(root); }));
    $$("[data-cast]", root).forEach((el) =>
      el.addEventListener("click", () => {
        state.sceneOpen = true;
        renderSceneDrawer(el.dataset.cast);
        showToast("Đã mở hoạt cảnh minh họa ở phía trên.");
      })
    );
    $("#btn-add-task", root).addEventListener("click", () => {
      openModal(
        "Thêm tác vụ AI 1 chạm mới",
        `<div style="display:flex;flex-direction:column;gap:10px">
          <label class="os-field"><span>Tên nút hiển thị</span><input id="m-sk-n" class="os-input" value="Kiểm tra phễu thu nợ QLTS" /></label>
          <label class="os-field"><span>Câu lệnh chuẩn ẩn phía sau</span><textarea id="m-sk-p" rows="3" class="os-input">Kiểm tra 5 chỉ số phễu thu nợ QLTS kỳ hiện tại và báo vùng suy giảm mạnh nhất.</textarea></label>
          <button class="os-btn-primary" id="m-sk-save">Lưu tác vụ mới</button>
        </div>`
      );
      $("#m-sk-save")?.addEventListener("click", () => {
        const name = $("#m-sk-n").value.trim() || "Tác vụ mới";
        const id = "custom_" + Date.now();
        AI_ONE_CLICK_SKILLS.push({ id, group: "so_lieu", name, sub: "Tác vụ tùy chỉnh", char: "AI", scene: "ai_magic", tools: [], hiddenPrompt: $("#m-sk-p").value.trim(), outputHtml: `Đã chạy tác vụ <b>${escHtml(name)}</b> theo mẫu cấu hình riêng.` });
        CONCISE_AI_TASKS.home.push({ id, name, sub: "Tác vụ tùy chỉnh" });
        closeModal();
        renderAiDock();
        showToast(`Đã thêm nút "${name}" vào Trợ lý AI.`);
      });
    });
    return;
  }

  if (tab === "config") {
    root.innerHTML = `
      <div class="gh-box">
        <div class="gh-box-head">
          <h2 class="os-h2">Mô hình vận hành đa người dùng</h2>
          <div class="os-row-gap">
            <button class="os-chip${state.deployMode === "workstation" ? " active" : ""}" id="btn-dm-ws">Máy trạm liên kết</button>
            <button class="os-chip${state.deployMode === "hub" ? " active" : ""}" id="btn-dm-hub">Máy chủ chung nội bộ</button>
          </div>
        </div>
        <div class="gh-box-body os-muted">${state.deployMode === "workstation" ? "Mỗi thành viên chạy ứng dụng trên máy cá nhân, đồng bộ trạng thái qua Git và thư mục dùng chung Agent_core." : "Chạy tập trung trên máy chủ nội bộ, tách không gian làm việc riêng theo từng tài khoản đăng nhập."}</div>
      </div>
      <div class="gh-box">
        <div class="gh-box-head"><h2 class="os-h2">Kết nối các kho dữ liệu &amp; Dọn nhánh cũ</h2><button class="os-subtle-btn" id="btn-prune">${state.stalePruned ? "Đã dọn nhánh cũ" : "Dọn 5 nhánh cũ đã gộp"}</button></div>
        <div class="os-table-wrap"><table class="os-table">
          <thead><tr><th>Kho kết nối</th><th>Nhánh hiện tại</th><th>Trạng thái</th></tr></thead>
          <tbody>${REPO_HEALTH.map((r) => `<tr><td class="os-semibold">${escHtml(r.name)}</td><td class="os-mono os-muted">${escHtml(r.branch)}</td><td><span class="os-status ${r.dirty > 0 ? "warn" : "ok"}"><span class="os-dot ${r.dirty > 0 ? "warn" : "ok"}"></span>${r.dirty > 0 ? `${r.dirty} tệp chưa lưu` : "Sạch"}</span></td></tr>`).join("")}</tbody>
        </table></div>
      </div>`;
    $("#btn-dm-ws", root).addEventListener("click", () => { state.deployMode = "workstation"; renderAdmin(root); });
    $("#btn-dm-hub", root).addEventListener("click", () => { state.deployMode = "hub"; renderAdmin(root); });
    $("#btn-prune", root).addEventListener("click", () => { state.stalePruned = true; renderAdmin(root); showToast("Đã dọn gọn 5 nhánh làm việc cũ đã hoàn tất."); });
    return;
  }

  root.innerHTML = `<div class="gh-box">
    <div class="gh-box-head"><h2 class="os-h2">Cắm thêm mảng nghiệp vụ mới (Plugin)</h2><span class="os-muted">Bật để gắn ngay lên thanh menu bên trái</span></div>
    <div class="gh-box-body os-grid-3">
      ${state.plugins
        .map(
          (p) => `<div style="padding:14px;border:1px solid var(--os-border);border-radius:8px;display:flex;flex-direction:column;gap:8px;justify-content:space-between">
            <div>
              <div class="os-semibold">${escHtml(p.name)}</div>
              <div class="os-muted" style="margin-top:4px">${escHtml(p.summary)}</div>
            </div>
            <div class="os-row-gap">
              <button class="${p.enabled ? "os-subtle-btn" : "os-btn-primary"}" data-pl="${p.id}">${p.enabled ? "Gỡ khỏi menu" : "Bật trên menu"}</button>
              ${p.enabled ? `<button class="os-text-btn" data-open-pl="${p.id}">Mở →</button>` : ""}
            </div>
          </div>`
        )
        .join("")}
    </div>
  </div>`;
  $$("[data-pl]", root).forEach((b) =>
    b.addEventListener("click", () => {
      const p = state.plugins.find((x) => x.id === b.dataset.pl);
      p.enabled = !p.enabled;
      renderSidebar();
      renderAdmin(root);
      showToast(p.enabled ? `Đã thêm "${p.name}" vào thanh menu trái.` : `Đã gỡ "${p.name}".`);
    })
  );
  $$("[data-open-pl]", root).forEach((b) => b.addEventListener("click", () => navigate(`plugin_${b.dataset.openPl}`)));
}

function renderPluginView(root, plugin) {
  root.innerHTML = `<div class="gh-box">
    <div class="gh-box-head"><h2 class="os-h2">${escHtml(plugin.name)}</h2><button class="os-subtle-btn" id="btn-back-adm">Quản lý mở rộng</button></div>
    <div class="gh-box-body">
      <div class="os-kpi-strip" style="margin-bottom:14px">
        ${plugin.kpis.map((x) => `<div class="os-kpi"><div class="os-muted">${escHtml(x.k)}</div><div class="os-kpi-v">${escHtml(x.v)}</div><div class="os-status ok">${escHtml(x.d)}</div></div>`).join("")}
      </div>
      <div class="os-muted">${escHtml(plugin.summary)}</div>
    </div>
  </div>`;
  $("#btn-back-adm", root).addEventListener("click", () => navigate("admin", "plugins"));
}

function renderContent() {
  const root = $("#os-content");
  if (state.activeMod === "home") return renderHome(root);
  if (state.activeMod === "reporting") return renderReporting(root);
  if (state.activeMod === "ops") return renderOps(root);
  if (state.activeMod === "registry") return renderRegistry(root);
  if (state.activeMod === "forecast") return renderForecast(root);
  if (state.activeMod === "dispatch") return renderDispatch(root);
  if (state.activeMod === "debate") return renderDebate(root);
  if (state.activeMod === "knowledge") return renderKnowledge(root);
  if (state.activeMod === "publish") return renderPublish(root);
  if (state.activeMod === "admin") return renderAdmin(root);
  const pl = state.plugins.find((p) => `plugin_${p.id}` === state.activeMod);
  if (pl) return renderPluginView(root, pl);
  return renderHome(root);
}

/* ==================== BOOT ==================== */
function init() {
  $("#os-brand-mark").innerHTML = CHARACTER_BUILDERS.buddha("brand-bd");
  $("#os-brand-mark").addEventListener("click", () => navigate("home", "today"));

  const qs = new URLSearchParams(window.location.search);
  const qTod = qs.get("tod");
  const qHol = qs.get("hol");
  if (qTod && TIME_OF_DAY_META[qTod]) {
    state.sceneTimeOverride = qTod;
    if ($("#sel-scene-time")) $("#sel-scene-time").value = qTod;
  }
  if (qHol && HOLIDAY_META[qHol]) {
    state.sceneHolidayOverride = qHol;
    if ($("#sel-scene-holiday")) $("#sel-scene-holiday").value = qHol;
  }
  const initMod = qs.get("mod") || "home";
  const initTab = qs.get("tab") || (initMod === "home" ? "today" : null);
  navigate(initMod, initTab);
  if (qs.get("sceneMenu") === "1") $("#os-scene-menu")?.classList.remove("hidden");
  const qModal = qs.get("modal");
  if (qModal) {
    setTimeout(() => openUnifiedReportModal(qModal), 120);
  }

  const footFc = $("#os-foot-fc-link");
  if (footFc && IS_STATIC_DEMO) {
    footFc.setAttribute("href", "./fc-workbench.html");
    footFc.textContent = "Mở FC Workbench ↗";
  }

  // Non-blocking live discovery (local Flask BFF only; skipped cleanly on static GitHub Pages)
  if (!IS_STATIC_DEMO) {
    fetch("/api/daily/sources")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && d.ok) {
          state.dailyLiveSources = d;
          if (state.activeMod === "ops" || state.activeMod === "reporting") renderContent();
        }
      })
      .catch(() => {});

    fetch("/api/mvp/ecosystem")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && d.ok) {
          state.liveEcosystem = d;
          renderSidebar();
          renderSubnav();
          if (state.activeMod === "registry" || state.activeMod === "reporting") renderContent();
        }
      })
      .catch(() => {});
  }

  $("#btn-collapse-rail").addEventListener("click", () => $("#os-sidebar").classList.toggle("collapsed"));
  $("#btn-brand-home").addEventListener("click", () => navigate("home", "today"));
  $("#btn-toggle-theme").addEventListener("click", () => {
    const app = $("#langlang-app");
    app.setAttribute("data-ll-theme", app.getAttribute("data-ll-theme") === "night" ? "xuan" : "night");
  });

  // Global Quick Search (button + / shortcut)
  $("#btn-open-search").addEventListener("click", openQuickSearch);
  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(tag)) {
      e.preventDefault();
      openQuickSearch();
    } else if (e.key === "Escape") {
      closeModal();
      $("#os-create-menu").classList.add("hidden");
      $("#os-scene-menu")?.classList.add("hidden");
    }
  });

  // Quick Create + v dropdown & Scene Controls Popover
  $("#btn-quick-create").addEventListener("click", (e) => {
    e.stopPropagation();
    $("#os-scene-menu")?.classList.add("hidden");
    $("#os-create-menu").classList.toggle("hidden");
  });
  $("#btn-scene-menu")?.addEventListener("click", (e) => {
    e.stopPropagation();
    $("#os-create-menu").classList.add("hidden");
    $("#os-scene-menu")?.classList.toggle("hidden");
  });
  $("#os-scene-menu")?.addEventListener("click", (e) => e.stopPropagation());
  document.addEventListener("click", () => {
    $("#os-create-menu").classList.add("hidden");
    $("#os-scene-menu")?.classList.add("hidden");
  });
  $$("[data-create]", $("#os-create-menu")).forEach((b) =>
    b.addEventListener("click", () => {
      $("#os-create-menu").classList.add("hidden");
      const [m, t] = b.dataset.create.split(":");
      if (m === "ai") {
        state.aiOpen = true;
        renderAiDock();
        $("#os-chat-input").focus();
      } else if (m === "ext" && t === "poli88") {
        window.open(POLI88_PLATFORM_META.url, "_blank", "noopener,noreferrer");
      } else {
        navigate(m, t);
      }
    })
  );

  // Scene Drawer (Optional manual pin + 10 chapters + random + time-of-day + holiday + dialogue rotation)
  $("#btn-toggle-scene").addEventListener("click", () => {
    state.sceneOpen = !state.sceneOpen;
    state.scenePinned = state.sceneOpen;
    renderSceneDrawer(state.activeSceneKey);
  });
  $("#btn-close-scene").addEventListener("click", () => {
    state.sceneOpen = false;
    state.scenePinned = false;
    renderSceneDrawer();
  });
  $("#btn-prev-scene")?.addEventListener("click", () => stepSceneChapter(-1));
  $("#btn-next-scene")?.addEventListener("click", () => stepSceneChapter(1));
  $("#btn-random-scene")?.addEventListener("click", () => {
    state.sceneRandom = !state.sceneRandom;
    if (state.sceneRandom) {
      renderSceneDrawer(pickRandomSceneKey(state.activeSceneKey));
      showToast("Đã bật chế độ đổi hồi hoạt cảnh ngẫu nhiên (15 giây/hồi, tạm dừng khi trỏ chuột).");
    } else {
      syncRandomSceneTimer();
      showToast("Đã tắt chế độ đổi hoạt cảnh tự động.");
    }
  });
  $("#sel-scene-time")?.addEventListener("change", (e) => {
    state.sceneTimeOverride = e.target.value;
    renderSceneDrawer(state.activeSceneKey);
  });
  $("#sel-scene-holiday")?.addEventListener("change", (e) => {
    state.sceneHolidayOverride = e.target.value;
    renderSceneDrawer(state.activeSceneKey);
  });
  $("#btn-cycle-dialogue")?.addEventListener("click", () => {
    state.dialogueBatchIdx += 1;
    state.dialogueSpotIdx = 0;
    renderSceneBubbles(state.activeSceneKey);
  });
  $("#os-stage-host")?.addEventListener("pointerenter", () => { state.dialoguePaused = true; });
  $("#os-stage-host")?.addEventListener("pointerleave", () => { state.dialoguePaused = false; });

  // Live Claude toggle for MVP Co-Pilot
  $("#btn-toggle-live-claude")?.addEventListener("click", () => {
    if (IS_STATIC_DEMO) {
      state.aiLiveClaude = false;
      showToast("Bản Demo tĩnh chia sẻ cho Team dùng chế độ AI Mẫu nhanh (Claude Live chỉ bật trên máy trạm nội bộ).");
      return;
    }
    state.aiLiveClaude = !state.aiLiveClaude;
    const btn = $("#btn-toggle-live-claude");
    if (btn) {
      btn.textContent = state.aiLiveClaude ? "AI: Claude Live" : "AI: Mẫu nhanh";
      btn.classList.toggle("active", state.aiLiveClaude);
    }
    showToast(state.aiLiveClaude ? "Đã bật chế độ AI Claude Live (kết nối /api/chat đa repo)." : "Đã chuyển về chế độ AI Mẫu nhanh tức thì.");
  });

  // Top AI Copilot Dock controls
  const toggleAi = () => {
    state.aiOpen = !state.aiOpen;
    renderAiDock();
    if (state.aiOpen) $("#os-chat-input").focus();
  };
  $("#btn-toggle-ai-top").addEventListener("click", toggleAi);
  $("#btn-subnav-ai").addEventListener("click", toggleAi);
  $("#btn-ai-expand").addEventListener("click", () => {
    state.aiOpen = true;
    renderAiDock();
    $("#os-chat-input").focus();
  });
  $("#btn-ai-collapse").addEventListener("click", () => {
    state.aiOpen = false;
    renderAiDock();
  });
  $("#btn-clear-chat").addEventListener("click", () => {
    state.chatHistory = [];
    renderAiDock();
  });

  $("#btn-toggle-all-skills").addEventListener("click", () => {
    state.aiShowAllSkills = !state.aiShowAllSkills;
    renderAiDock();
  });
  $("#btn-ai-settings").addEventListener("click", () => {
    state.aiShowSettings = !state.aiShowSettings;
    renderAiDock();
  });
  $("#chk-show-prompt").addEventListener("change", (e) => {
    state.aiShowPrompt = e.target.checked;
    renderAiDock();
  });
  $("#btn-ai-plan").addEventListener("click", () => {
    state.aiMode = "plan";
    $("#btn-ai-plan").classList.add("active");
    $("#btn-ai-exec").classList.remove("active");
  });
  $("#btn-ai-exec").addEventListener("click", () => {
    state.aiMode = "exec";
    $("#btn-ai-exec").classList.add("active");
    $("#btn-ai-plan").classList.remove("active");
  });

  const sendChat = () => {
    const inp = $("#os-chat-input");
    const v = inp.value.trim();
    if (!v) return;
    inp.value = "";
    runAiTask(null, v);
  };
  $("#btn-chat-send").addEventListener("click", sendChat);
  $("#os-chat-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendChat();
  });

  // Background tasks drawer
  $("#btn-toggle-bg").addEventListener("click", () => {
    state.bgOpen = !state.bgOpen;
    renderBgPanel();
    if (state.bgOpen) {
      state.sceneOpen = true;
      renderSceneDrawer("bg_watch", { birdFlight: true, birdTag: "Đang chạy nền" });
    }
  });
  $("#btn-close-bg").addEventListener("click", () => {
    state.bgOpen = false;
    renderBgPanel();
  });
  $("#btn-sparrow-ping").addEventListener("click", () => {
    state.sceneOpen = true;
    renderSceneDrawer("bg_watch", { birdFlight: true, birdTag: "Vừa cập nhật" });
    showToast("Đã cập nhật tiến độ mới nhất của các tiến trình chạy ngầm.");
  });

  // Repo status modal
  $("#btn-repo-status").addEventListener("click", () => {
    openModal(
      "Trạng thái đồng bộ các kho (Kỳ 11/2026)",
      `<table class="os-table">
        <thead><tr><th>Kho dữ liệu</th><th>Nhánh</th><th>Trạng thái</th></tr></thead>
        <tbody>${REPO_HEALTH.map((r) => `<tr><td class="os-semibold">${escHtml(r.name)}</td><td class="os-mono os-muted">${escHtml(r.branch)}</td><td><span class="os-status ${r.dirty > 0 ? "warn" : "ok"}">${r.dirty > 0 ? `${r.dirty} tệp đang sửa` : "Đã đồng bộ"}</span></td></tr>`).join("")}</tbody>
      </table>`
    );
  });

  $("#btn-close-modal").addEventListener("click", closeModal);
  $("#os-modal-backdrop").addEventListener("click", (e) => {
    if (e.target === $("#os-modal-backdrop")) closeModal();
  });

  // Compact Opaque Character Hover Card (Icon-only buttons & collapsed sidebar only, with 180ms hover-intent delay)
  const hc = $("#os-hover-card");
  let activeTipEl = null;
  let tipTimer = null;
  const canShowTip = (el) => {
    if (!el || !el.dataset.tipTitle) return false;
    if (el.dataset.tipIcon === "1") return true;
    if (el.dataset.tipCollapsedOnly === "1") {
      const sb = $("#os-sidebar");
      return Boolean(sb && sb.classList.contains("collapsed"));
    }
    return false;
  };
  const hideHoverCard = () => {
    clearTimeout(tipTimer);
    tipTimer = null;
    activeTipEl = null;
    if (hc) hc.classList.add("hidden");
  };
  const showHoverCard = (el) => {
    if (!hc || !el) return;
    const title = el.dataset.tipTitle || "";
    if (!title) return;
    const chId = el.dataset.tipChar || "boar";
    const cMeta = CHAR_META[chId] || CHAR_META.boar;
    const desc = el.dataset.tipDesc || "";
    hc.innerHTML = `<div class="gh-hc-rig">${getCachedCharSvg(chId)}</div>
      <div class="gh-hc-body">
        <div class="gh-hc-head"><span class="gh-hc-title">${escHtml(title)}</span><span class="gh-hc-char">${escHtml(cMeta.name)}</span></div>
        ${desc ? `<div class="gh-hc-desc">${escHtml(desc)}</div>` : ""}
      </div>`;
    hc.classList.remove("hidden");
    const r = el.getBoundingClientRect();
    const cw = hc.offsetWidth || 256;
    const ch = hc.offsetHeight || 60;
    let left, top;
    if (el.dataset.tipSide === "right") {
      left = r.right + 10;
      top = r.top + (r.height - ch) / 2;
    } else {
      left = r.left + (r.width - cw) / 2;
      top = r.bottom + 9;
      if (top + ch > window.innerHeight - 10) top = r.top - ch - 9;
    }
    left = Math.max(10, Math.min(left, window.innerWidth - cw - 10));
    top = Math.max(10, Math.min(top, window.innerHeight - ch - 10));
    hc.style.left = Math.round(left) + "px";
    hc.style.top = Math.round(top) + "px";
  };
  document.addEventListener("pointerover", (e) => {
    const raw = e.target && e.target.closest ? e.target.closest("[data-tip-title]") : null;
    const el = canShowTip(raw) ? raw : null;
    if (el === activeTipEl) return;
    hideHoverCard();
    if (!el) return;
    activeTipEl = el;
    tipTimer = setTimeout(() => {
      if (activeTipEl === el) showHoverCard(el);
    }, 180);
  });
  document.addEventListener("pointerout", (e) => {
    if (!activeTipEl) return;
    const next = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest("[data-tip-title]") : null;
    if (!next || next !== activeTipEl) hideHoverCard();
  });
  document.addEventListener("pointerdown", hideHoverCard);
  window.addEventListener("scroll", hideHoverCard, true);
}

init();
