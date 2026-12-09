/* 표본 — 가상 부처(한빛부·가온부·새길부)의 가상 규제안 대장입니다.
   부처명·법령명·규제명·수치는 표본을 위해 지어낸 값이며 실존 기관·법령과 관계가 없습니다.
   기준일은 2026-12-10입니다. */

const HEAD_KO = "규제ID,규제명,근거법령,규제유형,조치,대상,규모,준수비용,편익,추정근거,대안,기존규제,중소기업영향,경쟁제한,의견수렴,의견건수,시행일,유예기간,존속기한,규제영향분석서,자체심사,심사결과,담당부서,비고";

const BAD_KO = `${HEAD_KO}
R-01,기록물 보관시설 신고제,한빛기록물 관리에 관한 법률,신고,신설,민간기록보관업체,1240개소,12억원,,,미검토,미검토,미검토,미검토,10일,4,2027-01-04,없음,미설정,미작성,미실시,보류,한빛부 기록정책과,시행일 임박
R-02,전자문서 보존매체 인증,한빛전자문서법 제12조,인증,신설,문서관리 소프트웨어 사업자,320개사,48억원,60억원,시장조사,정보공개와 자율규제 검토,중복 없음 확인,검토 완료,검토 완료,20일,7,2027-07-01,6개월,5년,작성,실시,원안,한빛부 디지털정책과,
R-03,개인정보 처리방침 게시 의무 확대,가온개인정보법,의무,강화,온라인 서비스 사업자,8400개사,3000만원,,통계,미검토,미검토,미검토,미검토,미실시,,2027-03-01,없음,10년,미작성,미실시,미상,가온부 정보보호과,
R-04,옥외광고물 안전점검 주기 단축,새길옥외광고법 제8조,기준,강화,옥외광고물 설치자,22000건,22억원,9억원,,자율점검,중복 없음 확인,검토 완료,검토 완료,30일,12,2027-06-01,3개월,5년,작성,실시,수정,새길부 도시경관과,
R-05,소상공인 결제수수료 상한,한빛금융거래법 제22조,가격,신설,결제대행업체,140개사,120억원,200억원,용역보고서,없음,미검토,미검토,미검토,20일,3,2027-01-15,없음,5년,작성,미실시,원안,한빛부 금융정책과,
R-06,,한빛도로법 제5조,허가,신설,도로점용 사업자,9000건,5억원,8억원,,검토,중복 없음 확인,검토 완료,검토 완료,20일,5,2027-08-01,6개월,5년,작성,실시,원안,한빛부 도로정책과,
R-07,자동차 검사 주기 연장,,기준,완화,차량 소유자,2300만명,0원,900억원,,검토,검토,검토,검토,20일,15,2027-09-01,6개월,5년,작성,실시,원안,새길부 교통정책과,비용 없음 주장
R-08,연구데이터 보존 의무,가온연구데이터법 제7조,의무,신설,대학과 연구기관,1100곳,35억원,,실증시험,자율보존 협약 검토,미검토,검토 완료,미검토,10일,2,2027-02-01,없음,미설정,미작성,미실시,보류,가온부 연구지원과,
R-09,건축물 에너지 공개,한빛건축법 제48조,의무,신설,건물 소유자,180000동,78억원,120억원,통계,자율공개,중복 없음 확인,검토 완료,미검토,40일,26,2027-10-01,1년,3년,작성,실시,원안,한빛부 건축정책과,
R-10,식품 표시 의무,가온식품법 제9조,의무,강화,식품제조업체,46000개사,210억원,150억원,통계,자율표시 확대 검토,검토 완료,미검토,미검토,20일,,2027-04-01,2개월,5년,작성,미실시,수정,가온부 식품정책과,
R-11,택시 요금 상한,새길여객법 제14조,가격,신설,택시사업자,82000대,15억원,40억원,원가분석,,미검토,미검토,미검토,19일,5,2027-05-01,없음,7년,미작성,미실시,보류,새길부 교통정책과,
R-12,소방시설 점검 인력 배치,한빛소방법 제21조,기준,신설,대형시설 관리자,3600곳,64억원,,원가분석,미검토,중복 없음 확인,검토 완료,검토 완료,20일,8,2026-12-20,없음,5년,작성,실시,원안,한빛부 재난대응과,
R-13,폐업 신고 간소화,가온상업법 제4조,신고,완화,개인사업자,620000명,2억원,88억원,용역보고서,정보공개 대안 검토,검토 완료,검토 완료,검토 완료,20일,9,2027-08-01,6개월,5년,작성,실시,원안,가온부 상업정책과,
R-14,드론 비행 승인,한빛항공법 제31조,허가,신설,,,9억원,12억원,통계,미검토,미검토,미검토,미검토,미실시,,2027-03-01,없음,미설정,미작성,미실시,미상,한빛부 항공정책과,
R-15,대형마트 영업시간 제한,새길유통법 제11조,금지,신설,대형마트,410개점,35억원,12억원,통계,자율협약 검토,미검토,미검토,미검토,20일,40,2027-04-15,없음,5년,작성,실시,보류,새길부 유통정책과,
R-16,기부금 영수증 전자화,가온세법 제59조,의무,신설,기부금단체,12000곳,3억원,7억원,,검토,검토,검토,검토,25일,6,2027-11-01,6개월,5년,작성,실시,원안,가온부 세정과,
`;

