/* Static Demo API Shim for FC Workbench when hosted on GitHub Pages (*.github.io / file:)
 * Zero effect on local Flask server (127.0.0.1:5050). Uses aggregate illustrative demo numbers only. */

export const IS_STATIC_DEMO =
  /\.github\.io$/i.test(window.location.hostname) || window.location.protocol === "file:";

const DEMO_CATALOG = {
  topics: [
    { id: "kb116_bom", name: "Kế hoạch 2027 · KB11.6 BOM (Demo)" },
    { id: "vung_2027", name: "Phân bổ 11 Vùng 2027 · Bảng k (Demo)" },
  ],
  runs: [
    {
      run_id: "261215_d13600_wo2620_gn33242_r310_v24",
      kind: "engine",
      pinned: { role: "ky_vong", label: "Chốt Kỳ vọng" },
      so_chinh: { "%NetWO / ending": 0.1142 },
    },
    {
      run_id: "261205_d13600_wo2811_gn33571_r343_b5",
      kind: "engine",
      pinned: { role: "base", label: "Chốt Nền Base" },
      so_chinh: { "%NetWO / ending": 0.1235 },
    },
    {
      run_id: "261205_d13443_wo2798_gn33161_r343_k5",
      kind: "engine",
      pinned: { role: "gn_kh", label: "Kịch bản GN=KH" },
      so_chinh: { "%NetWO / ending": 0.1228 },
    },
    {
      run_id: "261201_d13600_wo2673_gn33120_r315_v16",
      kind: "quickwin",
      pinned: { role: "bom", label: "BOM 12/2026" },
      so_chinh: { "%NetWO / ending": 0.1165 },
    },
  ],
  plan: {
    plan_sheets: ["KH_2027_BOM_v24", "KH_2027_Base_b5"],
    default_sheet: "KH_2027_BOM_v24",
  },
  configs: [
    { name: "forecast_config_template_kb2_v24r.xlsx", mtime: "15/12 16:40" },
    { name: "forecast_config_template_kb2_b5.xlsx", mtime: "05/12 18:20" },
    { name: "forecast_config_template_kb2_v16.xlsx", mtime: "01/12 12:05" },
  ],
  macro_scenarios: ["RR01_BASE", "RR02_MILD_STRESS", "RR03_TET_2027"],
};

const DEMO_CONFIG_PREVIEW = {
  file: "config/forecast_config_template_kb2_v24r.xlsx",
  model_settings: {
    run_open_balance: true,
    run_new_disbur: true,
    enable_seasonality: true,
    enable_rr_adjust: true,
    enable_cohort_curve_adjust: true,
    snapshot_yyyymm: 202611,
  },
  warnings: [],
  rr_adjust_count: 653,
  disbur_adjust_count: 130,
  rr_adjust: [
    { idx: 0, enabled: true, ym: "202710→202712", asset: "*", cus_ctr: "* / *", bucket: "B3 (REL)", val: "B4:-15.0%", note: "Tối ưu thu hồi cuối năm" },
    { idx: 1, enabled: true, ym: "202611→202612", asset: "*", cus_ctr: "* / *", bucket: "B3 (REL)", val: "B4:-15.0%", note: "Nhịp thu Q4 thực tế" },
    { idx: 2, enabled: true, ym: "*", asset: "Đăng ký Ô tô", cus_ctr: "Mới / *", bucket: "B0 (REL)", val: "B1:-10.0%", note: "Hiệu quả ma trận bậc hồ sơ DC08" },
    { idx: 3, enabled: true, ym: "202703→202704", asset: "Đăng ký xe máy", cus_ctr: "* / *", bucket: "B0 (REL)", val: "close_adj:-18.4%", note: "Giữ nhịp Close sau Tết 2027" },
    { idx: 4, enabled: true, ym: "202710→202712", asset: "Đăng ký xe máy", cus_ctr: "* / *", bucket: "B0 (REL)", val: "close_adj:-25.0%", note: "Đệm tăng trưởng dư nợ Q4" },
    { idx: 5, enabled: true, ym: "202701", asset: "Đăng ký xe máy", cus_ctr: "* / *", bucket: "B0 (REL)", val: "close_adj:-11.1%", note: "Điều chỉnh mùa vụ tháng 1" },
  ],
};

