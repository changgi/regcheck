/*!
 * app.js — Regcheck 화면. 셈은 regcheck.js, 이 파일은 입력·그리기·내보내기만 한다.
 */
import { analyze, toCsv, AXES, rowVerdict, classifyRow } from "./regcheck.js";
import { sample } from "../data/samples.js";

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const EN = document.documentElement.lang === "en";
const NF = new Intl.NumberFormat(EN ? "en-US" : "ko-KR");

let state = null;
let filter = "all";
let codeFilter = "all";

const d1 = (v) => Number(v).toFixed(1);
const clip = (s, n) => {
  const t = String(s || "");
  return t.length > n ? t.slice(0, n) + "…" : t;
};

const AXIS_GROUP = {
  basis: ["basis", "scope"],
  cost: ["cost"],
  alternative: ["alternative", "impact"],
  consult: ["consult", "sunset", "doc"],
};

const T = {
  ko: {
    ready: (s) => `규제안 ${NF.format(s.stats.rows)}건 · 부처 ${NF.format(s.stats.orgs)} · 분석서 미작성 ${NF.format(s.stats.riaMissing)} · 중복 미검토 ${NF.format(s.stats.overlapUnchecked)} · 기준 ${s.ruleDate}`,
    empty: "규제안 대장을 기다리는 중입니다.",
    noDoc: "판정할 대장이 없습니다.",
    badHeader: "머리글에서 규제명(또는 규제ID) 열을 찾지 못했습니다. 첫 줄에 열 이름을 적어 주세요.",
    emptyTable: "대장에 읽을 행이 없습니다.",
    scoreNote: (v) => `규칙 ${v} · 신호 8`,
    axesNote: (p) => `${p} / 8 신호`,
    sev: { high: "높음", med: "보통", low: "낮음" },
    noFindings: "지적한 자리가 없습니다. 남은 것은 이 대장으로 심사 일정과 의견수렴 결과를 확인하고, 시행 뒤 재검토 시점을 잡는 몫입니다.",
    axes: AXES.reduce((o, s) => ({ ...o, [s.key]: s.ko }), {}),
    code: {
      name_missing: { title: (d) => `규제명이 없는 행 ${NF.format(d.n)}건`, text: () => `무엇을 규제하는지 이름이 비어 있습니다. 이름이 없으면 심사안건으로 올릴 수도, 등록부에 남길 수도 없습니다.` },
      law_missing: { title: (d) => `근거 법령이 없는 행 ${NF.format(d.n)}건`, text: () => `규제는 법령등에 근거해야 합니다. 근거가 비어 있으면 권리 제한과 의무 부과의 출발점이 없습니다.` },
      law_article: { title: (d) => `근거에 조문이 없는 행 ${NF.format(d.n)}건`, text: (d) => `“${d.sample || "—"}” — 법령 이름만 있고 조문이 없습니다. 조문이 있어야 어느 조항을 어떻게 고치는지 심사할 수 있습니다.` },
      action_unknown: { title: (d) => `조치를 알아보지 못한 행 ${NF.format(d.n)}건`, text: (d) => `“${d.sample || "—"}” 같은 값을 알아보지 못했습니다. 신설·강화·완화·폐지 가운데 무엇인지 적으세요.` },
      target_missing: { title: (d) => `대상이 없는 행 ${NF.format(d.n)}건`, text: () => `누구에게 적용되는지 비어 있습니다. 대상이 없으면 규제의 범위도, 비용의 크기도 정할 수 없습니다.` },
      scale_missing: { title: (d) => `적용 규모가 없는 행 ${NF.format(d.n)}건`, text: () => `대상이 몇 명·몇 개사·몇 건인지 비어 있습니다. 규모가 없으면 비용과 편익을 비교할 수 없습니다.` },
      cost_missing: { title: (d) => `준수비용이 없는 행 ${NF.format(d.n)}건`, text: () => `피규제자가 부담할 비용이 비어 있습니다. 비용 없는 규제는 거의 없습니다.` },
      cost_zero: { title: (d) => `비용을 0으로 적은 행 ${NF.format(d.n)}건`, text: (d) => `“${d.sample || "—"}” — 비용이 0이라면 그 근거를 함께 적어야 합니다. 장비·인력·시간 가운데 무엇이 들지 않는지 확인하세요.` },
      benefit_missing: { title: (d) => `편익이 없는 행 ${NF.format(d.n)}건`, text: () => `기대 편익이 비어 있습니다. 비용만 있고 편익이 없으면 비교 분석이 성립하지 않습니다.` },
      basis_missing: { title: (d) => `비용·편익의 추정 근거가 없는 행 ${NF.format(d.n)}건`, text: () => `어떤 자료와 방법으로 비용과 편익을 추정했는지 비어 있습니다. 근거 없는 숫자는 심사에서 다시 묻습니다.` },
      alt_missing: { title: (d) => `대안 검토가 없는 행 ${NF.format(d.n)}건`, text: () => `규제 외의 수단(정보공개·경제적 유인·자율규제 등)을 검토한 기록이 없습니다. 규제가 유일한 답인지 확인해야 합니다.` },
      overlap_unchecked: { title: (d) => `기존규제 중복을 검토하지 않은 행 ${NF.format(d.n)}건`, text: () => `기존 규제와 겹치는지 확인한 결과가 없습니다. 겹치면 같은 의무를 두 번 지우게 됩니다.` },
      sme_missing: { title: (d) => `중소기업 영향을 보지 않은 행 ${NF.format(d.n)}건`, text: () => `중소기업·소상공인에 미치는 영향을 검토한 기록이 없습니다. 규모가 작을수록 같은 의무가 더 무겁습니다.` },
      compete_unchecked: { title: (d) => `경쟁 제한 요소를 보지 않은 행 ${NF.format(d.n)}건`, text: () => `경쟁을 제한하는 요소가 있는지 확인한 기록이 없습니다. 진입 규제는 시장 구조를 바꿉니다.` },
      notice_missing: { title: (d) => `의견수렴을 하지 않은 행 ${NF.format(d.n)}건`, text: (d) => `“${d.sample || "—"}” — 공고와 의견수렴 기록이 없습니다. 규제영향분석서는 입법예고 기간 동안 공표되어야 합니다.` },
      notice_short: { title: (d) => `공고 기간이 20일 미만인 행 ${NF.format(d.n)}건`, text: (d) => `“${d.sampleName || d.sample || "—"}” — ${d.sample ? `“${d.sample}”로 ` : ""}20일 기준에 못 미칩니다. 국민생활에 큰 영향을 주는 규제는 20일 이상 예고가 원칙입니다.` },
      opinions_missing: { title: (d) => `제출 의견 수가 없는 행 ${NF.format(d.n)}건`, text: () => `의견을 몇 건 받았는지 비어 있습니다. 0건이어도 0건이라고 적어야 수렴을 했는지 알 수 있습니다.` },
      start_missing: { title: (d) => `시행일이 없는 행 ${NF.format(d.n)}건`, text: () => `언제부터 적용되는지 비어 있습니다. 시행일이 없으면 준비 기간도 정할 수 없습니다.` },
      grace_missing: { title: (d) => `시행이 임박했는데 유예가 없는 행 ${NF.format(d.n)}건`, text: (d) => `“${d.sample || "—"}” — 60일 안에 시행되는데 유예기간이 없습니다. 대상자가 준비할 시간을 주거나, 시행일을 다시 보세요.` },
      sunset_missing: { title: (d) => `존속기한이 없는 행 ${NF.format(d.n)}건`, text: () => `존속기한 또는 재검토기한이 설정되지 않았습니다. 존속시켜야 할 명백한 사유가 없다면 기한을 두어야 합니다.` },
      sunset_over: { title: (d) => `존속기한이 5년을 넘는 행 ${NF.format(d.n)}건`, text: (d) => `“${d.sample || "—"}” — 5년을 넘습니다. 위반으로 단정하지는 않지만, 그 기간이 필요한 근거를 분석서에 적어야 합니다.` },
      ria_missing: { title: (d) => `규제영향분석서가 없는 행 ${NF.format(d.n)}건`, text: () => `분석서가 작성되지 않았습니다. 신설·강화 규제는 분석서와 함께 심사를 요청해야 합니다.` },
      self_missing: { title: (d) => `자체심사를 하지 않은 행 ${NF.format(d.n)}건`, text: () => `자체규제심사 기록이 없습니다. 분석 결과를 기초로 대상·범위·방법을 정하고 자체심사를 거쳐야 합니다.` },
      result_missing: { title: (d) => `심사 결과가 없는 행 ${NF.format(d.n)}건`, text: () => `원안·수정·보류·철회 가운데 무엇인지 비어 있습니다.` },
      result_open: { title: (d) => `심사가 끝나지 않은 행 ${NF.format(d.n)}건`, text: (d) => `“${d.sample || "—"}” — 보류이거나 결과가 미상입니다. 시행일이 지났다면 특히 확인하세요.` },
      owner_missing: { title: (d) => `담당부서가 없는 행 ${NF.format(d.n)}건`, text: () => `담당이 없으면 보완 요청을 어디로 보낼지 알 수 없습니다.` },
    },
    fixLost: (v) => `−${d1(v)}점`,
    fixEmpty: "잃은 점수가 없습니다. 남은 것은 이 대장으로 심사 일정과 의견수렴 결과를 확인하고 재검토 시점을 잡는 몫입니다.",
    fixNote: (n) => `${NF.format(n)}가지 확인`,
    next: {
      basis: "규제명과 근거 법령 조문, 조치(신설·강화·완화·폐지)를 행마다 채웁니다. 법령 이름만 있는 행에는 조문을 붙이세요.",
      scope: "대상과 적용 규모를 적습니다. 누구에게 어디까지인지가 정해져야 비용도 셀 수 있습니다.",
      cost: "준수비용과 편익을 같은 기준으로 적고, 어떤 자료와 방법으로 추정했는지 근거를 함께 남깁니다.",
      alternative: "규제 외 대안과 기존규제 중복 검토 결과를 붙입니다. 중소기업과 경쟁에 미치는 영향도 한 줄씩 남기세요.",
      impact: "중소기업·소상공인과 경쟁에 미치는 영향을 검토해 적습니다. 규모가 작을수록 같은 의무가 무겁습니다.",
      consult: "20일 이상 공고하고, 받은 의견 수와 처리 결과를 적습니다. 0건이어도 0건이라고 남기세요.",
      sunset: "시행일과 유예기간, 5년 안의 존속기한이나 재검토기한을 적습니다. 5년을 넘기려면 근거를 분석서에 남기세요.",
      doc: "규제영향분석서·자체심사·심사 결과·담당부서를 채웁니다. 보류라면 다음 심사 일정을 적으세요.",
    },
    report: (r) => [
      `규제안 ${NF.format(r.stats.rows)}건을 근거·목적, 대상·범위, 비용·편익, 대안·중복, 영향 분석, 의견수렴, 시행·일몰, 문서·심사의 여덟 신호에 견주었습니다(규칙 ${r.ruleDate}).`,
      `규제영향분석서가 없는 규제안은 ${NF.format(r.stats.riaMissing)}건, 의견수렴을 하지 않은 규제안은 ${NF.format(r.stats.noticeMissing)}건, 공고가 20일 미만인 규제안은 ${NF.format(r.stats.noticeShort)}건, 존속기한이 설정되지 않은 규제안은 ${NF.format(r.stats.sunsetMissing)}건, 5년을 넘는 규제안은 ${NF.format(r.stats.sunsetOver)}건입니다.`,
      `지적은 모두 ${NF.format(r.stats.findings)}가지(높음 ${NF.format(r.stats.highCount)}·보통 ${NF.format(r.stats.medCount)}·낮음 ${NF.format(r.stats.lowCount)})이며, 규제안 점수 평균은 ${d1(r.stats.avgRow)}점, 가장 낮은 규제안은 ${r.stats.worst ? `${r.stats.worst.i}번 “${r.stats.worst.title}” ${d1(r.stats.worst.score)}점` : "—"}입니다.`,
      `판정은 ${r.score.toFixed(1)} ${r.grade}입니다: ${AXES.map((s) => `${s.ko} ${d1(r.axes[s.key])}/${s.max}`).join(" · ")}.`,
      `이 도구는 대장에 적힌 글자와 수치만 셉니다. 규제의 타당성을 판단하지 않고 법령 해석을 대신하지 않습니다. 20일·5년은 기본값이며 기관의 규정과 최신 법령이 다른 값을 두면 그 값이 우선입니다. 이 페이지는 감사나 인사 평가가 아닙니다.`,
    ],
    copied: "복사했습니다.",
    copyFail: "복사하지 못했습니다. 문장을 골라 직접 복사해 주세요.",
    savedJson: "JSON을 저장했습니다.",
    savedCsv: "CSV를 저장했습니다.",
    savedTxt: "TXT를 저장했습니다.",
    fileBig: "파일이 2MB를 넘습니다. 필요한 부분만 붙여넣어 주세요.",
    fileOk: (n) => `${NF.format(n)}행을 읽었습니다.`,
    fileError: "파일을 읽지 못했습니다.",
    mapNote: (a) => `${NF.format(a)}행`,
    identNote: (n) => `${NF.format(n)}행`,
    identEmpty: "조건에 맞는 행이 없습니다.",
    identHint: (n) => (n ? `${NF.format(n)}행을 보여 줍니다. “근거·대상”은 규제명·근거 조문·대상이 빠진 행, “비용·편익”은 비용·편익·추정 근거가 빠진 행, “대안·영향”은 대안·중복·중소기업·경쟁 검토가 빠진 행, “수렴·일몰”은 공고·의견·시행일·존속기한·분석서가 빠진 행입니다.` : "—"),
    band: {
      ready: "심사에 올릴 수 있는 대장 — 남은 것은 시행 뒤 재검토",
      partial: "빈 칸이 있는 대장 — 비용과 대안부터",
      poor: "심사 요건을 갖추지 못한 대장 — 분석서부터 다시",
    },
    countCell: (n) => (n ? `${NF.format(n)}` : "0"),
    noData: "—",
  },
  en: {
    ready: (s) => `${NF.format(s.stats.rows)} rules · ${NF.format(s.stats.orgs)} owners · no analysis ${NF.format(s.stats.riaMissing)} · overlap unchecked ${NF.format(s.stats.overlapUnchecked)} · rules ${s.ruleDate}`,
    empty: "Waiting for a regulatory agenda.",
    noDoc: "No agenda to check.",
    badHeader: "No rule title (or rule ID) column was found in the header. Put the column names on the first line.",
    emptyTable: "The agenda has no readable row.",
    scoreNote: (v) => `rules ${v} · 8 signals`,
    axesNote: (p) => `${p} / 8 signals`,
    sev: { high: "High", med: "Medium", low: "Low" },
    noFindings: "Nothing was flagged. What remains is checking the review schedule and consultation outcome with this agenda, and setting the review date after commencement.",
    axes: AXES.reduce((o, s) => ({ ...o, [s.key]: s.en }), {}),
    code: {
      name_missing: { title: (d) => `${NF.format(d.n)} rows have no rule title`, text: () => `What the rule governs is blank. Without a title it cannot go on the agenda or into the register.` },
      law_missing: { title: (d) => `${NF.format(d.n)} rows have no legal basis`, text: () => `A rule needs a basis in law. Without it, the restriction of rights and the imposition of duties have no starting point.` },
      law_article: { title: (d) => `${NF.format(d.n)} rows name a law but no article`, text: (d) => `“${d.sample || "—"}” — the law is named but no article. The article is what the review can actually examine.` },
      action_unknown: { title: (d) => `${NF.format(d.n)} rows have an unrecognised action`, text: (d) => `“${d.sample || "—"}” could not be read. Write new, tighten, relax or abolish.` },
      target_missing: { title: (d) => `${NF.format(d.n)} rows name no addressees`, text: () => `Who the rule applies to is blank. Without addressees neither scope nor cost can be set.` },
      scale_missing: { title: (d) => `${NF.format(d.n)} rows have no scale`, text: () => `How many people, firms or cases are covered is blank. Without scale, cost and benefit cannot be compared.` },
      cost_missing: { title: (d) => `${NF.format(d.n)} rows have no compliance cost`, text: () => `The burden on the regulated is blank. Almost no rule is free.` },
      cost_zero: { title: (d) => `${NF.format(d.n)} rows state zero cost`, text: (d) => `“${d.sample || "—"}” — a zero needs its evidence: which equipment, staff and time are not required.` },
      benefit_missing: { title: (d) => `${NF.format(d.n)} rows have no benefit`, text: () => `Expected benefit is blank. With cost alone there is no comparison to review.` },
      basis_missing: { title: (d) => `${NF.format(d.n)} rows have no estimation basis`, text: () => `What data and method produced the cost and benefit is blank. Unsupported numbers come back at the review.` },
      alt_missing: { title: (d) => `${NF.format(d.n)} rows record no alternatives`, text: () => `No review of non-regulatory means (disclosure, economic incentives, self-regulation). The review has to know whether a rule is the only answer.` },
      overlap_unchecked: { title: (d) => `${NF.format(d.n)} rows did not check existing rules`, text: () => `No result on overlap with existing rules. Overlap makes the same duty paid twice.` },
      sme_missing: { title: (d) => `${NF.format(d.n)} rows did not consider SMEs`, text: () => `No review of the effect on small firms. The same duty weighs more on a smaller one.` },
      compete_unchecked: { title: (d) => `${NF.format(d.n)} rows did not consider competition`, text: () => `No check for competition-restricting elements. Entry rules change market structure.` },
      notice_missing: { title: (d) => `${NF.format(d.n)} rows record no consultation`, text: (d) => `“${d.sample || "—"}” — no notice or consultation. The impact analysis must be published during the legislative notice period.` },
      notice_short: { title: (d) => `${NF.format(d.n)} rows gave under 20 days of notice`, text: (d) => `“${d.sampleName || d.sample || "—"}” — ${d.sample ? `“${d.sample}” is ` : ""}below the 20-day line. Rules with a large effect on daily life are normally noticed for 20 days or more.` },
      opinions_missing: { title: (d) => `${NF.format(d.n)} rows do not record how many opinions came in`, text: () => `How many opinions were received is blank. Even zero should be written as zero.` },
      start_missing: { title: (d) => `${NF.format(d.n)} rows have no commencement date`, text: () => `When the rule starts is blank. Without it no preparation period can be set.` },
      grace_missing: { title: (d) => `${NF.format(d.n)} rules start soon with no grace period`, text: (d) => `“${d.sample || "—"}” — commencing within 60 days with no grace. Give the addressees time or move the date.` },
      sunset_missing: { title: (d) => `${NF.format(d.n)} rows set no sunset`, text: () => `No sunset or review date. Unless there is a clear reason to keep it, a rule needs a term.` },
      sunset_over: { title: (d) => `${NF.format(d.n)} rows set a term beyond five years`, text: (d) => `“${d.sample || "—"}” — over five years. Not treated as a violation, but the analysis must say why that long.` },
      ria_missing: { title: (d) => `${NF.format(d.n)} rows have no impact analysis`, text: () => `No regulatory impact analysis. A new or tightened rule goes to review with one.` },
      self_missing: { title: (d) => `${NF.format(d.n)} rows record no self-review`, text: () => `No self-review record. The scope and method should be set on the analysis and pass a self-review.` },
      result_missing: { title: (d) => `${NF.format(d.n)} rows have no review result`, text: () => `As proposed, revised, pending or withdrawn is blank.` },
      result_open: { title: (d) => `${NF.format(d.n)} reviews are still open`, text: (d) => `“${d.sample || "—"}” — pending or unknown. Check especially where the commencement date has passed.` },
      owner_missing: { title: (d) => `${NF.format(d.n)} rows name no owner`, text: () => `With no owner, nobody knows where a request for revision should go.` },
    },
    fixLost: (v) => `−${d1(v)} pts`,
    fixEmpty: "No points lost. What remains is checking the review schedule and consultation outcome with this agenda and setting the review date.",
    fixNote: (n) => `${NF.format(n)} to check`,
    next: {
      basis: "Fill the rule title, the law and article, and the action (new, tighten, relax, abolish) on every row. Add the article where only the law is named.",
      scope: "Record the addressees and the scale. Who and how far has to be settled before cost can be counted.",
      cost: "Record compliance cost and benefit on the same basis, with the data and method behind them.",
      alternative: "Attach the alternatives review and the overlap check. Add a line each on SMEs and competition.",
      impact: "Review and record the effect on small firms and on competition. The same duty weighs more on a smaller one.",
      consult: "Notice for 20 days or more, and record how many opinions came in and how they were handled. Write zero when it is zero.",
      sunset: "Record commencement, grace period and a term within five years. If it needs longer, put the reason in the analysis.",
      doc: "Fill the impact analysis, self-review, review result and owner. For a pending rule, record the next review date.",
    },
    report: (r) => [
      `${NF.format(r.stats.rows)} rules were judged on legal basis, scope, cost and benefit, alternatives and overlap, impact, consultation, commencement and sunset, and documents and review (rules ${r.ruleDate}).`,
      `${NF.format(r.stats.riaMissing)} rules have no impact analysis, ${NF.format(r.stats.noticeMissing)} recorded no consultation, ${NF.format(r.stats.noticeShort)} gave under 20 days of notice, ${NF.format(r.stats.sunsetMissing)} set no sunset and ${NF.format(r.stats.sunsetOver)} set a term beyond five years.`,
      `${NF.format(r.stats.findings)} kinds of finding were raised (${NF.format(r.stats.highCount)} high, ${NF.format(r.stats.medCount)} medium, ${NF.format(r.stats.lowCount)} low); the average rule scores ${d1(r.stats.avgRow)} and the weakest is ${r.stats.worst ? `#${r.stats.worst.i} “${r.stats.worst.title}” at ${d1(r.stats.worst.score)}` : "—"}.`,
      `The verdict is ${r.score.toFixed(1)} ${r.grade}: ${AXES.map((s) => `${s.en} ${d1(r.axes[s.key])}/${s.max}`).join(" · ")}.`,
      `This tool counts what the agenda says. It does not judge whether a rule is justified or interpret the law. 20 days and five years are defaults; institutional rules and the current statute prevail where they differ. This page is not an audit or a staff appraisal.`,
    ],
    copied: "Copied.",
    copyFail: "Could not copy. Select the text and copy it yourself.",
    savedJson: "JSON saved.",
    savedCsv: "CSV saved.",
    savedTxt: "TXT saved.",
    fileBig: "The file is over 2 MB. Paste only the part you need.",
    fileOk: (n) => `Read ${NF.format(n)} rows.`,
    fileError: "Could not read the file.",
    mapNote: (a) => `${NF.format(a)} rows`,
    identNote: (n) => `${NF.format(n)} rows`,
    identEmpty: "No row matches the filter.",
    identHint: (n) => (n ? `${NF.format(n)} rows shown. “Basis” is a row missing title, article or addressees; “Cost” a missing cost, benefit or estimation basis; “Alternatives” a missing alternatives, overlap, SME or competition review; “Consultation” a missing notice, opinions, commencement, sunset or analysis.` : "—"),
    band: {
      ready: "An agenda ready for review — what remains is the post-commencement review",
      partial: "An agenda with blanks — start with cost and alternatives",
      poor: "An agenda without the review requirements — start again from the analysis",
    },
    countCell: (n) => (n ? NF.format(n) : "0"),
    noData: "—",
  },
};