const CLEAN_KO = `${HEAD_KO}
R-101,전자기록 이관 검증 의무,한빛기록물 관리에 관한 법률 제19조,의무,신설,공공기관,1160곳,18억원,42억원,용역보고서,자율검증과 표본검사 검토,중복 없음 확인,검토 완료,경쟁 제한 없음,30일,14,2027-07-01,6개월,5년,작성,실시,원안,한빛부 기록정책과,
R-102,문서보안 등급 표시,한빛보안법 제14조,기준,신설,공공기관과 위탁업체,2400곳,9억원,21억원,원가분석,교육과 점검 대안 검토,중복 없음 확인,검토 완료,경쟁 제한 없음,25일,11,2027-08-01,6개월,5년,작성,실시,원안,한빛부 보안정책과,
R-103,온라인 민원 본인확인 강화,가온민원법 제7조,기준,강화,온라인 민원 창구,340개 기관,6억원,15억원,실증시험,간편인증 확대 검토,중복 없음 확인,검토 완료,경쟁 제한 없음,20일,9,2027-09-01,6개월,5년,작성,실시,수정,가온부 민원혁신과,
R-104,공공데이터 개방 품질기준,가온데이터법 제12조,기준,신설,공공데이터 제공기관,620곳,11억원,33억원,통계,자율점검과 인증 검토,중복 없음 확인,검토 완료,경쟁 제한 없음,30일,18,2027-10-01,1년,5년,작성,실시,원안,가온부 데이터정책과,
R-105,옥외광고물 설치 안전기준,새길옥외광고법 제8조,기준,강화,옥외광고물 설치자,22000건,24억원,38억원,원가분석,자율점검 확대 검토,중복 없음 확인,검토 완료,경쟁 제한 없음,40일,22,2028-01-01,1년,5년,작성,실시,원안,새길부 도시경관과,
R-106,건설기계 등록 간소화,새길건설기계법 제9조,신고,완화,건설기계 소유자,310000대,3억원,52억원,용역보고서,정보공개 대안 검토,검토 완료,검토 완료,경쟁 제한 없음,20일,7,2027-07-01,6개월,5년,작성,실시,원안,새길부 건설정책과,
R-107,식품 이력 추적 의무,가온식품법 제9조,의무,강화,식품제조업체,46000개사,96억원,140억원,통계,자율표시 확대 검토,중복 없음 확인,검토 완료,경쟁 제한 없음,30일,31,2027-12-01,1년,5년,작성,실시,수정,가온부 식품정책과,
R-108,연구노트 보존 기준,가온연구데이터법 제7조,기준,신설,대학과 연구기관,1100곳,14억원,29억원,실증시험,기관 자율규약 검토,중복 없음 확인,검토 완료,경쟁 제한 없음,25일,12,2027-09-01,6개월,5년,작성,실시,원안,가온부 연구지원과,
R-109,보조금 집행 증빙 전자화,한빛보조금법 제16조,의무,신설,보조사업 수행기관,8700곳,7억원,19억원,원가분석,표본점검과 병행 검토,중복 없음 확인,검토 완료,경쟁 제한 없음,20일,8,2028-01-01,6개월,5년,작성,실시,원안,한빛부 재정정책과,
R-110,공용차량 운행기록 제출,한빛공용차량법 제5조,의무,신설,공공기관,1160곳,2억원,8억원,원가분석,자체관리 대안 검토,중복 없음 확인,검토 완료,경쟁 제한 없음,20일,6,2027-07-01,6개월,3년,작성,실시,원안,한빛부 총무과,
R-111,재난 대비 기록물 보호계획,한빛기록물 관리에 관한 법률 제13조,의무,신설,기록물관리기관,480곳,16억원,35억원,용역보고서,기관 자율계획 검토,중복 없음 확인,검토 완료,경쟁 제한 없음,30일,10,2027-11-01,1년,5년,작성,실시,원안,한빛부 기록정책과,
R-112,개인정보 파기 확인서,가온개인정보법 제21조,의무,강화,개인정보처리자,34000개사,44억원,72억원,통계,자율확인 대안 검토,중복 없음 확인,검토 완료,경쟁 제한 없음,20일,13,2027-08-01,6개월,5년,작성,실시,수정,가온부 정보보호과,
R-113,옥외 전광판 밝기 기준,새길옥외광고법 제13조,기준,신설,전광판 운영자,5200건,5억원,11억원,실증시험,자율기준 검토,중복 없음 확인,검토 완료,경쟁 제한 없음,25일,9,2028-03-01,1년,5년,작성,실시,원안,새길부 도시경관과,
R-114,공공 웹사이트 접근성 인증,가온데이터법 제18조,인증,신설,공공기관,1160곳,12억원,26억원,실증시험,자율진단 대안 검토,중복 없음 확인,검토 완료,경쟁 제한 없음,30일,16,2028-01-01,1년,5년,작성,실시,원안,가온부 데이터정책과,
`;

