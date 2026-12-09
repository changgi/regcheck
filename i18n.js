/*!
 * i18n.js — KO/EN bilingual overlay, zero network requests. (i18n.template v2.1 런타임)
 *
 * Dictionary keys are Korean strings exactly as rendered; values are the English edition.
 * Language resolution: ?lang=ko|en → localStorage i18n-lang → timezone/language.
 */
(function () {
  'use strict';

  var DICT = {
"부처": "Owners",
"기준": "Rules",
"근거": "Basis",
"판정": "Verdict",
"신설": "New",
"낮음": "Low",
"높음": "High",
"강화": "Tighten",
"완화": "Relax",
"전체": "All",
"대장": "Agenda",
"버전": "Version",
"전송": "Sent",
"보통": "Medium",
"규제": "Rule",
"보고서": "Report",
"규제안": "Rules",
"규제별": "By rule",
"빈 칸": "Blanks",
"비우기": "Clear",
"할 일": "To do",
"의견수렴": "Consultation",
"대장 열": "columns",
"판정하기": "Check",
"대안·영향": "Alternatives",
"이 규제,": "This rule —",
"문장 복사": "Copy sentences",
"만든 사람": "Made by",
"대장 점수": "Agenda score",
"조치·유형": "Action & type",
"대상 불명": "No scope",
"심사 신호": "review signals",
"편익·대안": "Benefit, alternatives",
"여덟 신호": "Eight signals",
"대상·규모": "Scope",
"사용 안내": "Guide",
"공고 부족": "Short notice",
"확인 목록": "Checklist",
"수렴·일몰": "Consultation",
"근거·대상": "Basis",
"근거 조문": "Article",
"주요 섹션": "Main sections",
"판정 기준": "How it judges",
"비용·편익": "Cost & benefit",
"발견한 것": "What was found",
"일몰 미설정": "No sunset",
"CSV 저장": "Save CSV",
"규제안 대장": "Regulatory agenda",
"75점 미만": "below 75",
"중복 미검토": "Overlap unchecked",
"표본 규제안": "sample rules",
"분석서 없음": "No analysis",
"TXT 저장": "Save TXT",
"75–90점": "75–90",
"심각도 필터": "Severity filter",
"바닥글 링크": "Footer links",
"90점 이상": "90 and above",
"규제별 완성도": "Completeness per rule",
"JSON 저장": "Save JSON",
"06 — 기준": "06 — Rules",
"지적 21가지": "21 findings",
"분석서 미작성": "No analysis",
"내 대장 넣기": "Check my own agenda",
"01 — 대장": "01 — Agenda",
"02 — 판정": "02 — Verdict",
"바로 판정하기": "Try the sample",
"문제 유형 필터": "Issue filter",
"05 — 보고서": "05 — Report",
"인쇄 · PDF": "Print · PDF",
"03 — 규제별": "03 — By rule",
"04 — 할 일": "04 — To do",
"드론 비행 승인": "Drone flight approval",
"MIT 라이선스": "MIT licence",
"규제안 대장 점검": "Regulatory agenda check",
"16행 · 24열": "16 rows · 24 columns",
"개인정보 처리방침": "Privacy notice",
"대장 파일 고르기": "Choose an agenda file",
"근거부터 갖췄는가": "does it have its basis?",
"존속기한과 재검토": "Sunset and review",
"공고 20일 미만": "under 20 days' notice",
"Regcheck 홈": "Regcheck home",
"숫자에 조건을 붙여": "Numbers with their conditions",
"GitHub 저장소": "GitHub repository",
"이번에 바꿀 세 가지": "Three things to change now",
"기록물 보관시설 신고제": "Record storage notification",
"공표와 의견수렴 20일": "Publication and 20 days",
"규제안·근거·비용·의견": "Rule, basis, cost, opinions",
"규제안·규제영향분석서 대장": "Regulatory agenda",
"어느 규제안부터 다시 볼까": "Which rule to take up first",
"규제마다 한 줄이면 됩니다": "One line per rule is enough",
"표본 규제안 대장 판정 요약": "Sample agenda, verdict summary",
"표본 — 빈 칸이 많은 대장": "Sample — an agenda full of blanks",
"이 규제, 근거부터 갖췄는가": "This rule — does it have its basis?",
"규제안 대장 넣기로 바로 가기": "Skip to the agenda",
"규제영향분석서가 담아야 하는 것": "What the impact analysis must carry",
"표본 — 심사 요건을 갖춘 대장": "Sample — an agenda that meets the requirements",
"무엇을 세고, 무엇은 세지 않는가": "What is counted, what is not",
"이 규제안을 심사에 올려도 되는가": "Can this rule go to review?",
"· 외부 CDN 0 · 정적 페이지": "· zero external CDN · static page",
"Regcheck — 이 규제, 근거부터 갖췄는가": "Regcheck — this rule, does it have its basis?",
"표본 · 가상 3개 부처 2027년 규제안 대장": "Sample · fictional ministries, 2027 agenda",
"Regcheck 화면 — 규제안 대장의 여덟 신호 판정": "Regcheck screen — eight signals on a regulatory agenda",
"규제 조치 분포 — 신설 11 · 강화 3 · 완화 2": "Action distribution — 11 new, 3 tighten, 2 relax",
"© 2026 송창기 · MIT License · 개인정보 처리 없음": "© 2026 Song Chang-gi · MIT License · no personal data",
"근거·비용·대안·수렴·일몰·분석서. 규제안 대장을 규제 단위로 판정합니다.": "Basis, cost, alternatives, consultation, sunset, analysis. Judge a regulatory agenda rule by rule.",
"이 도구는 브라우저에서 규제안 대장을 판정합니다. JavaScript를 켜 주세요.": "This tool judges a regulatory agenda in your browser. Please enable JavaScript.",
"근거 조문, 비용과 편익, 대안과 중복, 의견수렴 20일, 존속기한 5년. 규제안 대장의 빈 칸을 행 번호로 짚습니다. 대장은 전송되지 않습니다.": "Article of law, cost and benefit, alternatives and overlap, 20 days of consultation, a five-year sunset. Point to the blanks in a regulatory agenda, row by row. Never sent.",
"몇 건 가운데 몇 건인지, 어떤 기준으로 보았는지를 함께 적습니다. 이 보고서는 규제의 타당성을 판단하지 않고, 심사에 올리기 전에 다시 볼 자리를 정리할 뿐입니다.": "Write how many out of how many, and against what rules. This report does not judge whether a rule is justified; it lists what to look at again before review.",
"규제안·규제영향분석서 대장을 여덟 신호와 견주어, 근거·대상·비용·대안·영향·수렴·일몰·문서의 빈 자리를 규제별로 짚는 정적 페이지입니다. 대장을 저장하거나 어디로 보내지 않습니다.": "A static page that compares a regulatory agenda against eight signals and points, rule by rule, to blanks in basis, scope, cost, alternatives, impact, consultation, sunset and documents. The agenda is neither stored nor sent anywhere.",
"규제안·규제영향분석서 대장을 여덟 신호로 판정합니다. 근거 조문, 대상과 규모, 비용과 편익, 대안과 중복, 중소기업·경쟁 영향, 의견수렴, 시행과 일몰, 분석서와 심사를 행 번호로 짚습니다. 대장은 브라우저를 떠나지 않습니다.": "Judge a regulatory agenda on eight signals. Point, row by row, to what is blank in the legal article, scope and scale, cost and benefit, alternatives and overlap, SME and competition impact, consultation, commencement and sunset, analysis and review. The agenda never leaves the browser.",
"낮은 점수는 “이 규제안을 그대로 심사에 올려도 되는지 다시 보라”는 뜻입니다. 규제 유형과 기관의 심사 절차에 따라 해당하지 않는 열이 있을 수 있습니다. 그때는 그 열을 빼고 기관의 기준으로 다시 보아야 합니다. 이 페이지는 법령 해석이나 규제의 타당성 판단을 대신하지 않습니다.": "A low score means “look again at whether this rule can go to review as it stands”. Rule types and review procedures differ between institutions, so some columns may not apply; drop those and judge by the institution's own rules. This page does not interpret the law or judge whether a rule is justified.",
"막대 하나가 규제안 한 건이고, 길이는 그 행에 근거·대상·비용·대안·영향·수렴·일몰·문서가 얼마나 붙었는지입니다. 점수가 낮은 행은 “심사에 그대로 올릴 수 없는 규제안”입니다. 아래 표에서 근거, 비용, 의견수렴, 판정을 나란히 놓고, 빈 칸이 많은 규제부터 담당 부서로 돌려보내세요.": "One bar is one rule, and its length is how much basis, scope, cost, alternatives, impact, consultation, sunset and documentation the row carries. A low row is a rule that cannot go to review as it stands. In the table below, put basis, cost, consultation and verdict side by side, and send the rules with the most blanks back to their owners.",
"머리글 예 — 규제ID, 규제명, 근거법령, 규제유형, 조치, 대상, 규모, 준수비용, 편익, 추정근거, 대안, 기존규제, 중소기업영향, 경쟁제한, 의견수렴, 의견건수, 시행일, 유예기간, 존속기한, 규제영향분석서, 자체심사, 심사결과, 담당부서, 비고. 열 이름이 조금 달라도 알아보고, 없는 열은 건너뜁니다.": "Header example — rule ID, title, legal basis, type, action, addressees, scale, compliance cost, benefit, estimation basis, alternatives, existing rules, SME impact, competition, consultation, opinions, commencement, grace period, sunset, impact analysis, self-review, review result, owner, note. Slightly different column names are recognised, and missing columns are skipped.",
"머리글 한 줄과 규제안 한 건당 한 줄입니다. 쉼표와 탭을 모두 받고, 엑셀에서 복사한 표를 붙여넣어도 됩니다. 조치는 신설·강화·완화·폐지, 의견수렴은 20일·30일·미실시, 존속기한은 5년·3년·미설정으로 적으세요. 준수비용과 편익은 12억원·3,500만원처럼 적어도 읽습니다. 대장은 브라우저 안에서만 읽습니다.": "One header line and one line per rule. Commas and tabs are both read, and a table copied from a spreadsheet can be pasted in. Write the action as new, tighten, relax or abolish; consultation as 20 days, 30 days or none; and the sunset as 5 years, 3 years or not set. Costs read as 12억원 or 3,500만원 as well as plain figures. The agenda is read only inside the browser.",
"같은 법 제8조②는 존속기한·재검토기한을 규제 목적을 이루는 최소 기간으로 정하고 원칙적으로 5년을 초과할 수 없다고 하며, 제8조③은 연장이 필요하면 기한의 6개월 전까지 심사를 요청하도록 합니다. 제8조의2는 재검토 결과보고서를 작성·보존·공개하도록 합니다. 이 도구는 5년을 넘는 기한을 위반으로 단정하지 않고 “설정 근거를 다시 보라”는 신호로 남깁니다.": "Article 8(2) requires the sunset or review term to be the minimum needed and, in principle, not to exceed five years, and Article 8(3) requires a review request six months before extension. Article 8-2 requires the review report to be written, kept and published. A term beyond five years is not treated as a violation here, but as a signal to look again at the reason for it.",
"점수를 가장 많이 잃은 신호부터 정합니다. 비용과 편익이 비어 있는 규제안은 추정 근거와 함께 채우고, 대안과 기존규제 중복이 미검토인 규제안은 심사 전에 검토 결과를 붙이며, 의견수렴이 20일에 못 미친 규제안은 재공고 일정을 잡습니다. 고친 뒤 같은 대장을 다시 넣어 점수와 지적 수가 어떻게 움직이는지 남기면, 다음 심사에서 같은 자리를 반복하지 않습니다.": "Start with the signal that lost the most. Fill cost and benefit together with the estimation basis; attach the alternatives and overlap review before the review meeting; and set a new notice schedule where consultation fell short of 20 days. Running the same agenda again after the fixes records how the score and the findings moved, so the next review does not repeat the same gap.",
"같은 조 ②는 규제영향분석서를 입법예고(행정예고 포함) 기간 동안 국민에게 공표하고, 제출된 의견을 검토해 분석서를 보완하며, 의견을 낸 자에게 처리 결과를 알리도록 합니다. 「행정절차법」 제46조에 따른 행정예고는 국민생활에 큰 영향을 주는 사항 등에서 20일 이상입니다. 이 도구는 공고 기간이 20일 미만이면 “공고 부족”으로 남깁니다. 기관의 규정이 다른 값을 두면 그 값이 우선입니다.": "Article 7(2) requires the impact analysis to be published during the legislative notice period (including administrative notice), the opinions received to be reviewed and the analysis amended, and the outcome to be sent back to those who commented. Administrative notice under Article 46 of the Administrative Procedures Act runs 20 days or more for matters with a large effect on daily life. Under 20 days is recorded here as short notice. Where institutional rules set another value, that value prevails.",
"「행정규제기본법」 제7조①은 규제를 신설하거나 강화(존속기한 연장 포함)하려면 규제영향분석을 하고 분석서를 작성하도록 하며, 그 항목에 규제의 필요성과 목적 실현 가능성, 규제 외 대체 수단과 기존규제 중복, 비용과 편익의 비교, 중소기업에 미치는 영향, 경쟁 제한 요소, 내용의 객관성·명료성, 존속기한·재검토기한의 설정 근거, 행정기구·인력·예산 소요, 민원 구비서류·절차의 적정성을 둡니다. 이 도구는 그 항목을 대장의 열로 옮겼습니다.": "Article 7(1) of the Administrative Regulations Framework Act requires a regulatory impact analysis and written analysis before a rule is introduced or tightened (including extension of its term), covering necessity and the feasibility of the objective, non-regulatory alternatives and overlap with existing rules, comparison of costs and benefits, effect on SMEs, competition-restricting elements, objectivity and clarity, the reason for the sunset or review term, administrative organisation, staff and budget, and the adequacy of required documents and procedures. This tool turns those items into the columns of an agenda.",
"여덟 신호는 각각 다른 질문을 합니다. 근거·목적은 근거 법령 조문과 조치가 있는가, 대상·범위는 누구에게 어디까지인지 특정됐는가, 비용·편익은 준수비용과 편익을 같은 기준으로 비교했는가, 대안·중복은 규제 외 수단과 기존규제를 검토했는가, 영향 분석은 중소기업과 경쟁에 미치는 영향을 보았는가, 의견수렴은 20일 이상 공표하고 의견을 받았는가, 시행·일몰은 시행일·유예와 5년 안의 존속기한이 있는가, 문서·심사는 분석서·자체심사·심사 결과·담당이 남았는가입니다. 각 신호는 그 신호에 걸린 행의 비율만큼 점수를 잃습니다.": "The eight signals ask different questions. Legal basis: is there a law, an article and an action? Scope: who is covered and how far? Cost and benefit: are they compared on the same basis? Alternatives and overlap: were non-regulatory means and existing rules reviewed? Impact: were SMEs and competition considered? Consultation: was the analysis published for 20 days or more and were opinions taken? Commencement and sunset: are there a date, a grace period and a term within five years? Documents and review: are the analysis, self-review, result and owner recorded? Each signal loses points in proportion to the rows it catches.",
"규제안과 규제영향분석서 대장을 여덟 신호와 견줍니다. 규제명과 근거 법령 조문, 대상과 규모, 준수비용과 편익, 추정 근거, 대안과 기존규제 중복, 중소기업·경쟁 영향, 의견수렴 기간과 의견 수, 시행일과 유예, 존속기한, 분석서와 자체심사 가운데 비어 있거나 어긋난 자리를 행 번호로 먼저 짚습니다. 규제는 국민과 기업의 권리를 제한하고 의무를 부과하는 일이므로, 근거와 비용과 대안이 문서에 남아야 합니다. 심사에 올리기 전에, 또는 규제영향분석서를 닫기 전에 한 번 돌려 보세요. 대장은 저장되지도 전송되지도 않습니다.": "Regcheck compares a regulatory agenda and impact analyses against eight signals. It first points, row by row, to what is blank or out of line: the rule title and legal article, addressees and scale, compliance cost and benefit, the estimation basis, alternatives and overlap with existing rules, SME and competition impact, the consultation period and number of opinions, commencement and grace period, the sunset, the analysis and the self-review. A rule restricts rights and imposes duties, so its basis, cost and alternatives have to be in the document. Run it before the review meeting, or before closing the impact analysis. The agenda is neither stored nor sent."
};
  var RULES = [];
  var TITLE_EN = "Regcheck — this rule, does it have its basis?";
  var META_EN = {"og:locale": "en_US", "og:title": "Does this rule have its basis?", "og:description": "Article of law, cost and benefit, alternatives and overlap, 20 days of consultation, a five-year sunset. Find the blanks in a regulatory agenda, rule by rule. Never sent.", "twitter:title": "Regcheck — does this rule have its basis?", "twitter:description": "Basis, cost, alternatives, consultation, sunset, analysis. Judge a regulatory agenda rule by rule.", "og:image:alt": "Regcheck screen — eight signals on a regulatory agenda"};
  var SITE_CSS = "";

  var KO = /[\uac00-\ud7af]/;
  var KO_G = /[\uac00-\ud7af]/g;
  var LS_KEY = 'i18n-lang';
  var BOT = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|pinterest|kakaotalk|telegrambot|whatsapp|discordbot/i;

  var script = document.currentScript || document.querySelector('script[src*="i18n.js"]');
  var ds = (script && script.dataset) || {};
  var slotSel = ds.slot || '';
  var baseLang = (ds.base || 'ko').toLowerCase().slice(0, 2) === 'en' ? 'en' : 'ko';
  if (ds.key) LS_KEY = ds.key;

  var params = null;
  try { params = new URLSearchParams(location.search); } catch (e) { params = null; }

  function paramLang() {
    try {
      var v = String((params && params.get('lang')) || '').toLowerCase();
      return v === 'en' || v === 'ko' ? v : '';
    } catch (e) { return ''; }
  }

  function storedLang() {
    try {
      var v = String(localStorage.getItem(LS_KEY) || '').toLowerCase();
      return v === 'en' || v === 'ko' ? v : '';
    } catch (e) { return ''; }
  }

  function remember(lang) {
    try { localStorage.setItem(LS_KEY, lang); } catch (e) { /* private mode */ }
  }

  function autoLang() {
    try {
      if (BOT.test(navigator.userAgent || '')) return baseLang;
      var tz = '';
      try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { tz = ''; }
      var nav = String(navigator.language || navigator.userLanguage || '').toLowerCase();
      if (tz === 'Asia/Seoul' || nav.indexOf('ko') === 0) return 'ko';
      return 'en';
    } catch (e) { return baseLang; }
  }

  var qLang = paramLang();
  var lang, source;
  if (qLang) {
    lang = qLang;
    source = 'url';
    remember(lang);          // a shared ?lang=en link keeps its language on later pages
  } else {
    var s = storedLang();
    if (s) { lang = s; source = 'stored'; }
    else { lang = autoLang(); source = 'auto'; }
  }
  var isEN = lang === 'en';

  /* 계열 내비(hub-nav.js)가 실행 순서와 무관하게 같은 언어를 보도록 즉시 동기화한다. */
  try {
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('data-i18n-source', source);
  } catch (e) { /* noop */ }

  function norm(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }

  function lookup(s) {
    var k = norm(s);
    if (!k || !KO.test(k)) return null;
    return Object.prototype.hasOwnProperty.call(DICT, k) ? DICT[k] : null;
  }

  /* Dynamic strings (counts, dates, numbers) — an ordered rule list per site. */
  /* 억원 → KRW with a readable magnitude (437억원 → KRW 43.7bn, 74,000억원 → KRW 7.4tn). */
  function eok(n) {
    if (!isFinite(n)) return null;
    var v, u;
    if (n >= 10000) { v = n / 10000; u = 'tn'; }
    else if (n >= 10) { v = n / 10; u = 'bn'; }
    else { v = n * 100; u = 'm'; }
    var d = v >= 100 ? 0 : 1;
    return 'KRW ' + v.toFixed(d).replace(/\.0$/, '') + u;
  }

  function ruleify(s) {
    if (!KO.test(s)) return null;
    var out = s;
    for (var i = 0; i < RULES.length; i++) {
      var r = RULES[i], fmt = r[3] || '';
      try {
        if (fmt === 'eok') {
          out = out.replace(new RegExp(r[0], r[1] || 'g'), function (m, g1) {
            var t = eok(parseFloat(String(g1).replace(/,/g, '')));
            return t == null ? m : t;
          });
        } else {
          out = out.replace(new RegExp(r[0], r[1] || 'g'), r[2]);
        }
      } catch (e) { /* noop */ }
    }
    /* Accept a partial rule pass when most of the Korean is gone — the echo of a
       user's own query (?q=진료기록부) legitimately stays in Korean. */
    if (out === s) return null;
    var before = (s.match(KO_G) || []).length, after = (out.match(KO_G) || []).length;
    return !after || after <= before * 0.4 ? out : null;
  }

  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt', 'aria-description'];

  function applyAttrs(root) {
    var els = root.querySelectorAll('[placeholder],[aria-label],[title],[alt],[aria-description]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i], tag = (el.tagName || '').toLowerCase();
      if (tag === 'script' || tag === 'style') continue;
      for (var j = 0; j < ATTRS.length; j++) {
        var a = ATTRS[j], v = el.getAttribute(a);
        if (!v || !KO.test(v)) continue;
        var t = lookup(v) || ruleify(v);
        if (t != null) el.setAttribute(a, t);
      }
    }
  }

  /* A text node inside <pre>/<code> can hold several lines; translate line by line so the
     terminal layout and its indentation survive. */
  function applyLines(n) {
    var raw = n.nodeValue;
    if (raw.indexOf('\n') < 0) return null;
    var lines = raw.split('\n'), hit = false;
    for (var i = 0; i < lines.length; i++) {
      var m = lines[i].match(/^(\s*)([\s\S]*?)(\s*)$/);
      if (!m || !KO.test(m[2])) continue;
      var t = lookup(m[2]) || ruleify(m[2]);
      if (t != null) { lines[i] = m[1] + t + m[3]; hit = true; }
    }
    return hit ? lines.join('\n') : null;
  }

  function applyTextNodes(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var jobs = [], n, t, r;
    while ((n = walker.nextNode())) {
      if (!n.nodeValue || !KO.test(n.nodeValue)) continue;
      var parent = (n.parentNode && n.parentNode.nodeName || '').toLowerCase();
      if (parent === 'script' || parent === 'style') continue;   /* JS/CSS 문자열은 건드리지 않는다 */
      t = lookup(n.nodeValue);
      if (t != null) { jobs.push([n, t, 1]); continue; }
      var pl = applyLines(n);
      if (pl != null) { jobs.push([n, pl, 0]); continue; }
      r = ruleify(n.nodeValue);
      if (r != null) jobs.push([n, r, 0]);
    }
    for (var i = 0; i < jobs.length; i++) {
      if (!jobs[i][2]) { jobs[i][0].nodeValue = jobs[i][1]; continue; }
      var raw = jobs[i][0].nodeValue;
      var lead = (raw.match(/^\s*/) || [''])[0];
      var trail = (raw.match(/\s*$/) || [''])[0];
      jobs[i][0].nodeValue = lead + jobs[i][1] + trail;
    }
  }

  /* Block pass: a sentence split by inline markup (<b>, <br>, <em>) is matched whole.
     Only an element that holds Korean in its *own* text nodes qualifies — a decorative
     container (<div class="ph"><span class="dots">…</span><b>실측 규모</b></div>) whose
     Korean sits inside styled children keeps its structure; the child is translated by
     the text-node pass instead. Interactive or media descendants are never replaced
     unless the EN edition carries its own <a>/<button> markup. */
  var BLOCK_SEL = 'h1,h2,h3,h4,h5,h6,p,li,td,th,summary,figcaption,dt,dd,blockquote,caption,label,div,strong,em,b,small';
  var GUARD = 'a,button,input,select,textarea,img,svg,video,iframe,audio,[role="button"],[onclick]';

  function ownText(el) {
    var s = '';
    for (var n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3) s += n.nodeValue;
    }
    return s;
  }

  function applyBlocks(root) {
    var els = root.querySelectorAll(BLOCK_SEL);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el.children.length) continue;
      if (!KO.test(ownText(el))) continue;
      if (!KO.test(el.textContent)) continue;
      var t = lookup(el.innerText) || lookup(el.textContent);
      if (t == null) continue;
      if (el.querySelector(GUARD) && t.indexOf('<a ') === -1 && t.indexOf('<button') === -1) continue;
      el.innerHTML = t;
    }
  }

  function setMeta() {
    if (!isEN) return;
    if (TITLE_EN && document.title !== TITLE_EN) document.title = TITLE_EN;
    for (var k in META_EN) {
      if (!Object.prototype.hasOwnProperty.call(META_EN, k)) continue;
      var el = document.querySelector('meta[name="' + k + '"],meta[property="' + k + '"]');
      if (el) el.setAttribute('content', META_EN[k]);
    }
  }

  var applying = false;
  function applyAll() {
    if (applying) return;
    applying = true;
    try {
      if (document.body) {
        applyBlocks(document.body);
        applyTextNodes(document.body);
        applyAttrs(document.body);
      }
      setMeta();
    } finally { applying = false; }
  }

  /* ── KO/EN control — header slot, fixed pill as fallback ─────────────────── */
  var CSS = '' +
    '.ls{--ls-line:rgba(127,127,127,.42);--ls-hover:rgba(127,127,127,.14);--ls-on:rgba(127,127,127,.20);' +
    '--ls-ink:#0f172a;color:var(--ls-ink);' +
    'display:inline-flex;align-items:center;gap:0;flex:0 0 auto;padding:2px;border:1px solid var(--ls-line);' +
    'border-radius:999px;font:800 12px/1 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;' +
    'letter-spacing:.04em;vertical-align:middle}' +
    '.ls[data-ink="light"]{--ls-ink:#f5f7fa;--ls-line:rgba(255,255,255,.46);--ls-hover:rgba(255,255,255,.16);--ls-on:rgba(255,255,255,.24)}' +
    '.ls a{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:0 10px;' +
    'border-radius:999px;color:var(--ls-ink);text-decoration:none;transition:background-color .18s,color .18s}' +
    '.ls a:hover{background:var(--ls-hover)}' +
    '.ls a:focus-visible{outline:2px solid currentColor;outline-offset:2px}' +
    '.ls a[aria-current="true"]{background:var(--ls-on);text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:2px}' +
    '.ls-sep{width:1px;height:14px;background:var(--ls-line)}' +
    '.ls .ls-d{display:contents}' +
    '.ls .ls-m{display:none}' +
    '@media (max-width:640px){.ls .ls-d{display:none}.ls .ls-m{display:inline-flex}}' +
    /* 떠 있는 필: backdrop-filter/transform 이 걸린 헤더 안에서는 position:fixed 의 기준이
       그 헤더가 되므로 body 로 옮겨 단다. 어두운 판 위에서도 4.5:1 이 넘는 밝은 잉크. */
    '.ls[data-placed="float"]{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;' +
    '--ls-ink:#f8fafc;--ls-line:rgba(255,255,255,.46);--ls-hover:rgba(255,255,255,.16);--ls-on:rgba(255,255,255,.24);' +
    'background:rgba(18,22,30,.92);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);' +
    'box-shadow:0 6px 22px rgba(0,0,0,.28)}' +
    '.ls[data-placed="float"] a{min-width:44px;min-height:44px}' +
    '#ls-fixed{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;' +
    'background:rgba(18,22,30,.92);color:#f8fafc;--ls-ink:#f8fafc;--ls-line:rgba(255,255,255,.46);' +
    '--ls-hover:rgba(255,255,255,.16);--ls-on:rgba(255,255,255,.24);' +
    '-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:0 6px 22px rgba(0,0,0,.28)}' +
    '#ls-fixed a{min-width:44px;min-height:44px}' +
    '#ls-fixed[data-inv="1"]{background:rgba(255,255,255,.94);color:#0f172a;--ls-ink:#0f172a;' +
    '--ls-line:rgba(15,23,42,.20);--ls-hover:rgba(15,23,42,.06);--ls-on:rgba(15,23,42,.12)}' +
    '@media print{.ls,#ls-fixed{display:none}}';

  function hrefFor(target) {
    var u;
    try { u = new URL(location.href); } catch (e) {
      return target === 'en' ? '?lang=en' : '?lang=ko';
    }
    u.searchParams.set('lang', target);   /* KO 쪽도 lang=ko 로 못 박아 공유·재방문에 같은 언어가 뜨게 */
    return u.pathname + (u.search || '') + u.hash;
  }

  function esc(s) { return String(s).replace(/"/g, '%22').replace(/</g, '%3C'); }

  function buildSwitch() {
    if (document.getElementById('ls-fixed') || document.querySelector('.ls')) return;
    var st = document.createElement('style');
    st.textContent = CSS + SITE_CSS;
    document.head.appendChild(st);

    var box = document.createElement('div');
    box.className = 'ls';
    box.setAttribute('data-ink', ds.ink || 'dark');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', isEN ? 'Language' : 'Language / 언어');
    box.innerHTML =
      '<span class="ls-d">' +
      '<a href="' + esc(hrefFor('ko')) + '" lang="ko" hreflang="ko" data-set="ko"' + (isEN ? '' : ' aria-current="true"') + '>KO</a>' +
      '<span class="ls-sep" aria-hidden="true"></span>' +
      '<a href="' + esc(hrefFor('en')) + '" lang="en" hreflang="en" data-set="en"' + (isEN ? ' aria-current="true"' : '') + '>EN</a>' +
      '</span>' +
      '<a class="ls-m" href="' + esc(hrefFor(isEN ? 'ko' : 'en')) + '" lang="' + (isEN ? 'ko' : 'en') + '"' +
      ' data-set="' + (isEN ? 'ko' : 'en') + '" hreflang="' + (isEN ? 'ko' : 'en') + '"' +
      ' aria-label="' + (isEN ? 'View in Korean' : 'View in English') + '">' +
      (isEN ? 'KO' : 'EN') + '</a>';

    /* 토글 클릭 = 수동 선택 → localStorage 에 남겨 다음 페이지·재방문에도 유지. */
    box.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target;
      while (a && a !== box && !(a.getAttribute && a.getAttribute('data-set'))) a = a.parentNode;
      if (a && a !== box) remember(a.getAttribute('data-set'));
    });

    var host = null;
    if (slotSel) {
      try { host = document.querySelector(slotSel); } catch (e) { host = null; }
    }

    function narrow() {
      try { return window.matchMedia('(max-width:640px)').matches; } catch (e) { return false; }
    }
    /* 헤더에 backdrop-filter 가 있으면 fixed 자식이 뷰포트가 아니라 그 헤더 기준으로
       놓인다 → body 로 옮긴다(transform 은 애니메이션 중인 헤더까지 끌어내지 않도록 보지 않는다). */
    function filtered(el) {
      try {
        var cs = window.getComputedStyle(el);
        var v = cs.backdropFilter || cs.webkitBackdropFilter || '';
        return !!v && v !== 'none';
      } catch (e) { return false; }
    }
    function place() {
      if (!host) {
        box.id = 'ls-fixed';
        box.setAttribute('data-placed', 'float');
        if (box.parentNode !== document.body) document.body.appendChild(box);
        return;
      }
      var float = narrow() || filtered(host);
      var target = float ? document.body : host;
      if (box.parentNode !== target) target.appendChild(box);
      box.setAttribute('data-placed', float ? 'float' : 'header');
    }
    place();
    if (window.matchMedia) {
      try {
        var mq = window.matchMedia('(max-width:640px)');
        if (mq.addEventListener) mq.addEventListener('change', place);
        else if (mq.addListener) mq.addListener(place);
      } catch (e) { /* noop */ }
    }
    window.addEventListener('resize', place, { passive: true });
  }

  function start() {
    if (isEN) applyAll();
    buildSwitch();
    if (!isEN) return;
    // dynamic content (React views, hub-nav, tab panels) — re-apply as it appears
    var pending = false;
    var obs = new MutationObserver(function () {
      if (pending) return;
      pending = true;
      setTimeout(function () { pending = false; applyAll(); }, 60);
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function boot() {
    var delay = Number(ds.delay || 0);
    if (ds.when === 'load') setTimeout(start, delay || 150);
    else start();
  }
  if (document.readyState === 'complete') boot();
  else if (ds.when === 'load') window.addEventListener('load', boot);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