const t = T[EN ? "en" : "ko"];
const signalName = (key) => t.axes[key] || key;

function renderEmpty() {
  for (const id of ["#score", "#grade"]) $(id).textContent = "—";
  $("#gate").textContent = t.noDoc;
  $("#gate").dataset.pass = "0";
  for (const id of ["#c-high", "#c-med", "#c-low", "#k-rows", "#k-rooms", "#k-regulated", "#k-residue"]) $(id).textContent = "0";
  for (const id of ["#axis-bars", "#findings", "#row-chart", "#fix-cards", "#fix-list", "#report-body"]) $(id).innerHTML = "";
  $("#ident-table tbody").innerHTML = "";
  $("#map-note").textContent = "—";
  $("#ident-note").textContent = "—";
  $("#ident-hint").textContent = "—";
}

function run() {
  state = analyze($("#doc-text").value);
  render();
}

function render() {
  const r = state;
  if (!r || r.ok === false) {
    if (r && r.error === "header") $("#input-status").textContent = t.badHeader;
    else if (r && r.error === "empty") $("#input-status").textContent = t.emptyTable;
    renderEmpty();
    return;
  }
  $("#input-status").textContent = t.ready(r);
  $("#score").textContent = r.score.toFixed(1);
  $("#grade").textContent = r.grade;
  $("#grade").dataset.grade = r.grade;
  $("#score-note").textContent = t.scoreNote(r.ruleDate);
  const full = AXES.filter((s) => r.axes[s.key] >= s.max * 0.9).length;
  $("#axes-note").textContent = t.axesNote(full);
  $("#gate").textContent = t.band[r.band];
  $("#gate").dataset.pass = r.band === "ready" ? "1" : "0";
  $("#c-high").textContent = String(r.stats.highCount);
  $("#c-med").textContent = String(r.stats.medCount);
  $("#c-low").textContent = String(r.stats.lowCount);

  renderAxes(r);
  renderFindings(r);
  renderRowChart(r);
  renderRows(r);
  renderFixes(r);
  renderReport(r);
}

