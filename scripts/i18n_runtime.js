/*!
 * i18n.js — KO/EN bilingual overlay, zero network requests. (i18n.template v2.1 런타임)
 *
 * Dictionary keys are Korean strings exactly as rendered; values are the English edition.
 * Language resolution: ?lang=ko|en → localStorage i18n-lang → timezone/language.
 */
(function () {
  'use strict';

  var DICT = {
"Fumeline — 이 방제, 안전하게 끝났는가": "Fumeline — did this treatment end safely?",
"방제 일지 넣기로 바로 가기": "Skip to the treatment ledger",
"Fumeline 홈": "Fumeline home",
"서고 방제 일지 점검": "Stack-room treatment check",
"주요 섹션": "Main sections",
"일지": "Ledger",
"판정": "Verdict",
"서고별": "By room",
"할 일": "To do",
"보고서": "Report",
"기준": "Rules",
"이 방제,": "This treatment —",
"안전하게 끝났는가": "did it end safely?",
"서고 방제 일지를 여덟 신호와 견줍니다. 작업 번호와 서고, 대상과 방법, 약제, 농도와 처리시간, 밀폐, 온습도, 환기와 재입고, 잔류 검사, 안전조치, 실시일 가운데 비어 있거나 기준을 벗어난 자리를 행 번호로 먼저 짚습니다. 훈증과 저산소는 기록물을 살리는 작업이지만, 약제와 농도·시간·환기를 잘못 다루면 기록물과 사람을 함께 다치게 합니다. 다음 방제를 계획하기 전에, 또는 작업을 끝난 것으로 기록하기 전에 한 번 돌려 보세요. 일지는 저장되지도 전송되지도 않습니다.": "Fumeline compares a stack-room treatment ledger against eight signals. It first points, row by row, to what is blank or outside the line — job number and room, target and method, agent, dose and exposure time, seal, temperature and humidity, ventilation and re-entry, residue test, safety measures, treatment date. Fumigation and hypoxia keep records alive, but an agent, dose, time or ventilation handled wrongly injures the records and the people together. Run it before planning the next treatment, or before recording a job as closed. The ledger is neither stored nor sent.",
"바로 판정하기": "Try the sample",
"내 일지 넣기": "Check my own ledger",
"판정 기준": "How it judges",
"표본 작업": "sample treatments",
"판정 신호": "signals",
"방제 방법": "methods",
"전송": "sent",
"표본 서고 방제 일지 판정 요약": "Sample stack-room treatment ledger, verdict summary",
"표본 · 한빛기록관 2026년 방제 일지": "Sample · Hanbit Archives, 2026 treatment ledger",
"12행 · 18열": "12 rows · 18 columns",
"지적 19건": "19 findings",
"방제 방법 분포 — 훈증 7 · 저산소 2 · 냉동 1 · 소독 1 · 미기재 1": "Method distribution — 7 fumigation, 2 hypoxia, 1 freezing, 1 disinfection, 1 not recorded",
"훈증": "Fumigation",
"저산소": "Hypoxia",
"냉동": "Freezing",
"소독": "Disinfection",
"미기재": "Not recorded",
"작업": "Job",
"방법·약제": "Method and agent",
"지하서고": "Basement",
"메틸브로마이드": "Methyl bromide",
"규제 약제": "Regulated agent",
"별관서고": "Annex",
"냉동 72시간": "Freezing 72 h",
"시간 미달": "Too short",
"제4서고": "Room 4",
"잔류 미실시": "Residue not tested",
"확인 없음": "Unconfirmed",
"잔류 미확인": "Residue unconfirmed",
"환기 없음": "No ventilation",
"01 — 일지": "01 — Ledger",
"작업마다 한 줄이면 됩니다": "One line per treatment is enough",
"머리글 한 줄과 방제 작업 한 건당 한 줄입니다. 쉼표와 탭을 모두 받고, 엑셀에서 복사한 표를 붙여넣어도 됩니다. 방법은 훈증·저산소·냉동·소독, 약제는 포스핀·질소·이산화탄소처럼 적고, 밀폐는 완전·부분·미실시, 잔류는 합격·불합격·미실시로 적으세요. 처리시간은 48시간·2일·2주처럼 적어도 됩니다. 일지는 브라우저 안에서만 읽습니다.": "One header line and one line per treatment. Commas and tabs are both read, and a table copied from a spreadsheet can be pasted in. Write the method as fumigation, hypoxia, freezing or disinfection; the agent as phosphine, nitrogen or carbon dioxide; the seal as complete, partial or none; and residue as pass, fail or not tested. Exposure time can read 48 h, 2 days or 2 weeks. The ledger is read only inside the browser.",
"서고 방제 일지": "Stack-room treatment ledger",
"일지 파일 고르기": "Choose a ledger file",
"표본 — 안전조치가 빈 일지": "Sample — a ledger with no safety measures",
"표본 — 잔류 확인까지 끝낸 일지": "Sample — a ledger closed through the residue check",
"판정하기": "Judge",
"비우기": "Clear",
"머리글 예 — 작업번호, 실시일, 서고, 대상, 방법, 약제, 농도, 처리시간, 밀폐, 온도, 습도, 환기, 재입고, 잔류, 안전조치, 모니터링, 실시자, 비고. 열 이름이 조금 달라도 알아보고, 없는 열은 건너뜁니다.": "Header example — Job, Date, Stack room, Target, Method, Agent, Dose, Hours, Seal, Temp, RH, Ventilation, Re-entry, Residue, Safety, Monitoring, Operator, Note. Column names may differ, and missing columns are skipped.",
"02 — 판정": "02 — Verdict",
"이 작업을 끝난 것으로 기록해도 되는가": "Can this job be recorded as closed?",
"여덟 신호는 각각 다른 질문을 합니다. 대상·식별은 어느 서고의 어떤 작업인지 찾을 수 있는가, 방법·약제는 방법과 약제가 짝을 이루고 규제 약제가 아닌가, 농도·시간은 그 방법에 필요한 농도와 유지시간을 채웠는가, 밀폐·환경은 밀폐가 완전했고 온습도를 남겼는가, 안전·통제는 보호구·출입 통제·농도 측정이 있었는가, 환기·재입고는 환기 뒤에 재입고했는가, 잔류·확인은 잔류 검사로 끝났는가, 기록·주기는 실시일과 재방제 간격이 남았는가입니다. 각 신호는 그 신호에 걸린 행의 비율만큼 점수를 잃습니다.": "Each of the eight signals asks a different question. Target: can the room and the job be found? Method: do method and agent match, and is the agent a permitted one? Dose: were the concentration and hold time the method needs met? Seal: was it airtight, and were climate figures left? Safety: were PPE, access control and monitoring recorded? Ventilation: was the room re-entered only after ventilation? Residue: was the job closed with a residue test? Record: are the date and the interval to the next treatment there? Each signal loses points in proportion to the rows it catches.",
"일지 점수": "Ledger score",
"높음": "High",
"보통": "Medium",
"낮음": "Low",
"여덟 신호": "Eight signals",
"발견한 것": "What was found",
"심각도 필터": "Severity filter",
"전체": "All",
"03 — 서고별": "03 — By room",
"어느 작업부터 다시 볼까": "Which job gets looked at first",
"막대 하나가 방제 작업 한 건이고, 길이는 그 행에 식별·방법·농도·밀폐·안전·환기·잔류·실시일이 얼마나 붙었는지입니다. 점수가 낮은 행은 “끝난 것으로 기록할 수 없는 작업”입니다. 약제와 농도, 밀폐와 환기가 비어 있는 행부터 채우면 재실시 목록과 보완 기록 목록을 나눌 수 있습니다.": "Each bar is one treatment, and its length is how much identity, method, dose, seal, safety, ventilation, residue and date that row carries. A low row is a job that cannot be recorded as closed. Fill the rows whose agent, dose, seal and ventilation are blank first, and a re-treatment list and a records-to-complete list separate out.",
"행별 완성도": "Row completeness",
"90점 이상": "90 or above",
"75–90점": "75–90",
"75점 미만": "Below 75",
"서고": "Rooms",
"작업·방법·밀폐·잔류": "Job, method, seal, residue",
"문제 유형 필터": "Issue filter",
"대상·식별": "Target",
"농도·시간": "Dose",
"안전·환기": "Safety",
"밀폐·잔류": "Seal and residue",
"04 — 할 일": "04 — To do",
"이번에 바꿀 세 가지": "Three things to change",
"점수를 가장 많이 잃은 신호부터 정합니다. 밀폐가 완전하지 않았던 훈증은 같은 작업을 다시 해야 하고, 규제 약제를 쓴 작업은 약제 선택을 다시 검토해야 하며, 잔류 검사가 없는 작업은 재입고를 늦추고 검사부터 해야 합니다. 고친 뒤 같은 일지를 다시 넣어 점수와 지적 수가 어떻게 움직이는지 남기면, 다음 방제 계획에서 같은 자리를 반복하지 않습니다.": "Start with the signal that lost the most. A fumigation that was not fully sealed must be repeated, a job that used a regulated agent must have its choice of agent reviewed, and a job with no residue test must hold re-entry and test first. After fixing, run the same ledger again and record how the score and the count of findings moved, so the next treatment plan does not repeat the same gap.",
"확인 목록": "Checklist",
"05 — 보고서": "05 — Report",
"숫자에 조건을 붙여": "Numbers with their conditions",
"몇 건 가운데 몇 건인지, 어떤 기준으로 보았는지를 함께 적습니다. 이 보고서는 담당자의 업무를 평가하지 않고, 재실시·보완 기록·재입고를 결정하기 전에 다시 볼 자리를 정리할 뿐입니다.": "Write how many out of how many, and against what rules. This report does not appraise the staff; it lists what to look at again before deciding re-treatment, records to complete or re-entry.",
"문장 복사": "Copy sentences",
"Markdown 저장": "Save Markdown",
"CSV 저장": "Save CSV",
"인쇄 · PDF": "Print · PDF",
"06 — 기준": "06 — Rules",
"무엇을 세고, 무엇은 세지 않는가": "What is counted, what is not",
"방제를 기록으로 남기는 이유": "Why a treatment is recorded",
"「공공기록물 관리에 관한 법률」은 기록물의 보존·관리를 위해 필요한 시설과 환경을 갖추도록 하고, 국가기록원의 「기록물 보존·복원 지침」은 서고의 온습도·방제·재해 대응을 정기적으로 점검해 결과를 기록으로 남기도록 합니다. 방제는 해충과 곰팡이를 줄이는 작업이지만 약제와 농도·시간·환기가 어긋나면 기록물과 사람을 함께 다치게 합니다. 이 도구는 그 요건을 일지의 열로 옮겼습니다.": "The Public Records Management Act requires the facilities and environment needed to preserve and manage records, and the National Archives' preservation and restoration guidance requires stack-room temperature, humidity, pest control and disaster response to be inspected regularly and recorded. A treatment reduces insects and mould, but an agent, dose, time or ventilation handled wrongly injures the records and the people together. This tool turns those requirements into the columns of a ledger.",
"농도와 시간을 어떻게 읽는가": "How dose and time are read",
"방법과 약제에 따라 필요한 값이 다릅니다. 이 도구는 포스핀 1~5 g/m³·24시간 이상, 이산화탄소 60% 이상·24시간 이상, 질소(저산소) 1% 이하·2주 이상, 냉동 -20℃·7일 이상을 기본값으로 둡니다. 약제가 없는데 훈증·저산소로 적힌 작업은 약제 없음으로 잡고, 메틸브로마이드·에틸렌옥사이드는 규제 약제로 표시합니다. 기관의 지침이 다른 값을 두면 그 값이 우선입니다.": "The figures differ by method and agent. The defaults are phosphine 1–5 g/m³ for at least 24 hours, carbon dioxide 60% or more for at least 24 hours, nitrogen (hypoxia) at 1% or less for at least two weeks, and freezing at -20 °C for at least seven days. A fumigation or hypoxia job with no agent is flagged as no agent, and methyl bromide and ethylene oxide are marked as regulated agents. Where institutional guidance sets another value, that value prevails.",
"밀폐·안전·환기·잔류": "Seal, safety, ventilation, residue",
"훈증과 저산소는 밀폐가 완전해야 약효가 서고 전체에 이르고, 끝난 뒤에는 환기와 잔류 확인 없이 사람과 기록물을 들이면 안 됩니다. 보호구·출입 통제·농도 측정이 비어 있으면 안전조치 없음으로, 환기가 0이거나 비어 있으면 환기 없음으로 남깁니다. 잔류 검사가 없거나 불합격이면 재입고 전에 확인해야 합니다. 이 도구는 일지의 글자와 수치만 세며, 실제 농도 측정값이나 잔류 성적서를 읽지 않습니다.": "Fumigation and hypoxia reach the whole room only inside a complete seal, and after them neither people nor records should go in without ventilation and a residue check. A blank PPE, access control or concentration monitoring entry is recorded as no safety measures; a zero or blank ventilation as no ventilation. A missing or failed residue test must be settled before re-entry. The tool counts what the ledger says and does not read measured concentrations or residue certificates.",
"낮은 점수는 “이 작업을 끝난 것으로 기록해도 되는지 다시 보라”는 뜻입니다. 기관마다 서고 구조와 방제 방식이 달라 해당하지 않는 열이 있을 수 있습니다. 그때는 그 열을 빼고 기관의 기준으로 다시 보아야 합니다. 이 페이지는 감사나 인사 평가가 아닙니다.": "A low score means “look again at whether this job can be recorded as closed”. Stack rooms and treatment practice differ between institutions, so some columns may not apply; drop those and judge by the institution's own rules. This page is not an audit or a staff appraisal.",
"서고 방제 일지를 여덟 신호와 견주어, 대상·방법·농도·밀폐·안전·환기·잔류·기록의 빈 자리를 작업 번호로 짚는 정적 페이지입니다. 일지를 저장하거나 어디로 보내지 않습니다.": "A static page that compares a stack-room treatment ledger against eight signals and points, job by job, to blanks in target, method, dose, seal, safety, ventilation, residue and record. The ledger is neither stored nor sent anywhere.",
"바닥글 링크": "Footer links",
"GitHub 저장소": "GitHub repository",
"사용 안내": "Guide",
"MIT 라이선스": "MIT licence",
"만든 사람": "Made by",
"© 2026 송창기 · MIT License · 개인정보 처리 없음": "© 2026 Song Chang-gi · MIT License · no personal data",
"버전": "Version",
"· 외부 CDN 0 · 정적 페이지": "· zero external CDN · static page"
};
  var RULES = [];
  var TITLE_EN = "Fumeline — did this treatment end safely?";
  var META_EN = {"og:locale": "en_US", "og:title": "Did this treatment end safely?", "og:description": "Regulated agents, unsealed fumigation, re-entry without ventilation. A stack-room treatment ledger's blanks, job by job. Never sent.", "twitter:title": "Fumeline — did this treatment end safely?", "twitter:description": "Agent, dose, seal, ventilation, residue. Judge a stack-room treatment ledger job by job.", "og:image:alt": "Fumeline screen — eight signals on a stack-room treatment ledger"};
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
