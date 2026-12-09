import { describe, it, expect } from "vitest";
import {
  analyze, parseCsvLine, parseTable, parseDate, baseDate, dayDiff, parseMoney, parseSpan,
  parseAction, triState, parseNotice, parseRia, hasArticle, rowVerdict, gradeOf, bandOf,
  toCsv, AXES, VERSION, RULE_DATE,
} from "../assets/regcheck.js";
import { SAMPLE_BAD_KO, SAMPLE_CLEAN_KO, SAMPLE_BAD_EN, SAMPLE_CLEAN_EN } from "../data/samples.js";

const HEAD = "규제ID,규제명,근거법령,규제유형,조치,대상,규모,준수비용,편익,추정근거,대안,기존규제,중소기업영향,경쟁제한,의견수렴,의견건수,시행일,유예기간,존속기한,규제영향분석서,자체심사,심사결과,담당부서,비고";
const codes = (r) => r.findings.map((f) => f.code);
const finding = (r, code) => r.findings.find((f) => f.code === code);

const base = {
  id: "R-1", name: "전자기록 이관 검증 의무", law: "한빛기록물법 제19조", type: "의무", action: "신설",
  target: "공공기관", scale: "1160곳", cost: "18억원", benefit: "42억원", basis: "용역보고서",
  alt: "자율검증과 표본검사 검토", overlap: "중복 없음 확인", sme: "검토 완료", compete: "경쟁 제한 없음",
  notice: "30일", opinions: "14", start: "2027-07-01", grace: "6개월", sunset: "5년",
  ria: "작성", self: "실시", result: "원안", owner: "한빛부 기록정책과", note: "",
};
const line = (over = {}) => {
  const v = { ...base, ...over };
  return [v.id, v.name, v.law, v.type, v.action, v.target, v.scale, v.cost, v.benefit, v.basis,
    v.alt, v.overlap, v.sme, v.compete, v.notice, v.opinions, v.start, v.grace, v.sunset,
    v.ria, v.self, v.result, v.owner, v.note].join(",");
};
const one = (over) => analyze(`${HEAD}\n${line(over)}`);

describe("CSV 읽기", () => {
  it("쉼표와 따옴표를 읽는다", () => {
    expect(parseCsvLine('"한빛부, 기록정책과",R-01,신설', ",")).toEqual(["한빛부, 기록정책과", "R-01", "신설"]);
  });
  it("탭도 읽는다", () => {
    expect(parseCsvLine("R-01\t기록물\t신설", "\t")).toEqual(["R-01", "기록물", "신설"]);
  });
  it("머리글 이름이 조금 달라도 알아본다", () => {
    const t = parseTable("과제번호,과제명,법적근거,수단,구분\nR-1,기록물 신고,한빛법 제5조,신고,신설");
    expect(t.ok).toBe(true);
    expect(t.rows[0].idRaw).toBe("R-1");
    expect(t.rows[0].nameRaw).toBe("기록물 신고");
    expect(t.rows[0].lawRaw).toBe("한빛법 제5조");
    expect(t.rows[0].actionRaw).toBe("신설");
  });
  it("영문 머리글을 읽는다", () => {
    const t = parseTable("Rule ID,Title,Legal basis,Type,Action,Addressees\nR-1,Record notice,Hanbit Act Art. 5,Notification,New,Public bodies");
    expect(t.ok).toBe(true);
    expect(t.rows[0].nameRaw).toBe("Record notice");
    expect(t.rows[0].targetRaw).toBe("Public bodies");
    expect(t.rows[0].actionRaw).toBe("New");
  });
  it("머리글에 규제명도 규제ID도 없으면 header", () => {
    expect(parseTable("항목,설명\n1,없음").error).toBe("header");
  });
  it("빈 입력은 empty", () => {
    expect(parseTable("").error).toBe("empty");
    expect(parseTable(HEAD).error).toBe("empty");
  });
});