function renderAxes(r) {
  const box = $("#axis-bars");
  box.innerHTML = "";
  for (const s of AXES) {
    const v = r.axes[s.key];
    const row = document.createElement("div");
    row.className = "axis";
    row.dataset.on = v >= s.max * 0.9 ? "1" : "0";
    const name = document.createElement("span");
    name.className = "axis__name";
    name.textContent = signalName(s.key);
    const track = document.createElement("span");
    track.className = "axis__track";
    const fill = document.createElement("i");
    fill.style.width = `${Math.max(0, Math.min(100, (v / s.max) * 100))}%`;
    track.appendChild(fill);
    const val = document.createElement("span");
    val.className = "axis__val";
    val.textContent = `${v.toFixed(1)} / ${s.max}`;
    row.append(name, track, val);
    box.appendChild(row);
  }
}

function findingText(f) {
  const c = t.code[f.code] || { title: () => f.code, text: () => "" };
  const data = { ...f.data, n: f.rows.length || f.data.n || 0 };
  return { title: c.title(data), text: c.text(data) };
}

function renderFindings(r) {
  const box = $("#findings");
  box.innerHTML = "";
  const list = r.findings.filter((f) => filter === "all" || f.severity === filter);
  if (!list.length) {
    const li = document.createElement("li");
    li.className = "finding--empty";
    li.textContent = t.noFindings;
    box.appendChild(li);
    return;
  }
  for (const f of list) {
    const { title, text } = findingText(f);
    const li = document.createElement("li");
    li.dataset.sev = f.severity;
    const badge = document.createElement("span");
    badge.className = "sev";
    badge.dataset.sev = f.severity;
    badge.textContent = t.sev[f.severity];
    const body = document.createElement("div");
    body.className = "finding__body";
    const head = document.createElement("div");
    head.className = "finding__head";
    const h = document.createElement("b");
    h.className = "finding__title";
    h.textContent = title;
    head.appendChild(h);
    if (f.rows.length) {
      const where = document.createElement("span");
      where.className = "finding__line";
      where.textContent = EN
        ? `row ${f.rows.slice(0, 8).join(", ")}${f.rows.length > 8 ? ` +${f.rows.length - 8}` : ""}`
        : `행 ${f.rows.slice(0, 8).join(", ")}${f.rows.length > 8 ? ` 외 ${f.rows.length - 8}` : ""}`;
      head.appendChild(where);
    }
    const p = document.createElement("p");
    p.className = "finding__text";
    p.textContent = text;
    body.append(head, p);
    li.append(badge, body);
    box.appendChild(li);
  }
}

