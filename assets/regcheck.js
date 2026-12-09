/*!
 * regcheck.js — 규제안·규제영향분석서 대장의 셈.
 * 화면(app.js)은 이 파일의 analyze·toCsv·AXES·classifyRow·rowVerdict 만 쓴다. 서버·외부 요청 없음.
 *
 * 근거는 다음이다(2026-12-10 확인).
 *  · 「행정규제기본법」 제7조①은 규제를 신설하거나 강화(존속기한 연장 포함)하려면 규제영향분석을
 *    하고 규제영향분석서를 작성하도록 하며, 그 항목에 규제의 필요성·목적 실현 가능성, 규제 외
 *    대체 수단과 기존규제 중복, 비용과 편익의 비교, 중소기업에 미치는 영향, 경쟁 제한 요소,
 *    규제 내용의 객관성·명료성, 존속기한·재검토기한의 설정 근거, 행정기구·인력·예산 소요,
 *    민원 구비서류·절차의 적정성을 둔다.
 *  · 같은 조 ②는 규제영향분석서를 입법예고(행정예고 포함) 기간 동안 국민에게 공표하고, 제출된
 *    의견을 검토해 보완하며, 의견을 낸 자에게 처리 결과를 알리도록 한다. 「행정절차법」 제46조에
 *    따른 행정예고는 국민생활에 큰 영향을 주는 사항 등에서 20일 이상이다.
 *  · 제8조②는 존속기한·재검토기한을 필요한 최소 기간으로 정하고 원칙적으로 5년을 초과할 수
 *    없다고 하며, 제8조③은 연장 시 6개월 전까지 심사를 요청하도록 한다. 제8조의2는 재검토
 *    결과보고서를 작성·보존·공개하도록 한다.
 *
 * 이 도구는 대장에 적힌 글자와 수치만 센다. 규제의 타당성을 판단하지 않고, 법령 해석을 대신하지
 * 않는다. 낮은 점수는 "심사 전에 이 칸을 다시 보라"는 뜻이며, 기준값(20일·5년)은 기본값이므로
 * 기관의 규정과 최신 법령이 다른 값을 두면 그 값이 우선이다.
 */

export const VERSION = "1.0.0";
export const RULE_DATE = "2026-12-10";

export const AXES = [
  { key: "basis", ko: "근거·목적", en: "Legal basis", max: 12 },
  { key: "scope", ko: "대상·범위", en: "Scope", max: 12 },
  { key: "cost", ko: "비용·편익", en: "Cost & benefit", max: 14 },
  { key: "alternative", ko: "대안·중복", en: "Alternatives & overlap", max: 14 },
  { key: "impact", ko: "영향 분석", en: "Impact", max: 12 },
  { key: "consult", ko: "의견수렴", en: "Consultation", max: 14 },
  { key: "sunset", ko: "시행·일몰", en: "Commencement & sunset", max: 12 },
  { key: "doc", ko: "문서·심사", en: "Documents & review", max: 10 },
];

const COLS = {
  id: ["규제id", "과제번호", "규제번호", "관리번호", "번호", "id", "rule id", "no"],
  name: ["규제명", "규제안", "과제명", "안건명", "name", "rule", "title"],
  law: ["근거법령", "근거", "법령", "법적근거", "law", "legal basis", "statute"],
  type: ["규제유형", "유형", "수단", "type", "instrument"],
  action: ["조치", "규제조치", "신설강화", "구분", "action", "measure"],
  target: ["대상", "규제대상", "적용대상", "target", "addressee", "addressees"],
  scale: ["규모", "적용규모", "대상수", "대상규모", "scale", "size", "population"],
  cost: ["준수비용", "비용", "피규제자부담", "연간비용", "cost", "compliance cost", "burden"],
  benefit: ["편익", "기대편익", "benefit"],
  basis: ["추정근거", "산출근거", "비용편익근거", "근거자료", "estimation", "evidence"],
  alt: ["대안", "대체수단", "대안검토", "alternative", "alternatives"],
  overlap: ["기존규제", "중복", "중복검토", "overlap", "duplicate", "existing rules"],
  sme: ["중소기업영향", "중소기업", "소상공인", "sme", "sme impact"],
  compete: ["경쟁제한", "경쟁", "competition"],
  notice: ["의견수렴", "공고기간", "행정예고", "입법예고", "notice", "consultation"],
  opinions: ["의견건수", "제출의견", "의견", "opinions", "comments"],
  start: ["시행일", "적용일", "effective", "effective date", "commencement"],
  grace: ["유예기간", "유예", "계도기간", "grace", "grace period", "phase-in"],
  sunset: ["존속기한", "일몰", "재검토기한", "sunset", "review date"],
  ria: ["규제영향분석서", "분석서", "영향분석서", "ria", "impact analysis"],
  self: ["자체심사", "자체규제심사", "self review", "self"],
  result: ["심사결과", "심사", "결과", "result", "outcome", "review result"],
  owner: ["담당부서", "담당", "소관", "부서", "owner", "department"],
  note: ["비고", "메모", "note", "remark"],
};