describe("값 해석", () => {
  it("날짜를 읽는다", () => {
    expect(parseDate("2027-07-01").iso).toBe("2027-07-01");
    expect(parseDate("2027.7.1").iso).toBe("2027-07-01");
    expect(parseDate("2027년 7월 1일").iso).toBe("2027-07-01");
    expect(parseDate("2026-02-30")).toBeNull();
  });
  it("기준일과의 차이를 센다", () => {
    expect(dayDiff(baseDate(), parseDate("2027-01-04"))).toBe(25);
  });
  it("금액을 원 단위로 읽는다", () => {
    expect(parseMoney("12억원")).toBe(1200000000);
    expect(parseMoney("3,500만원")).toBe(35000000);
    expect(parseMoney("120000000")).toBe(120000000);
    expect(parseMoney("KRW 1.2 bn")).toBe(1200000000);
    expect(parseMoney("0원")).toBe(0);
    expect(parseMoney("")).toBeNull();
  });
  it("기간을 읽는다", () => {
    expect(parseSpan("20일").days).toBe(20);
    expect(parseSpan("3개월").days).toBe(90);
    expect(parseSpan("5년").years).toBe(5);
    expect(parseSpan("미설정").kind).toBe("none");
    expect(parseSpan("6 months").years).toBe(0.5);
  });
  it("조치를 읽는다", () => {
    expect(parseAction("신설").kind).toBe("new");
    expect(parseAction("강화").kind).toBe("tighten");
    expect(parseAction("완화").kind).toBe("relax");
    expect(parseAction("폐지").kind).toBe("abolish");
    expect(parseAction("").kind).toBe("none");
  });
  it("검토 여부를 읽는다", () => {
    expect(triState("검토 완료")).toBe("yes");
    expect(triState("미검토")).toBe("no");
    expect(triState("")).toBe("none");
    expect(triState("없음", true)).toBe("yes");
    expect(triState("not reviewed")).toBe("no");
  });
  it("의견수렴과 분석서를 읽는다", () => {
    expect(parseNotice("20일").days).toBe(20);
    expect(parseNotice("미실시").done).toBe(false);
    expect(parseRia("작성")).toBe("yes");
    expect(parseRia("미작성")).toBe("no");
    expect(parseRia("")).toBe("none");
  });
  it("근거 조문을 가려낸다", () => {
    expect(hasArticle("한빛법 제12조")).toBe(true);
    expect(hasArticle("한빛법 Article 12")).toBe(true);
    expect(hasArticle("Hanbit E-Document Act Art. 12")).toBe(true);
    expect(hasArticle("한빛기록물법")).toBe(false);
  });
});

describe("한 행의 판정", () => {
  it("갖춘 행은 정상", () => {
    expect(rowVerdict(one({}).rows[0])).toBe("정상");
  });
  it("근거가 없으면 먼저 짚는다", () => {
    const r = one({ law: "" });
    expect(r.rows[0].codes.has("law_missing")).toBe(true);
    expect(rowVerdict(r.rows[0])).toBe("근거 없음");
  });
  it("비용이 없으면 비용 없음", () => {
    const r = one({ cost: "" });
    expect(rowVerdict(r.rows[0])).toBe("비용 없음");
  });
  it("공고가 19일이면 공고 부족", () => {
    const r = one({ notice: "19일" });
    expect(r.rows[0].codes.has("notice_short")).toBe(true);
    expect(rowVerdict(r.rows[0])).toBe("공고 부족");
  });
  it("20일은 통과한다", () => {
    const r = one({ notice: "20일" });
    expect(r.rows[0].codes.has("notice_short")).toBe(false);
    expect(r.rows[0].codes.has("notice_missing")).toBe(false);
  });
  it("시행이 60일 안인데 유예가 없으면 짚는다", () => {
    const r = one({ start: "2027-01-04", grace: "없음" });
    expect(r.rows[0].codes.has("grace_missing")).toBe(true);
  });
  it("존속기한 5년 초과는 근거를 묻는다", () => {
    const r = one({ sunset: "7년" });
    expect(r.rows[0].codes.has("sunset_over")).toBe(true);
    expect(rowVerdict(r.rows[0])).toBe("정상");
  });
});