function renderRowChart(r) {
  const box = $("#row-chart");
  box.innerHTML = "";
  $("#map-note").textContent = t.mapNote(r.stats.rows);
  for (const row of r.rowScore) {
    const el = document.createElement("div");
    el.className = "srow";
    el.dataset.status = row.score >= 90 ? "ok" : row.score >= 75 ? "watch" : "tight";
    el.title = `${row.i}. ${row.title}`;
    const name = document.createElement("span");
    name.className = "srow__name";
    name.textContent = String(row.i).padStart(2, "0");
    const track = document.createElement("span");
    track.className = "srow__track";
    const fill = document.createElement("i");
    fill.style.width = `${Math.max(0, Math.min(100, row.score))}%`;
    track.appendChild(fill);
    const mark = document.createElement("b");
    mark.className = "srow__cap";
    mark.style.left = "90%";
    track.appendChild(mark);
    const val = document.createElement("span");
    val.className = "srow__val";
    val.textContent = d1(row.score);
    el.append(name, track, val);
    box.appendChild(el);
  }
  $("#k-rows").textContent = NF.format(r.stats.rows);
  $("#k-rooms").textContent = NF.format(r.stats.orgs);
  $("#k-regulated").textContent = t.countCell(r.stats.riaMissing);
  $("#k-residue").textContent = t.countCell(r.stats.overlapUnchecked);
}