const norm = (s) => String(s == null ? "" : s).replace(/\s+/g, " ").trim();
const low = (s) => norm(s).toLowerCase();
const hkey = (s) => low(s).replace(/[\s·・.\-_/()[\]{}]/g, "");

const NONE = /^(없음|없|무|미기재|미정|미해당|해당\s*없음|해당없음|비해당|no|none|n|-|—|na|n\/a|not set|not applicable)$/i;

function splitLines(text) {
  return String(text || "").replace(/\r\n?/g, "\n").split("\n").filter((l) => l.trim() !== "");
}

function detectDelim(line) {
  const tabs = (line.match(/\t/g) || []).length;
  const commas = (line.match(/,/g) || []).length;
  return tabs > commas ? "\t" : ",";
}

export function parseCsvLine(line, delim) {
  const out = [];
  let cur = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') quoted = false;
      else cur += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === delim) { out.push(cur); cur = ""; }
    else cur += ch;
  }
  out.push(cur);
  return out.map((v) => v.trim());
}

function mapHeader(header) {
  const keys = header.map(hkey);
  const map = {};
  const used = new Set();
  for (const [field, aliases] of Object.entries(COLS)) {
    const idx = keys.findIndex((h, i) => !used.has(i) && aliases.some((a) => hkey(a) === h));
    if (idx >= 0) { map[field] = idx; used.add(idx); }
  }
  return map;
}

export function parseTable(text) {
  const lines = splitLines(text);
  if (!lines.length) return { ok: false, error: "empty" };
  const delim = detectDelim(lines[0]);
  const header = parseCsvLine(lines[0], delim);
  const map = mapHeader(header);
  if (map.name === undefined && map.id === undefined) return { ok: false, error: "header" };
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const cells = parseCsvLine(lines[i], delim);
    if (cells.every((c) => c === "")) continue;
    const pick = (k) => (map[k] === undefined ? "" : norm(cells[map[k]]));
    rows.push({
      i: rows.length + 1,
      line: i + 1,
      idRaw: pick("id"),
      nameRaw: pick("name"),
      lawRaw: pick("law"),
      typeRaw: pick("type"),
      actionRaw: pick("action"),
      targetRaw: pick("target"),
      scaleRaw: pick("scale"),
      costRaw: pick("cost"),
      benefitRaw: pick("benefit"),
      basisRaw: pick("basis"),
      altRaw: pick("alt"),
      overlapRaw: pick("overlap"),
      smeRaw: pick("sme"),
      competeRaw: pick("compete"),
      noticeRaw: pick("notice"),
      opinionsRaw: pick("opinions"),
      startRaw: pick("start"),
      graceRaw: pick("grace"),
      sunsetRaw: pick("sunset"),
      riaRaw: pick("ria"),
      selfRaw: pick("self"),
      resultRaw: pick("result"),
      ownerRaw: pick("owner"),
      noteRaw: pick("note"),
    });
    if (rows.length >= 2000) break;
  }
  if (!rows.length) return { ok: false, error: "empty" };
  return { ok: true, header, map, rows, delim };
}

/* ── 값 해석 ─────────────────────────────────────────── */
export function parseDate(raw) {
  const s = norm(raw);
  if (!s || NONE.test(low(s))) return null;
  let m = s.match(/(\d{4})\s*[-./년]\s*(\d{1,2})\s*[-./월]\s*(\d{1,2})/);
  if (m) return mkDate(+m[1], +m[2], +m[3]);
  m = s.match(/^(\d{4})(\d{2})(\d{2})$/);
  if (m) return mkDate(+m[1], +m[2], +m[3]);
  m = s.match(/(\d{1,2})\s*[-./월]\s*(\d{1,2})/);
  if (m) return mkDate(2026, +m[1], +m[2]);
  return null;
}