const DEMO_STAGE_PLAN = {
  tier: "quick_replay",
  tier_label: "Cấp 1 · Replay nhanh trên ma trận Run nền (~35 giây)",
  eta: "~35 giây",
  base_run: "261215_d13600_wo2620_gn33242_r310_v24",
  cli_preview: "python quick_fc.py --base 261215_d13600_wo2620_gn33242_r310_v24 --config forecast_config_template_kb2_v24r.xlsx --run ui_demo1",
  notes: [
    "Cùng Snapshot 202611 và nhóm MOB với Run nền → tái sử dụng toàn bộ ma trận chuyển trạng thái B1–B5.",
    "Tự động chạy cổng kiểm chuẩn fc_gate_replay (14 tiêu chí FCS) ngay sau khi xuất kết quả.",
  ],
  stages: [
    { id: "historical", code: "B1", name: "Historical", status: "reused", note: "Kế thừa Snapshot 202611" },
    { id: "statistics", code: "B2", name: "Statistics", status: "reused", note: "Kế thừa 19,3M dòng" },
    { id: "seasonal", code: "B3", name: "Seasonal", status: "reused", note: "Kế thừa Tết 2027" },
    { id: "baseline", code: "B4", name: "Baseline", status: "reused", note: "Kế thừa đường nền" },
    { id: "forecast_inputs", code: "B5", name: "Inputs", status: "reused", note: "Nạp nhanh P_snapshots" },
    { id: "forecast", code: "B6", name: "Replay FC", status: "run_next", note: "Áp rr_adjust mới (~28s)" },
    { id: "report", code: "B7", name: "Report & FCS", status: "run_next", note: "Xuất bảng & kiểm 14 chuẩn (~7s)" },
  ],
};

const DEMO_SENSITIVITY = {
  available: true,
  file: "sensitivity_2027_demo.xlsx",
  inherited_from: "261215_d13600_wo2620_gn33242_r310_v24",
  tong: [
    { driver: "B1_RFW", ten: "RFW B0→B1 (+1% rel)", dWO_per_1pct: 19.4 },
    { driver: "B4_R34", ten: "Roll B3→B4 (+1% rel)", dWO_per_1pct: 15.8 },
    { driver: "B2_R12", ten: "Roll B1→B2 (+1% rel)", dWO_per_1pct: 11.2 },
    { driver: "B3_R23", ten: "Roll B2→B3 (+1% rel)", dWO_per_1pct: 9.6 },
    { driver: "GN_NEW", ten: "Giải ngân mới (+1%)", dWO_per_1pct: 6.4 },
    { driver: "CLOSE_B0", ten: "Exit / %PAID B0 (+1% rel)", dWO_per_1pct: -8.9 },
  ],
};