function flagsOf(row) {
  const codes = classifyRow(row);
  const axes = new Set();
  for (const c of codes) axes.add(c);
  const inGroup = (g) => AXIS_GROUP[g];
  return {
    basis: [...codes].some((c) => ["name_missing", "law_missing", "law_article", "action_unknown", "target_missing", "scale_missing"].includes(c)),
    cost: [...codes].some((c) => ["cost_missing", "cost_zero", "benefit_missing", "basis_missing"].includes(c)),
    alternative: [...codes].some((c) => ["alt_missing", "overlap_unchecked", "sme_missing", "compete_unchecked"].includes(c)),
    consult: [...codes].some((c) => ["notice_missing", "notice_short", "opinions_missing", "start_missing", "grace_missing", "sunset_missing", "sunset_over", "ria_missing", "self_missing", "result_missing", "result_open", "owner_missing"].includes(c)),
  };
}

function renderRows(r) {
  const tb = $("#ident-table tbody");
  tb.innerHTML = "";
  const rows = r.rows.filter((row) => (codeFilter === "all" ? true : flagsOf(row)[codeFilter]));
  $("#ident-note").textContent = t.identNote(rows.length);
  $("#ident-hint").textContent = t.identHint(rows.length);
  if (!rows.length) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 6;
    td.textContent = t.identEmpty;
    tr.appendChild(td);
    tb.appendChild(tr);
    return;
  }
  for (const row of rows) {
    const verdict = rowVerdict(row, EN ? "en" : "ko");
    const f = flagsOf(row);
    const name = clip(row.nameRaw || row.idRaw || "—", 22);
    const action = [row.actionRaw, row.typeRaw].filter(Boolean).join(" · ") || t.noData;
    const law = clip(row.lawRaw || t.noData, 20);
    const money = [row.costRaw, row.benefitRaw].filter(Boolean).join(" / ") || t.noData;
    const consult = [row.noticeRaw, row.opinionsRaw].filter(Boolean).join(" · ") || t.noData;
    const cells = [
      [name, ""],
      [action, ""],
      [law, f.basis ? "bad" : ""],
      [money, f.cost ? "bad" : ""],
      [consult, f.consult ? "bad" : ""],
      [verdict, verdict === "정상" || verdict === "clear" ? "ok" : "bad"],
    ];
    const tr = document.createElement("tr");
    for (const [text, cls] of cells) {
      const td = document.createElement("td");
      td.textContent = String(text);
      if (cls) td.dataset.k = cls;
      tr.appendChild(td);
    }
    tb.appendChild(tr);
  }
}