function mkDate(y, mo, d) {
  if (!(y >= 1900 && y <= 2100) || !(mo >= 1 && mo <= 12) || !(d >= 1 && d <= 31)) return null;
  const t = new Date(Date.UTC(y, mo - 1, d));
  if (t.getUTCMonth() !== mo - 1 || t.getUTCDate() !== d) return null;
  return { y, m: mo, d, iso: `${y}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`, t: t.getTime() };
}

export function dayDiff(from, to) {
  if (!from || !to) return null;
  return Math.round((to.t - from.t) / 86400000);
}

export function baseDate() {
  return parseDate(RULE_DATE);
}

/* 금액 — 12억원 · 3,500만원 · 120000000 을 원 단위로 읽는다. */
export function parseMoney(raw) {
  const s = norm(raw).replace(/,/g, "");
  if (!s || NONE.test(low(s))) return null;
  const m = s.match(/-?\d+(?:\.\d+)?/);
  if (!m) return null;
  let v = Number(m[0]);
  if (!Number.isFinite(v)) return null;
  const tail = s.slice(s.indexOf(m[0]) + m[0].length);
  if (/억/.test(tail)) v *= 100000000;
  else if (/만/.test(tail)) v *= 10000;
  else if (/천/.test(tail)) v *= 1000;
  else if (/\bbn\b|billion/i.test(tail)) v *= 1000000000;
  else if (/\bm\b|million/i.test(tail)) v *= 1000000;
  return Math.round(v);
}

/* 기간 — 20일 · 3개월 · 5년 을 일 단위로 읽는다. */
export function parseSpan(raw) {
  const s = norm(raw);
  if (!s || NONE.test(low(s))) return { kind: "none", days: null, years: null, text: s };
  if (/미설정|설정\s*안|없음|not\s*set|none/i.test(s)) return { kind: "none", days: null, years: null, text: s };
  const m = s.match(/(\d+(?:\.\d+)?)\s*(년|개월|달|주|일|months?|years?|days?|weeks?)/i);
  if (!m) {
    const n = s.match(/(\d+(?:\.\d+)?)/);
    if (!n) return { kind: "unknown", days: null, years: null, text: s };
    return { kind: "days", days: Number(n[1]), years: null, text: s };
  }
  const v = Number(m[1]);
  const u = m[2].toLowerCase();
  if (/년|year/.test(u)) return { kind: "years", days: Math.round(v * 365), years: v, text: s };
  if (/개월|달|month/.test(u)) return { kind: "months", days: Math.round(v * 30), years: v / 12, text: s };
  if (/주|week/.test(u)) return { kind: "weeks", days: Math.round(v * 7), years: null, text: s };
  return { kind: "days", days: Math.round(v), years: null, text: s };
}

export function parseAction(raw) {
  const s = norm(raw);
  if (!s || NONE.test(low(s))) return { kind: "none", text: "" };
  if (/폐지|철폐|abolish|repeal/i.test(s)) return { kind: "abolish", text: s };
  if (/완화|축소|relax|reduce/i.test(s)) return { kind: "relax", text: s };
  if (/강화|확대|tighten|strengthen/i.test(s)) return { kind: "tighten", text: s };
  if (/신설|도입|new|introduce/i.test(s)) return { kind: "new", text: s };
  if (/존속|연장|extend|renew/i.test(s)) return { kind: "extend", text: s };
  return { kind: "unknown", text: s };
}

/* 검토 여부 — 미검토·미실시는 no, 검토·확인·완료는 yes.
   중복·중소기업·경쟁 칸은 "없음"이 곧 "검토해서 없다"이므로 noneIsYes 로 읽는다. */
export function triState(raw, noneIsYes = false) {
  const s = norm(raw);
  if (!s) return "none";
  if (/미검토|미실시|안\s*함|하지\s*않|not\s*(done|reviewed|checked)|unchecked/i.test(s)) return "no";
  if (/검토|실시|완료|확인|있음|yes|done|reviewed|checked/i.test(s)) return "yes";
  if (noneIsYes && /없음|해당\s*없|no\s+(overlap|limitation|competition|smes?)/i.test(s)) return "yes";
  if (NONE.test(low(s))) return noneIsYes ? "yes" : "no";
  return "unknown";
}