const HEAD_EN = "Rule ID,Title,Legal basis,Type,Action,Addressees,Scale,Compliance cost,Benefit,Estimation,Alternatives,Existing rules,SME impact,Competition,Consultation,Opinions,Commencement,Grace period,Sunset,Impact analysis,Self review,Review result,Owner,Note";

const BAD_EN = `${HEAD_EN}
R-01,Record storage facility notification,Hanbit Records Act,Notification,New,Private record storage firms,1240 sites,KRW 1.2 bn,,,Not reviewed,Not reviewed,Not reviewed,Not reviewed,10 days,4,2027-01-04,None,Not set,Not written,Not done,Pending,Ministry of Records,Commencement imminent
R-02,Electronic record media certification,Hanbit E-Document Act Art. 12,Certification,New,Document software vendors,320 firms,KRW 4.8 bn,KRW 6 bn,Market study,Disclosure and self-regulation,No overlap confirmed,Reviewed,Reviewed,20 days,7,2027-07-01,6 months,5 years,Written,Done,As proposed,Digital Policy Division,
R-03,Privacy notice posting duty,Gaon Privacy Act,Duty,Tighten,Online service providers,8400 firms,KRW 30 m,,Statistics,Not reviewed,Not reviewed,Not reviewed,Not reviewed,No consultation,None,2027-03-01,None,10 years,Not written,Not done,Unknown,Information Protection Division,
R-04,Outdoor ad safety check cycle,Saegil Outdoor Ads Act Art. 8,Standard,Tighten,Ad installers,22000 units,KRW 2.2 bn,KRW 900 m,,Self-inspection,No overlap confirmed,Reviewed,Reviewed,30 days,12,2027-06-01,3 months,5 years,Written,Done,Revised,Urban Landscape Division,
R-05,Payment fee cap for small merchants,Hanbit Finance Act Art. 22,Price,New,Payment processors,140 firms,KRW 12 bn,KRW 20 bn,Commissioned study,None,Not reviewed,Not reviewed,Not reviewed,20 days,3,2027-01-15,None,5 years,Written,Not done,As proposed,Financial Policy Division,
R-06,,Hanbit Roads Act Art. 5,Permit,New,Road occupation firms,9000 cases,KRW 500 m,KRW 800 m,,Reviewed,No overlap confirmed,Reviewed,Reviewed,20 days,5,2027-08-01,6 months,5 years,Written,Done,As proposed,Road Policy Division,
R-07,Vehicle inspection interval extension,,Standard,Relax,Vehicle owners,23 million,KRW 0,KRW 90 bn,,Reviewed,Reviewed,Reviewed,Reviewed,20 days,15,2027-09-01,6 months,5 years,Written,Done,As proposed,Saegil Transport Division,Claims zero cost
R-08,Research data preservation duty,Gaon Research Data Act Art. 7,Duty,New,Universities and institutes,1100 sites,KRW 3.5 bn,,Pilot test,Voluntary retention agreement,Not reviewed,Reviewed,Not reviewed,10 days,2,2027-02-01,None,Not set,Not written,Not done,Pending,Research Support Division,
R-09,Building energy disclosure,Hanbit Building Act Art. 48,Duty,New,Building owners,180000 buildings,KRW 7.8 bn,KRW 12 bn,Statistics,Voluntary disclosure,No overlap confirmed,Reviewed,Not reviewed,40 days,26,2027-10-01,1 year,3 years,Written,Done,As proposed,Building Policy Division,
R-10,Food labelling duty,Gaon Food Act Art. 9,Duty,Tighten,Food manufacturers,46000 firms,KRW 21 bn,KRW 15 bn,Statistics,Voluntary labelling expansion,Reviewed,Not reviewed,Not reviewed,20 days,,2027-04-01,2 months,5 years,Written,Not done,Revised,Food Policy Division,
R-11,Taxi fare ceiling,Saegil Passenger Act Art. 14,Price,New,Taxi operators,82000 vehicles,KRW 1.5 bn,KRW 4 bn,Cost analysis,,Not reviewed,Not reviewed,Not reviewed,19 days,5,2027-05-01,None,7 years,Not written,Not done,Pending,Saegil Transport Division,
R-12,Fire facility staffing standard,Hanbit Fire Act Art. 21,Standard,New,Large facility managers,3600 sites,KRW 6.4 bn,,Cost analysis,Not reviewed,No overlap confirmed,Reviewed,Reviewed,20 days,8,2026-12-20,None,5 years,Written,Done,As proposed,Disaster Response Division,
R-13,Business closure report simplification,Gaon Commerce Act Art. 4,Notification,Relax,Sole proprietors,620000 people,KRW 200 m,KRW 8.8 bn,Commissioned study,Disclosure alternative reviewed,Reviewed,Reviewed,Reviewed,20 days,9,2027-08-01,6 months,5 years,Written,Done,As proposed,Commerce Policy Division,
R-14,Drone flight approval,Hanbit Aviation Act Art. 31,Permit,New,,,KRW 900 m,KRW 1.2 bn,Statistics,Not reviewed,Not reviewed,Not reviewed,Not reviewed,No consultation,,2027-03-01,None,Not set,Not written,Not done,Unknown,Aviation Policy Division,
R-15,Large mart opening hours limit,Saegil Retail Act Art. 11,Prohibition,New,Large marts,410 stores,KRW 3.5 bn,KRW 1.2 bn,Statistics,Voluntary agreement reviewed,Not reviewed,Not reviewed,Not reviewed,20 days,40,2027-04-15,None,5 years,Written,Done,Pending,Retail Policy Division,
R-16,Donation receipt digitisation,Gaon Tax Act Art. 59,Duty,New,Charitable bodies,12000 sites,KRW 300 m,KRW 700 m,,Reviewed,Reviewed,Reviewed,Reviewed,25 days,6,2027-11-01,6 months,5 years,Written,Done,As proposed,Tax Administration Division,
`;