function renderFixes(r) {
  const box = $("#fix-cards");
  box.innerHTML = "";
  const ranked = AXES.map((s) => ({ s, lost: Math.round((s.max - r.axes[s.key]) * 10) / 10 })).sort((x, y) => y.lost - x.lost);
  const top = ranked.filter((x) => x.lost > 0.05).slice(0, 3);
  if (!top.length) {
    const p = document.createElement("p");
    p.className = "hint";
    p.textContent = t.fixEmpty;
    box.appendChild(p);
  }
  top.forEach(({ s, lost }, i) => {
    const card = document.createElement("article");
    card.className = "fixcard";
    const num = document.createElement("span");
    num.className = "fixcard__num";
    num.textContent = String(i + 1).padStart(2, "0");
    const h = document.createElement("h3");
    h.textContent = signalName(s.key);
    const lostEl = document.createElement("span");
    lostEl.className = "fixcard__lost";
    lostEl.textContent = t.fixLost(lost);
    const next = document.createElement("p");
    next.className = "fixcard__next";
    const n = t.next[s.key];
    next.textContent = typeof n === "function" ? n(r) : n;
    card.append(num, h, lostEl, next);
    box.appendChild(card);
  });

  const ol = $("#fix-list");
  ol.innerHTML = "";
  for (const f of r.findings.slice(0, 12)) {
    const { title, text } = findingText(f);
    const li = document.createElement("li");
    li.textContent = `${title} — ${text}`;
    ol.appendChild(li);
  }
  $("#fix-note").textContent = t.fixNote(r.findings.length);
}