describe("표본 점수", () => {
  const bad = analyze(SAMPLE_BAD_KO);
  const clean = analyze(SAMPLE_CLEAN_KO);
  it("표본 대장을 읽는다", () => {
    expect(bad.ok).toBe(true);
    expect(bad.stats.rows).toBe(16);
    expect(clean.stats.rows).toBe(14);
  });
  it("표본 점수 60.2 D", () => {
    expect(bad.score).toBe(60.2);
    expect(bad.grade).toBe("D");
    expect(bad.band).toBe("poor");
  });
  it("여덟 신호 합이 100", () => {
    expect(AXES.reduce((a, s) => a + s.max, 0)).toBe(100);
    expect(Object.values(bad.axes).reduce((a, b) => a + b, 0)).toBeCloseTo(60.2, 1);
  });
  it("심사 요건의 빈 칸을 센다", () => {
    expect(bad.stats.riaMissing).toBe(5);
    expect(bad.stats.noticeShort).toBe(3);
    expect(bad.stats.noticeMissing).toBe(2);
    expect(bad.stats.sunsetMissing).toBe(3);
    expect(bad.stats.overlapUnchecked).toBe(7);
    expect(bad.stats.orgs).toBe(15);
  });
  it("지적 코드와 심각도를 낸다", () => {
    const c = codes(bad);
    expect(c).toContain("law_missing");
    expect(c).toContain("ria_missing");
    expect(c).toContain("notice_short");
    expect(c).toContain("alt_missing");
    expect(finding(bad, "ria_missing").severity).toBe("high");
    expect(finding(bad, "notice_short").severity).toBe("high");
    expect(bad.stats.highCount).toBe(23);
    expect(bad.stats.medCount).toBe(48);
    expect(bad.stats.lowCount).toBe(9);
  });
  it("갖춘 표본은 100점 A+", () => {
    expect(clean.score).toBe(100);
    expect(clean.grade).toBe("A+");
    expect(clean.band).toBe("ready");
    expect(clean.findings.length).toBe(0);
  });
  it("영문 표본도 같은 결론", () => {
    const en = analyze(SAMPLE_BAD_EN);
    const enClean = analyze(SAMPLE_CLEAN_EN);
    expect(en.score).toBe(60.2);
    expect(en.grade).toBe("D");
    expect(en.stats.rows).toBe(16);
    expect(enClean.score).toBe(100);
  });
});

describe("등급과 내보내기", () => {
  it("등급 경계", () => {
    expect(gradeOf(100)).toBe("A+");
    expect(gradeOf(96.9)).toBe("A");
    expect(gradeOf(80)).toBe("B");
    expect(gradeOf(70)).toBe("C");
    expect(gradeOf(60)).toBe("D");
    expect(gradeOf(59.9)).toBe("F");
    expect(bandOf(90)).toBe("ready");
    expect(bandOf(70)).toBe("partial");
    expect(bandOf(69.9)).toBe("poor");
  });
  it("CSV 는 머리글과 행 수가 맞는다", () => {
    const r = analyze(SAMPLE_BAD_KO);
    const csv = toCsv(r, "ko");
    const lines = csv.trim().split("\n");
    expect(lines[0]).toBe("행,규제ID,규제명,조치,근거법령,준수비용,편익,의견수렴,시행일,존속기한,분석서,판정");
    expect(lines.length).toBe(17);
    expect(lines[1]).toContain("기록물 보관시설 신고제");
  });
  it("CSV 는 쉼표를 따옴표로 감싼다", () => {
    const raw = `${HEAD}\nR-1,"기록물, 전자문서 신고",한빛법 제5조,신고,신설,공공기관,10곳,1억원,2억원,용역,검토,검토,검토,검토,20일,3,2027-08-01,6개월,5년,작성,실시,원안,한빛부,`;
    const r = analyze(raw);
    expect(r.rows[0].nameRaw).toBe("기록물, 전자문서 신고");
    expect(toCsv(r, "ko")).toContain('"기록물, 전자문서 신고"');
  });
  it("규칙일과 버전을 남긴다", () => {
    expect(RULE_DATE).toBe("2026-12-10");
    expect(VERSION).toBe("1.0.0");
  });
});