const CLEAN_EN = `${HEAD_EN}
R-101,Electronic record transfer verification,Hanbit Records Act Art. 19,Duty,New,Public institutions,1160 sites,KRW 1.8 bn,KRW 4.2 bn,Commissioned study,Self-verification and sampling,No overlap confirmed,Reviewed,No competition limit,30 days,14,2027-07-01,6 months,5 years,Written,Done,As proposed,Records Policy Division,
R-102,Document security marking,Hanbit Security Act Art. 14,Standard,New,Public institutions and contractors,2400 sites,KRW 900 m,KRW 2.1 bn,Cost analysis,Training and inspection alternative,No overlap confirmed,Reviewed,No competition limit,25 days,11,2027-08-01,6 months,5 years,Written,Done,As proposed,Security Policy Division,
R-103,Online civil service identity check,Gaon Civil Service Act Art. 7,Standard,Tighten,Online service windows,340 agencies,KRW 600 m,KRW 1.5 bn,Pilot test,Easy authentication expansion,No overlap confirmed,Reviewed,No competition limit,20 days,9,2027-09-01,6 months,5 years,Written,Done,Revised,Civil Service Division,
R-104,Open data quality standard,Gaon Data Act Art. 12,Standard,New,Data providers,620 agencies,KRW 1.1 bn,KRW 3.3 bn,Statistics,Self-check and certification,No overlap confirmed,Reviewed,No competition limit,30 days,18,2027-10-01,1 year,5 years,Written,Done,As proposed,Data Policy Division,
R-105,Outdoor ad installation safety,Saegil Outdoor Ads Act Art. 8,Standard,Tighten,Ad installers,22000 units,KRW 2.4 bn,KRW 3.8 bn,Cost analysis,Self-inspection expansion,No overlap confirmed,Reviewed,No competition limit,40 days,22,2028-01-01,1 year,5 years,Written,Done,As proposed,Urban Landscape Division,
R-106,Construction machine registration,Gaon Construction Act Art. 9,Notification,Relax,Construction machine owners,310000 units,KRW 300 m,KRW 5.2 bn,Commissioned study,Disclosure alternative,Reviewed,Reviewed,No competition limit,20 days,7,2027-07-01,6 months,5 years,Written,Done,As proposed,Construction Policy Division,
R-107,Food traceability duty,Gaon Food Act Art. 9,Duty,Tighten,Food manufacturers,46000 firms,KRW 9.6 bn,KRW 14 bn,Statistics,Voluntary labelling expansion,No overlap confirmed,Reviewed,No competition limit,30 days,31,2027-12-01,1 year,5 years,Written,Done,Revised,Food Policy Division,
R-108,Research note retention standard,Gaon Research Data Act Art. 7,Standard,New,Universities and institutes,1100 sites,KRW 1.4 bn,KRW 2.9 bn,Pilot test,Institutional self-rule,No overlap confirmed,Reviewed,No competition limit,25 days,12,2027-09-01,6 months,5 years,Written,Done,As proposed,Research Support Division,
R-109,Grant evidence digitisation,Hanbit Grant Act Art. 16,Duty,New,Grant recipients,8700 sites,KRW 700 m,KRW 1.9 bn,Cost analysis,Sampling inspection in parallel,No overlap confirmed,Reviewed,No competition limit,20 days,8,2028-01-01,6 months,5 years,Written,Done,As proposed,Fiscal Policy Division,
R-110,Official vehicle log submission,Hanbit Fleet Act Art. 5,Duty,New,Public institutions,1160 sites,KRW 200 m,KRW 800 m,Cost analysis,Internal management alternative,No overlap confirmed,Reviewed,No competition limit,20 days,6,2027-07-01,6 months,3 years,Written,Done,As proposed,General Affairs Division,
R-111,Disaster record protection plan,Hanbit Records Act Art. 13,Duty,New,Records institutions,480 sites,KRW 1.6 bn,KRW 3.5 bn,Commissioned study,Institutional plan alternative,No overlap confirmed,Reviewed,No competition limit,30 days,10,2027-11-01,1 year,5 years,Written,Done,As proposed,Records Policy Division,
R-112,Personal data destruction certificate,Gaon Privacy Act Art. 21,Duty,Tighten,Data controllers,34000 firms,KRW 4.4 bn,KRW 7.2 bn,Statistics,Self-certification alternative,No overlap confirmed,Reviewed,No competition limit,20 days,13,2027-08-01,6 months,5 years,Written,Done,Revised,Information Protection Division,
R-113,Outdoor screen brightness standard,Saegil Outdoor Ads Act Art. 13,Standard,New,Screen operators,5200 units,KRW 500 m,KRW 1.1 bn,Pilot test,Voluntary standard,No overlap confirmed,Reviewed,No competition limit,25 days,9,2028-03-01,1 year,5 years,Written,Done,As proposed,Urban Landscape Division,
R-114,Public website accessibility certification,Gaon Data Act Art. 18,Certification,New,Public institutions,1160 sites,KRW 1.2 bn,KRW 2.6 bn,Pilot test,Self-diagnosis alternative,No overlap confirmed,Reviewed,No competition limit,30 days,16,2028-01-01,1 year,5 years,Written,Done,As proposed,Data Policy Division,
`;

export const SAMPLE_BAD_KO = BAD_KO;
export const SAMPLE_CLEAN_KO = CLEAN_KO;
export const SAMPLE_BAD_EN = BAD_EN;
export const SAMPLE_CLEAN_EN = CLEAN_EN;

export function sample(kind, lang = "ko") {
  const en = lang === "en";
  if (kind === "clean") return en ? CLEAN_EN : CLEAN_KO;
  return en ? BAD_EN : BAD_KO;
}