function renderReport(r) {
  const ol = $("#report-body");
  ol.innerHTML = "";
  for (const line of t.report(r)) {
    const li = document.createElement("li");
    li.textContent = line;
    ol.appendChild(li);
  }
}

function reportText() {
  if (!state || state.ok === false) return "";
  return t.report(state).map((l, i) => `${i + 1}. ${l}`).join("\n");
}

function jsonText(r) {
  const payload = {
    tool: "Regcheck",
    version: "1.0.0",
    ruleDate: r.ruleDate,
    generatedFor: "regulatory agenda and impact analysis ledger",
    score: r.score,
    grade: r.grade,
    band: r.band,
    axes: AXES.map((s) => ({ key: s.key, label: EN ? s.en : s.ko, score: r.axes[s.key], max: s.max })),
    stats: r.stats,
    findings: r.findings.map((f) => ({ code: f.code, severity: f.severity, rows: f.rows, data: f.data })),
    rows: r.rows.map((x) => ({
      row: x.i,
      id: x.idRaw,
      title: x.nameRaw,
      action: x.actionRaw,
      law: x.lawRaw,
      cost: x.costRaw,
      benefit: x.benefitRaw,
      notice: x.noticeRaw,
      start: x.startRaw,
      sunset: x.sunsetRaw,
      analysis: x.riaRaw,
      verdict: rowVerdict(x, EN ? "en" : "ko"),
    })),
  };
  return JSON.stringify(payload, null, 2);
}