export function parseNotice(raw) {
  const s = norm(raw);
  if (!s || NONE.test(low(s))) return { days: null, done: false, text: "" };
  if (/미실시|안\s*함|없음|no\b|none/i.test(s)) return { days: null, done: false, text: s };
  const sp = parseSpan(s);
  return { days: sp.days, done: sp.days !== null, text: s };
}

export function parseRia(raw) {
  const s = norm(raw);
  if (!s || NONE.test(low(s))) return "none";
  if (/미작성|없음|no\b|none|not\s*written/i.test(s)) return "no";
  if (/작성|있음|제출|yes|done|written/i.test(s)) return "yes";
  return "unknown";
}

export function hasArticle(raw) {
  return /제\s*\d+\s*조|§\s*\d+|조문|articl?e?\s*\.?\s*\d+|art\.?\s*\d+|sec\.?\s*\d+/i.test(norm(raw));
}

/* ── 한 행의 표시 ─────────────────────────────────────── */
export function rowTitle(row) {
  return norm(row.nameRaw) || norm(row.idRaw) || `#${row.i}`;
}

export function classifyRow(row) {
  return row.codes || new Set();
}

export const VERDICT_ORDER = ["name_missing", "law_missing", "cost_missing", "benefit_missing", "alt_missing", "notice_missing", "notice_short", "ria_missing", "target_missing", "sme_missing", "overlap_unchecked", "sunset_missing", "result_open", "clear"];

const VERDICT_LABEL = {
  name_missing: { ko: "규제명 없음", en: "no title" },
  law_missing: { ko: "근거 없음", en: "no basis" },
  cost_missing: { ko: "비용 없음", en: "no cost" },
  benefit_missing: { ko: "편익 없음", en: "no benefit" },
  alt_missing: { ko: "대안 없음", en: "no alternative" },
  notice_missing: { ko: "수렴 없음", en: "no consultation" },
  notice_short: { ko: "공고 부족", en: "short notice" },
  ria_missing: { ko: "분석서 없음", en: "no analysis" },
  target_missing: { ko: "대상 불명", en: "no scope" },
  sme_missing: { ko: "영향 미검토", en: "impact unchecked" },
  overlap_unchecked: { ko: "중복 미검토", en: "overlap unchecked" },
  sunset_missing: { ko: "일몰 없음", en: "no sunset" },
  result_open: { ko: "심사 미완", en: "review open" },
  clear: { ko: "정상", en: "clear" },
};

export function rowVerdict(row, lang = "ko") {
  const codes = classifyRow(row);
  for (const k of VERDICT_ORDER) if (codes.has(k)) return VERDICT_LABEL[k][lang];
  return VERDICT_LABEL.clear[lang];
}