function buildDemoReportData(runId, compareId, year) {
  const isBase = String(runId || "").includes("b5");
  const newWo = isBase ? 2811 : 2620;
  const rfw = isBase ? 0.0343 : 0.0310;
  const netwoPct = isBase ? 0.1235 : 0.1142;
  const gn = isBase ? 33571 : 33242;
  const months = [
    "202607", "202608", "202609", "202610", "202611", "202612",
    "202701", "202702", "202703", "202704", "202705", "202706",
    "202707", "202708", "202709", "202710", "202711", "202712",
  ];
  const statuses = months.map((m) => (Number(m) <= 202611 ? "A" : "F"));
  const rfwAct = [0.0362, 0.0355, 0.0341, 0.0332, 0.0318, null, null, null, null, null, null, null, null, null, null, null, null, null];
  const rfwFc = [null, null, null, null, 0.0318, 0.0316, 0.0324, 0.0335, 0.0314, 0.0309, 0.0308, 0.0306, 0.0307, 0.0305, 0.0306, 0.0304, 0.0303, 0.0302].map((v) => (v == null ? null : v + (isBase ? 0.0032 : 0)));
  const rfwPlan = months.map((_, i) => (i >= 5 ? 0.0312 : null));
  const rfwCmp = months.map((_, i) => (i >= 5 ? 0.0343 : null));
  const rfwMin = months.map(() => 0.0285);
  const rfwMax = months.map(() => 0.0392);

  return {
    meta: {
      run_id: runId || DEMO_CATALOG.runs[0].run_id,
      compare_run_id: compareId || DEMO_CATALOG.runs[1].run_id,
      year: year || 2027,
      kind: "engine",
      source_file: "Bản Demo Tĩnh (Dữ liệu tổng hợp minh họa)",
      filter: { asset: "ALL", cus: "ALL", ctr: "ALL" },
    },
    available_dims: {
      assets: ["Đăng ký xe máy", "Đăng ký Ô tô"],
      cus_list: ["Mới", "Cũ"],
      ctr_list: ["GHK", "GCK"],
    },
    overview: {
      years_label: { prev2: 2025, prev1: 2026, target: year || 2027 },
      cards: [
        { label: "Dư nợ DPD0 cuối kỳ", value: 13600, unit: "tỷ", is_pct: false, good_dir: "up", delta_prev1: 1840, plan: 13600 },
        { label: "Giải ngân cả năm", value: gn, unit: "tỷ", is_pct: false, good_dir: "up", delta_prev1: 3620, plan: 33242 },
        { label: "RFW B0→B1 bình quân", value: rfw, unit: "%", is_pct: true, good_dir: "down", delta_prev1: -0.0038, delta_cmp: rfw - 0.0343, plan: 0.0312 },
        { label: "New WO cả năm", value: newWo, unit: "tỷ", is_pct: false, good_dir: "down", delta_prev1: -112, delta_cmp: newWo - 2811, plan: 2673 },
        { label: "%NetWO / Ending", value: netwoPct, unit: "%", is_pct: true, good_dir: "down", delta_prev1: -0.0064, delta_cmp: netwoPct - 0.1235, plan: 0.1160 },
        { label: "Recovery thu hồi", value: 600, unit: "tỷ", is_pct: false, good_dir: "up", delta_prev1: 86, plan: 600 },
      ],
      table: [
        { label: "Giải ngân (tỷ)", is_pct: false, good_dir: "up", prev2: 26410, prev1: 29622, fc: gn, plan: 33242, cmp: 33571, delta_cmp: gn - 33571 },
        { label: "Dư nợ DPD0 cuối kỳ (tỷ)", is_pct: false, good_dir: "up", prev2: 10120, prev1: 11760, fc: 13600, plan: 13600, cmp: 13600, delta_cmp: 0 },
        { label: "RFW B0→B1 bình quân", is_pct: true, good_dir: "down", prev2: 0.0384, prev1: 0.0348, fc: rfw, plan: 0.0312, cmp: 0.0343, delta_cmp: rfw - 0.0343 },
        { label: "Roll B3→B4 bình quân", is_pct: true, good_dir: "down", prev2: 0.724, prev1: 0.701, fc: 0.680, plan: 0.685, cmp: 0.706, delta_cmp: -0.026 },
        { label: "New WO cả năm (tỷ)", is_pct: false, good_dir: "down", prev2: 2490, prev1: 2732, fc: newWo, plan: 2673, cmp: 2811, delta_cmp: newWo - 2811 },
        { label: "%NetWO / Ending", is_pct: true, good_dir: "down", prev2: 0.1290, prev1: 0.1206, fc: netwoPct, plan: 0.1160, cmp: 0.1235, delta_cmp: netwoPct - 0.1235 },
      ],
      standards: {
        verdict: "ĐẠT 14/14",
        items: [
          { code: "FCS-01", name: "Đồng nhất kế toán dòng chuyển bucket B0→B4", status: "PASS", detail: "Chênh lệch 0,000% trên toàn bộ 18 tháng." },
          { code: "FCS-02", name: "Kiểm biên lịch sử 24T trên từng ô Cohort × MOB", status: "WARN", detail: "3 ô đã giải trình LMDI (ảnh hưởng chính sách bậc Ô tô DC08)." },
          { code: "FCS-03", name: "Khớp tổng dư nợ DPD0 & NetLoan theo sổ OB + New", status: "PASS", detail: "Khớp 100% giữa bảng tổng và chi tiết 64 lớp." },
          { code: "FCS-04", name: "Đơn điệu theo hạng điểm A/B-Score & LTV", status: "PASS", detail: "Không đảo chiều phân tầng rủi ro." },
          { code: "FCS-05", name: "Biên mùa vụ Tết Nguyên Đán 2027 (T1–T3)", status: "PASS", detail: "Đúng độ lệch chuẩn mùa vụ 3 năm gần nhất." },
        ],
      },
    },
    breakdown: {
      rows: [
        { level: 0, label: "Toàn danh mục (2W + 4W)", gn: gn, share_gn: 1.0, dpd0_eom: 13600, rfw_fc: rfw, rfw_act12: 0.0348, new_wo: newWo, netwo_pct: netwoPct, delta_wo: newWo - 2811, rate_eff: -158, mix_eff: -33 },
        { level: 1, label: "Đăng ký xe máy (2W)", gn: 24810, share_gn: 0.746, dpd0_eom: 9640, rfw_fc: 0.0342, rfw_act12: 0.0378, new_wo: 2145, netwo_pct: 0.1280, delta_wo: -146, rate_eff: -124, mix_eff: -22 },
        { level: 2, label: "Xe máy · KH Mới", gn: 10920, share_gn: 0.328, dpd0_eom: 4210, rfw_fc: 0.0385, rfw_act12: 0.0412, new_wo: 1085, netwo_pct: 0.1410, delta_wo: -78, rate_eff: -69, mix_eff: -9 },
        { level: 2, label: "Xe máy · KH Cũ (Vay lại / Topup)", gn: 13890, share_gn: 0.418, dpd0_eom: 5430, rfw_fc: 0.0308, rfw_act12: 0.0349, new_wo: 1060, netwo_pct: 0.1170, delta_wo: -68, rate_eff: -55, mix_eff: -13 },
        { level: 1, label: "Đăng ký Ô tô (4W)", gn: 8432, share_gn: 0.254, dpd0_eom: 3960, rfw_fc: 0.0218, rfw_act12: 0.0256, new_wo: 475, netwo_pct: 0.0790, delta_wo: -45, rate_eff: -34, mix_eff: -11 },
      ],
    },
    transmission: {
      actual_12m: { rfw: 0.0355, tdh: 0.942, roll_b1_daily: 0.267, exit: 0.088 },
      layers: [
        { layer: "L0 · Baseline RR", rfw: 0.0348, delta_rfw: 0, new_wo: 2811 },
        { layer: "L1 · Mùa vụ & Tết 2027", rfw: 0.0352, delta_rfw: 0.0004, new_wo: 2838 },
        { layer: "L3 · Macro Shock", rfw: 0.0352, delta_rfw: 0, new_wo: 2838 },
        { layer: "L4–L7 · Chính sách & rr_adjust", rfw: rfw, delta_rfw: rfw - 0.0352, new_wo: newWo },
      ],
      bucket_funnel: [
        { name: "FPD9+", fc: 0.0195, act12: 0.0212 },
        { name: "B0→B1 (RFW)", fc: rfw, act12: 0.0355 },
        { name: "B1→B2", fc: 0.542, act12: 0.558 },
        { name: "B3→B4 (WO)", fc: 0.680, act12: 0.706 },
        { name: "Recovery", fc: 0.229, act12: 0.214 },
      ],
      early_warning: [
        { year: "2025", gn_ty: 26410, fpd9: 0.0238, fpd30: 0.0142, d30m3: 0.0445, d90m6: 0.0312, wo16: 0.0685, wo24: 0.0890 },
        { year: "2026", gn_ty: 29622, fpd9: 0.0210, fpd30: 0.0124, d30m3: 0.0402, d90m6: 0.0281, wo16: 0.0612, wo24: 0.0794 },
        { year: "2027 (FC)", gn_ty: gn, fpd9: 0.0195, fpd30: 0.0112, d30m3: 0.0368, d90m6: 0.0254, wo16: 0.0558, wo24: 0.0725 },
      ],
    },
    cohort: {
      mobs: [3, 6, 9, 12, 15, 18, 24],
      rows_half: [
        {
          label: "2025 H1", gn_ty: 12450,
          cells: [
            { mob: 3, cum: 0.008, inc: 0.004, is_fc: false, fcs_count: 0 },
            { mob: 6, cum: 0.029, inc: 0.007, is_fc: false, fcs_count: 0 },
            { mob: 9, cum: 0.049, inc: 0.007, is_fc: false, fcs_count: 0 },
            { mob: 12, cum: 0.064, inc: 0.005, is_fc: false, fcs_count: 0 },
            { mob: 15, cum: 0.076, inc: 0.004, is_fc: false, fcs_count: 0 },
            { mob: 18, cum: 0.084, inc: 0.003, is_fc: false, fcs_count: 0 },
            { mob: 24, cum: 0.092, inc: 0.002, is_fc: true, fcs_count: 0 },
          ],
        },
        {
          label: "2026 H1", gn_ty: 14210,
          cells: [
            { mob: 3, cum: 0.007, inc: 0.003, is_fc: false, fcs_count: 0 },
            { mob: 6, cum: 0.025, inc: 0.006, is_fc: false, fcs_count: 0 },
            { mob: 9, cum: 0.043, inc: 0.006, is_fc: true, fcs_count: 0 },
            { mob: 12, cum: 0.058, inc: 0.005, is_fc: true, fcs_count: 0 },
            { mob: 15, cum: 0.069, inc: 0.004, is_fc: true, fcs_count: 0 },
            { mob: 18, cum: 0.077, inc: 0.003, is_fc: true, fcs_count: 0 },
            { mob: 24, cum: 0.085, inc: 0.002, is_fc: true, fcs_count: 0 },
          ],
        },
        {
          label: "2027 H1 (FC)", gn_ty: 16120,
          cells: [
            { mob: 3, cum: 0.006, inc: 0.003, is_fc: true, fcs_count: 0 },
            { mob: 6, cum: 0.022, inc: 0.005, is_fc: true, fcs_count: 0 },
            { mob: 9, cum: 0.039, inc: 0.005, is_fc: true, fcs_count: 0 },
            {
              mob: 12, cum: 0.051, inc: 0.004, is_fc: true, fcs_count: 1,
              fcs_detail: {
                asset_type: "Đăng ký Ô tô", ctr_type_fc: "GHK", cus_new_old: "Mới", nam_cohort: "2027 H1",
                FC: 0.051, act_12T: 0.062, day: 0.053, dinh: 0.079, co: "Thấp hơn biên dưới 24T",
                giai_thich: "Hiệu quả chặn ô D–E × LTV > 62% theo ma trận bậc hồ sơ DC08 kéo RFW MOB2 giảm >60%.",
              },
            },
            { mob: 15, cum: 0.062, inc: 0.004, is_fc: true, fcs_count: 0 },
            { mob: 18, cum: 0.069, inc: 0.003, is_fc: true, fcs_count: 0 },
            { mob: 24, cum: 0.075, inc: 0.002, is_fc: true, fcs_count: 0 },
          ],
        },
      ],
      rows_monthly: [],
    },
    trending: {
      months,
      statuses,
      metrics: {
        rfw: { is_pct: true, actual: rfwAct, fc: rfwFc, plan: rfwPlan, cmp: rfwCmp, hist_min: rfwMin, hist_max: rfwMax },
        dpd0: {
          is_pct: false,
          actual: [10820, 11050, 11290, 11520, 11760, null, null, null, null, null, null, null, null, null, null, null, null, null],
          fc: [null, null, null, null, 11760, 11980, 12110, 12190, 12360, 12520, 12690, 12840, 12990, 13140, 13270, 13390, 13500, 13600],
          plan: months.map((_, i) => (i >= 5 ? 11980 + (i - 5) * 135 : null)),
          cmp: months.map((_, i) => (i >= 5 ? 11980 + (i - 5) * 135 : null)),
          hist_min: months.map(() => 9800),
          hist_max: months.map(() => 14200),
        },
        netloan: { is_pct: false, actual: [12200, 12450, 12700, 12950, 13200, null, null, null, null, null, null, null, null, null, null, null, null, null], fc: [null, null, null, null, 13200, 13480, 13620, 13710, 13900, 14090, 14280, 14450, 14620, 14790, 14950, 15100, 15240, 15380], plan: [], cmp: [], hist_min: [], hist_max: [] },
        gn: { is_pct: false, actual: [2410, 2480, 2550, 2610, 2680, null, null, null, null, null, null, null, null, null, null, null, null, null], fc: [null, null, null, null, 2680, 2760, 2620, 2480, 2740, 2760, 2790, 2810, 2820, 2830, 2840, 2850, 2860, 2842], plan: [], cmp: [], hist_min: [], hist_max: [] },
        paid: { is_pct: true, actual: [0.088, 0.089, 0.087, 0.088, 0.089, null, null, null, null, null, null, null, null, null, null, null, null, null], fc: [null, null, null, null, 0.089, 0.088, 0.086, 0.084, 0.087, 0.088, 0.088, 0.089, 0.088, 0.088, 0.089, 0.088, 0.089, 0.089], plan: [], cmp: [], hist_min: [], hist_max: [] },
        r34: { is_pct: true, actual: [0.712, 0.708, 0.704, 0.699, 0.695, null, null, null, null, null, null, null, null, null, null, null, null, null], fc: [null, null, null, null, 0.695, 0.690, 0.688, 0.685, 0.682, 0.680, 0.680, 0.679, 0.678, 0.678, 0.677, 0.677, 0.676, 0.676], plan: [], cmp: [], hist_min: [], hist_max: [] },
        nw: { is_pct: false, actual: [228, 224, 221, 219, 216, null, null, null, null, null, null, null, null, null, null, null, null, null], fc: [null, null, null, null, 216, 215, 218, 221, 219, 218, 217, 218, 219, 218, 218, 219, 218, 217], plan: [], cmp: [], hist_min: [], hist_max: [] },
      },
    },
  };
}