function download(name, text, type) {
  const blob = new Blob([text], { type });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

async function copyText(text, statusEl) {
  try {
    await navigator.clipboard.writeText(text);
    statusEl.textContent = t.copied;
  } catch (e) {
    statusEl.textContent = t.copyFail;
  }
}

function useSample(kind, focus = true) {
  $("#doc-text").value = sample(kind, EN ? "en" : "ko");
  run();
  if (focus) $("#doc-text").focus({ preventScroll: true });
}

function wire() {
  $("#run-btn").addEventListener("click", run);
  $("#clear-btn").addEventListener("click", () => {
    $("#doc-text").value = "";
    state = null;
    renderEmpty();
    $("#input-status").textContent = t.empty;
    $("#doc-text").focus();
  });
  $("#sample-bad").addEventListener("click", () => useSample("bad"));
  $("#sample-bad-2").addEventListener("click", () => useSample("bad"));
  $("#sample-clean").addEventListener("click", () => useSample("clean"));

  $("#file-input").addEventListener("change", async (e) => {
    const file = (e.target.files || [])[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      $("#input-status").textContent = t.fileBig;
      return;
    }
    try {
      const text = await file.text();
      $("#doc-text").value = text;
      $("#input-status").textContent = t.fileOk(text.split(/\r?\n/).filter((l) => l.trim()).length - 1);
      run();
    } catch (err) {
      $("#input-status").textContent = t.fileError;
    }
  });

  $$(".seg").forEach((b) => {
    b.addEventListener("click", () => {
      filter = b.dataset.sev;
      $$(".seg").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      if (state && state.ok !== false) renderFindings(state);
    });
  });

  $$(".seg2[data-code]").forEach((b) => {
    b.addEventListener("click", () => {
      codeFilter = b.dataset.code;
      $$(".seg2[data-code]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      if (state && state.ok !== false) renderRows(state);
    });
  });

  $("#copy-report").addEventListener("click", () => copyText(reportText(), $("#report-status")));
  $("#export-json").addEventListener("click", () => {
    if (!state || state.ok === false) return;
    download("regcheck-report.json", jsonText(state), "application/json;charset=utf-8");
    $("#report-status").textContent = t.savedJson;
  });
  $("#export-csv").addEventListener("click", () => {
    if (!state || state.ok === false) return;
    download("regcheck-agenda.csv", toCsv(state, EN ? "en" : "ko"), "text/csv;charset=utf-8");
    $("#report-status").textContent = t.savedCsv;
  });
  $("#export-txt").addEventListener("click", () => {
    if (!state || state.ok === false) return;
    download("regcheck-report.txt", reportText() + "\n", "text/plain;charset=utf-8");
    $("#report-status").textContent = t.savedTxt;
  });
  $("#print-report").addEventListener("click", () => window.print());
}

wire();
useSample("bad", false);