export function gradeOf(score) {
  if (score >= 97) return "A+";
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

export function bandOf(score) {
  if (score >= 90) return "ready";
  if (score >= 70) return "partial";
  return "poor";
}

const SEV_OF = {
  name_missing: "high", law_missing: "high", law_article: "med", action_unknown: "low",
  target_missing: "high", scale_missing: "med",
  cost_missing: "high", cost_zero: "med", benefit_missing: "high", basis_missing: "med",
  alt_missing: "high", overlap_unchecked: "med",
  sme_missing: "med", compete_unchecked: "low",
  notice_missing: "high", notice_short: "high", opinions_missing: "med",
  start_missing: "med", grace_missing: "med",
  sunset_missing: "med", sunset_over: "med",
  ria_missing: "high", self_missing: "med", result_missing: "low", owner_missing: "low", result_open: "med",
};

const CODE_AXIS = {
  name_missing: "basis", law_missing: "basis", law_article: "basis", action_unknown: "basis",
  target_missing: "scope", scale_missing: "scope",
  cost_missing: "cost", cost_zero: "cost", benefit_missing: "cost", basis_missing: "cost",
  alt_missing: "alternative", overlap_unchecked: "alternative",
  sme_missing: "impact", compete_unchecked: "impact",
  notice_missing: "consult", notice_short: "consult", opinions_missing: "consult",
  start_missing: "sunset", grace_missing: "sunset", sunset_missing: "sunset", sunset_over: "sunset",
  ria_missing: "doc", self_missing: "doc", result_missing: "doc", owner_missing: "doc", result_open: "doc",
};

export function analyze(text) {
  const parsed = parseTable(text);
  if (!parsed.ok) return parsed;
  const base = baseDate();
  const rows = parsed.rows;

  for (const r of rows) {
    const codes = new Set();
    const start = parseDate(r.startRaw);
    const action = parseAction(r.actionRaw);
    const cost = parseMoney(r.costRaw);
    const benefit = parseMoney(r.benefitRaw);
    const notice = parseNotice(r.noticeRaw);
    const sunset = parseSpan(r.sunsetRaw);
    const grace = parseSpan(r.graceRaw);
    const ria = parseRia(r.riaRaw);
    const overlap = triState(r.overlapRaw, true);
    const sme = triState(r.smeRaw, true);
    const compete = triState(r.competeRaw, true);
    const self = triState(r.selfRaw);
    const opinions = parseHitsLike(r.opinionsRaw);
    const daysToStart = start ? dayDiff(base, start) : null;

    if (!norm(r.nameRaw)) codes.add("name_missing");
    if (!norm(r.lawRaw)) codes.add("law_missing");
    else if (!hasArticle(r.lawRaw)) codes.add("law_article");
    if (action.kind === "none" || action.kind === "unknown") codes.add("action_unknown");
    if (!norm(r.targetRaw)) codes.add("target_missing");
    if (!norm(r.scaleRaw)) codes.add("scale_missing");
    if (cost === null) codes.add("cost_missing");
    else if (cost === 0) codes.add("cost_zero");
    if (benefit === null) codes.add("benefit_missing");
    if (!norm(r.basisRaw)) codes.add("basis_missing");
    if (!norm(r.altRaw) || /^\s*(없음|미검토|미실시|none|no)\s*$|미검토|not\s*reviewed/i.test(r.altRaw)) codes.add("alt_missing");
    if (overlap !== "yes") codes.add("overlap_unchecked");
    if (sme !== "yes") codes.add("sme_missing");
    if (compete !== "yes") codes.add("compete_unchecked");
    if (!notice.done) codes.add("notice_missing");
    else if (notice.days !== null && notice.days < 20) codes.add("notice_short");
    if (opinions === null) codes.add("opinions_missing");
    if (!start) codes.add("start_missing");
    else if (daysToStart !== null && daysToStart >= 0 && daysToStart <= 60 && (grace.days === null || grace.days < daysToStart)) codes.add("grace_missing");
    if (sunset.kind === "none" || sunset.years === null) codes.add("sunset_missing");
    else if (sunset.years > 5) codes.add("sunset_over");
    if (ria !== "yes") codes.add("ria_missing");
    if (self !== "yes") codes.add("self_missing");
    if (!norm(r.resultRaw)) codes.add("result_missing");
    else if (/보류|미상|pending|open|unknown/i.test(r.resultRaw)) codes.add("result_open");
    if (!norm(r.ownerRaw)) codes.add("owner_missing");

    r.codes = codes;
    r.parsed = { start, action, cost, benefit, notice, sunset, grace, ria, overlap, sme, compete, self, opinions, daysToStart };
  }

  const byCode = new Map();
  for (const r of rows) {
    for (const c of r.codes) {
      if (!byCode.has(c)) byCode.set(c, []);
      byCode.get(c).push(r.i);
    }
  }
  const listOf = (code) => byCode.get(code) || [];
  const findings = [];
  const push = (code, extra = {}) => {
    const l = listOf(code);
    if (!l.length) return;
    findings.push({ code, severity: SEV_OF[code] || "med", rows: l, data: { n: l.length, ...extra } });
  };

  push("name_missing");
  push("law_missing");
  push("law_article", { sample: rows[listOf("law_article")[0] - 1]?.lawRaw || "" });
  push("action_unknown", { sample: rows[listOf("action_unknown")[0] - 1]?.actionRaw || "" });
  push("target_missing");
  push("scale_missing");
  push("cost_missing");
  push("cost_zero", { sample: rowTitle(rows[listOf("cost_zero")[0] - 1] || {}) });
  push("benefit_missing");
  push("basis_missing");
  push("alt_missing", { sample: rowTitle(rows[listOf("alt_missing")[0] - 1] || {}) });
  push("overlap_unchecked");
  push("sme_missing");
  push("compete_unchecked");
  push("notice_missing", { sample: rowTitle(rows[listOf("notice_missing")[0] - 1] || {}) });
  push("notice_short", { sample: rows[listOf("notice_short")[0] - 1]?.noticeRaw || "", sampleName: rowTitle(rows[listOf("notice_short")[0] - 1] || {}) });
  push("opinions_missing");
  push("start_missing");
  push("grace_missing", { sample: rowTitle(rows[listOf("grace_missing")[0] - 1] || {}) });
  push("sunset_missing");
  push("sunset_over", { sample: rows[listOf("sunset_over")[0] - 1]?.sunsetRaw || "" });
  push("ria_missing");
  push("self_missing");
  push("result_missing");
  push("result_open", { sample: rowTitle(rows[listOf("result_open")[0] - 1] || {}) });
  push("owner_missing");

  findings.sort((a, b) => ({ high: 0, med: 1, low: 2 }[a.severity] - { high: 0, med: 1, low: 2 }[b.severity]) || b.rows.length - a.rows.length);

  const axes = {};
  for (const s of AXES) {
    const hit = rows.filter((r) => [...r.codes].some((c) => CODE_AXIS[c] === s.key)).length;
    axes[s.key] = Math.round(s.max * (1 - hit / rows.length) * 10) / 10;
  }
  const score = Math.round(Object.values(axes).reduce((a, b) => a + b, 0) * 10) / 10;

  const rowScore = rows.map((r) => {
    const lostAxes = new Set([...r.codes].map((c) => CODE_AXIS[c]));
    let lost = 0;
    for (const s of AXES) if (lostAxes.has(s.key)) lost += s.max;
    return { i: r.i, score: Math.round(Math.max(0, 100 - lost) * 10) / 10, title: rowTitle(r) };
  });
  const avgRow = rows.length ? Math.round((rowScore.reduce((a, b) => a + b.score, 0) / rows.length) * 10) / 10 : 0;
  const worst = rowScore.slice().sort((a, b) => a.score - b.score)[0] || null;

  const counts = { high: 0, med: 0, low: 0 };
  for (const f of findings) counts[f.severity] += f.rows.length;

  const orgs = new Set(rows.map((r) => norm(r.ownerRaw)).filter(Boolean));

  const stats = {
    rows: rows.length,
    orgs: orgs.size,
    riaMissing: listOf("ria_missing").length,
    costMissing: listOf("cost_missing").length,
    overlapUnchecked: listOf("overlap_unchecked").length,
    noticeShort: listOf("notice_short").length,
    noticeMissing: listOf("notice_missing").length,
    sunsetMissing: listOf("sunset_missing").length,
    sunsetOver: listOf("sunset_over").length,
    newRules: rows.filter((r) => r.parsed.action.kind === "new").length,
    tighten: rows.filter((r) => r.parsed.action.kind === "tighten").length,
    relax: rows.filter((r) => r.parsed.action.kind === "relax").length,
    abolish: rows.filter((r) => r.parsed.action.kind === "abolish").length,
    findings: findings.length,
    highCount: counts.high,
    medCount: counts.med,
    lowCount: counts.low,
    avgRow,
    worst,
  };

  return { ok: true, ruleDate: RULE_DATE, rows, axes, score, grade: gradeOf(score), band: bandOf(score), findings, stats, rowScore };
}

/* 제출 의견 수 — 3 · 3건 · 12 를 읽는다. */
export function parseHitsLike(raw) {
  const s = norm(raw);
  if (!s || NONE.test(low(s))) return null;
  if (/미확인|모름|unknown|unchecked|\?/i.test(s)) return null;
  const m = s.replace(/,/g, "").match(/\d+/);
  return m ? Number(m[0]) : null;
}

export function toCsv(state, lang = "ko") {
  if (!state || state.ok === false) return "";
  const head = lang === "en"
    ? ["row", "id", "title", "action", "basis", "cost", "benefit", "notice", "start", "sunset", "ria", "verdict"]
    : ["행", "규제ID", "규제명", "조치", "근거법령", "준수비용", "편익", "의견수렴", "시행일", "존속기한", "분석서", "판정"];
  const esc = (v) => {
    const s = String(v == null ? "" : v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const lines = [head.join(",")];
  for (const r of state.rows) {
    lines.push([
      r.i, r.idRaw, r.nameRaw, r.actionRaw, r.lawRaw, r.costRaw, r.benefitRaw,
      r.noticeRaw, r.startRaw, r.sunsetRaw, r.riaRaw, rowVerdict(r, lang),
    ].map(esc).join(","));
  }
  return lines.join("\n") + "\n";
}