function jsonResponse(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

export function installFcStaticDemoFetch() {
  if (!IS_STATIC_DEMO || window.__fcStaticDemoInstalled) return;
  window.__fcStaticDemoInstalled = true;
  const origFetch = window.fetch.bind(window);

  window.fetch = async (input, init) => {
    const rawUrl = typeof input === "string" ? input : (input && input.url) || "";
    if (!rawUrl.startsWith("/api/")) return origFetch(input, init);

    const u = new URL(rawUrl, window.location.origin);
    const p = u.pathname;

    if (p === "/api/catalog") return jsonResponse(DEMO_CATALOG);
    if (p === "/api/configs/preview") return jsonResponse(DEMO_CONFIG_PREVIEW);
    if (p === "/api/pipeline/plan_stages") return jsonResponse(DEMO_STAGE_PLAN);
    if (p === "/api/bg_tasks") return jsonResponse({ tasks: [] });
    if (p === "/api/jobs") return jsonResponse({ jobs: [] });
    if (p === "/api/chat/sessions") return jsonResponse({ sessions: [] });

    const mSens = p.match(/^\/api\/runs\/([^/]+)\/sensitivity$/);
    if (mSens) return jsonResponse(DEMO_SENSITIVITY);

    const mRep = p.match(/^\/api\/runs\/([^/]+)\/report_data$/);
    if (mRep) {
      return jsonResponse(
        buildDemoReportData(
          decodeURIComponent(mRep[1]),
          u.searchParams.get("compare") || "",
          parseInt(u.searchParams.get("year") || "2027", 10)
        )
      );
    }

    const mArt = p.match(/^\/api\/runs\/([^/]+)\/artifacts$/);
    if (mArt) {
      return jsonResponse({
        files: [
          { name: "summary_report_2027_v24.xlsx", rel_path: "reports/summary_report_2027_v24.xlsx", ext: ".xlsx", size_kb: 418, mtime: "15/12 17:10" },
          { name: "fc_standards_14_gates.md", rel_path: "reports/fc_standards_14_gates.md", ext: ".md", size_kb: 24, mtime: "15/12 17:11" },
        ],
      });
    }

    if (p === "/api/configs/create_derived") {
      return jsonResponse({ ok: true, file: "forecast_config_ui_whatif_demo.xlsx", message: "Bản Demo tĩnh: đã mô phỏng tạo file Config mới." });
    }
    if (p === "/api/jobs/start" || p === "/api/chat/send") {
      return jsonResponse({ error: "Bản Demo tĩnh cho Team chỉ minh họa giao diện & dữ liệu mẫu; chạy Python/Claude thật khả dụng trên máy trạm nội bộ." }, 400);
    }

    return jsonResponse({ ok: true });
  };
}
