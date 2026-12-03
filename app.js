/* 우리그룹 AI 체험담 — 검색 웹앱 */
(function () {
  'use strict';

  var PRODUCTS = [
    ['라파402', ['라파402', '라파 402', '라파']],
    ['음파방석', ['음파방석', '훌스', 'HOOLS', 'Hools']],
    ['키뮨', ['키뮨']],
    ['커큐민', ['커큐민', 'C3맥스', 'C3 맥스']],
    ['에스론우먼골드', ['에스론', '우먼골드']],
    ['애피더스', ['애피더스']],
    ['멀티돔', ['멀티돔']],
    ['메타엑티브', ['메타엑티브', '메티엑티브']],
    ['매직포인트', ['매직포인트']],
    ['떼즈블랑', ['떼즈블랑']],
    ['미라클골드', ['미라클']],
    ['진홍삼', ['진홍삼']],
    ['프로폴리스', ['프로폴리스', '프로플리스']],
    ['당식이밸런스', ['당식이밸런스']],
    ['참효소', ['참효소']],
    ['비타민C', ['비타민C', '비타민 C']],
    ['오메가3', ['오메가3', '오메가 3', '오메가']],
    ['유산균', ['유산균', '프로바이오틱스']],
    ['홍삼', ['홍삼']],
    ['콜라겐', ['콜라겐']],
    ['루테인', ['루테인']],
    ['밀크씨슬', ['밀크씨슬']],
    ['가시엉겅퀴', ['가시엉겅퀴']],
    ['글루코사민', ['글루코사민']],
    ['칼슘마그네슘', ['칼슘', '마그네슘']]
  ];
  var PRODUCT_SET = {};
  PRODUCTS.forEach(function (p) { PRODUCT_SET[p[0]] = 1; });

  var SYMPTOMS = [
    ['관절·무릎', ['무릎', '관절', '연골']],
    ['허리·디스크', ['허리', '디스크', '좌골']],
    ['어깨·목', ['어깨', '목이', '목을', '목덜미', '거북목', '승모', '목디스크', '목뼈', '목주변', '목아', '목구멍']],
    ['혈압', ['혈압']],
    ['당뇨·혈당', ['당뇨', '혈당']],
    ['수면·불면', ['수면', '불면', '잠을', '숙면']],
    ['소화·변비', ['소화', '변비', '숙변', '쾌변', '설사', '과민성', '장운동', '장건강', '배변', '복부팽만', '가스찬']],
    ['피로', ['피로', '기력', '피곤', '체력']],
    ['면역·감기', ['면역', '감기', '기침', '가래', '비염', '기관지']],
    ['피부', ['피부', '여드름', '아토피', '주름', '물광', '색소', '기미']],
    ['갱년기', ['갱년기', '폐경', '호르몬']],
    ['눈', ['눈이', '시력', '눈가', '안구', '백내장', '녹내장', '안과']],
    ['체중·다이어트', ['다이어트', '체중', '몸무게', '감량']],
    ['전립선', ['전립선']],
    ['혈액순환', ['혈액', '혈관', '순환', '중성지방', '콜레스테롤']],
    ['두통·어지럼', ['두통', '어지럼', '빈혈']],
    ['손발저림', ['저림', '손발', '부종', '붓기']],
    ['뼈·골다공증', ['골다공증', '골밀도', '뼈가', '뼈를', '뼈에', '척추']],
    ['간', ['간수치', '지방간', '간기능', '간이 안', '간이 좋']],
    ['위·역류', ['위염', '역류', '속쓰림', '위가', '위장', '소화불량']]
  ];

  var CHANGE = ['좋아졌', '좋아지', '나아졌', '나아지', '호전', '개선', '효과', '효험', '덜하', '덜해', '편해', '사라졌', '회복', '개운', '신기', '줄었', '늘었', '빠졌', '괜찮', '완화', '달라졌', '달라지', '거뜬', '가벼워', '편안', '숙면', '푹잤', '잘잤', '살것같', '정상', '좋더', '좋습', '좋았', '났어', '났습', '없어졌', '없어지', '멈췄', '가라앉', '줄어', '체감', '가볍', '풀려', '풀어졌', '사그라', '없어', '안걸리', '건강해', '좋대', '좋다', '낫', '완치', '호전됐', '개선됐', '나았', '괜찮아', '편해졌', '수월'];
  var SICK = ['통증', '아팠', '아프', '시큰', '저리', '붓', '멍', '열이', '기침', '가래', '숨이', '소화가', '힘들', '불편', '고생', '고통', '심했', '심한', '지속', '오래'];
  var TIME = ['일주일', '한달', '두달', '3개월', '2주', '보름', '매일', '아침', '저녁', '하루', '며칠', '삼일', '일주', '개월', '년', '이틀'];
  var FIRST = ['제가', '저는', '저희', '어머니', '아버지', '남편', '친정', '시어머니', '시아버지', '언니', '아들', '딸', '고객님', '회원님', '사장님', '지인', '동생', '올케', '며느리'];
  var CASE = ['체험사례', '체험담', '체험기', '후기', '사례', '경험담', '체험글', '체험 후', '먹고난후', '먹고 난 후'];
  var PROMO = ['공지', '세미나', '줌', 'ZOOM', '입금', '계좌', '마감', '접수', '추첨', '회원번호', '신청', '모집', '특강', '행사', '프로모션', '이벤트', '할인', '특가', '오더', '택배', '송장', '일정', '명단', '총회', '정기모임', '발주', '배송', '출고', '교육위원회', '설명회', '간담회', '안내말씀', '공문', '제출', '마감일', '선착순', '당첨', '경품', '사은품', '쿠폰'];
  var CONGRAT = ['축하', '승급', '달성', '핀 ', '마스터', '프론티어', '오너', '자이언트', '하이패밀리', '고마스타', '하이마스타', '첫핀', '축 승', '승진'];

  var SYN = {
    '훌스': '음파방석', 'hools': '음파방석', 'hoois': '음파방석', '홀스': '음파방석',
    '라파': '라파402', '우먼골드': '에스론우먼골드', '에스론': '에스론우먼골드',
    'c3': '커큐민', 'c3맥스': '커큐민', '프로플리스': '프로폴리스',
    '메티엑티브': '메타엑티브', '마그본': '칼슘마그네슘', 'k2마그본': '칼슘마그네슘'
  };

  var PRODUCT_CHIP_ORDER = ['라파402', '음파방석', '커큐민', '멀티돔', '메타엑티브', '에스론우먼골드', '가시엉겅퀴', '키뮨', '프로폴리스', '애피더스', '매직포인트', '유산균', '떼즈블랑', '진홍삼', '참효소', '오메가3'];
  var SYMPTOM_CHIP_ORDER = ['관절·무릎', '허리·디스크', '혈압', '당뇨·혈당', '수면·불면', '소화·변비', '갱년기', '피부', '면역·감기', '피로', '눈', '체중·다이어트'];

  var SURNAME = '김이박최정강조윤장임한오서신권황안송류유홍전고문양손배백허남심노하곽성차주우구민진지엄채원천방공현함변염여추도소석선설마길연위표명기반왕금옥육인맹제모탁국어은편용예경봉사부';
  var BLOCK = ('사장님 회원님 고객님 대표님 원장님 선생님 부장님 팀장님 이사님 사모님 형님 누님 언니 오빠 여사님 전무님 실장님 과장님 점장님 총무님 강사님 스폰서 파트너 코치 입니다 사람 이것 이게 이번 이때 이제 여기 저기 우리 저희 모두 정말 너무 진짜 하나 둘 셋 때문 경우 생각 마음 건강 사랑 감사 행복 가족 회원 고객 제품 사업 모임 교육 세미나 지점 센터 화이팅 파이팅 하이리빙 선물 사랑해 고맙습니다 감사합니다 축하합니다 안녕하세요 반갑습니다 건강하세요 행복하세요 여러분 자기 오늘 내일 어제 아침 저녁 하루 매일 시간 사람들 여성 남성 소비자 회원들 제품들 고객들').split(' ');
  var STORE_KEY = 'woori_added_v1';
  var BASE = [];
  var ADDED = [];
  var ALL = [];
  var query = '';
  var sortMode = 'score';
  var shown = 10;
  var currentResults = [];
  var currentQProds = [];
  var searchTimer = null;

  /* ---------------- utils ---------------- */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function norm(s) { return s.toLowerCase().replace(/\s+/g, ''); }
  function countHits(t, arr) { var n = 0; for (var i = 0; i < arr.length; i++) { var p = -1; while ((p = t.indexOf(arr[i], p + 1)) !== -1) n++; } return n; }
  function normKey(t) { return t.replace(/[^가-힣a-zA-Z0-9]/g, '').toLowerCase(); }
  function fmt(n) { return n.toLocaleString('ko-KR'); }

  /* ---------------- 개인정보 마스킹 ---------------- */
  function maskName(name) {
    var n = String(name || '').trim().replace(/^[^0-9A-Za-z가-힣_]+/, '');
    if (!n || n === '(알 수 없음)' || n === '알수없음') return '익명';
    var pm = n.match(/[\(\[]([가-힣]{3,4})[\)\]]/);
    if (pm) n = pm[1];
    else n = n.replace(/[\(\[](?:[^\)\]]*)[\)\]]/g, '').trim();
    var hangul = n.match(/[가-힣]+/g);
    var joined = hangul ? hangul.join('') : '';
    if (hangul && n.replace(/\s+/g, '') === joined && joined.length >= 2 && joined.length <= 4) {
      return joined.length >= 3 ? joined[0] + 'OO' : joined[0] + 'O';
    }
    if (hangul && hangul.length) return hangul[0][0] + 'OO';
    if (/^[A-Za-z]/.test(n)) return n[0].toUpperCase() + 'OO';
    return '익명';
  }
  function maskText(t, authorRaw, masked) {
    t = t.replace(/\b\d{6}[-\s]?[1-4]\d{6}\b/g, '******-*******');
    t = t.replace(/0(?:1[016789]|2|3[1-3]|4[1-4]|5[1-5]|6[1-4]|7[0]?|8[0]?)[-\s.]?\d{3,4}[-\s.]?\d{4}/g, '010-****-****');
    t = t.replace(/\b\d{2,6}[-\s]\d{2,6}[-\s]\d{2,8}\b/g, '***-***-****');
    t = t.replace(/\b\d{8,}\b/g, '********');
    t = t.replace(/(회원\s*번호\s*[:：]?\s*)[0-9\-]{4,}/g, '$1****');
    if (authorRaw) {
      var cands = [String(authorRaw).trim()];
      var mm = String(authorRaw).match(/[\(\[]([가-힣]{2,4})[\)\]]/g);
      if (mm) cands = cands.concat(mm);
      cands.forEach(function (c) {
        c = c.replace(/[\(\)\[\]]/g, '').trim();
        if (c.length >= 3 && c.length <= 4 && /^[가-힣]+$/.test(c) && BLOCK.indexOf(c) === -1 && SURNAME.indexOf(c[0]) !== -1) {
          t = t.split(c).join(masked);
        }
      });
    }
    var honor = new RegExp('([' + SURNAME + '])([가-힣]{2})(?=\\s?(?:님|사장|회원|강사|선생|대표|원장|부장|팀장|이사|전무|실장|과장|점장|총무|스폰서|파트너|코치|팀|입니다))', 'g');
    t = t.replace(honor, '$1OO');
    return t;
  }

  /* ---------------- 텍스트 정리 ---------------- */
  function cleanText(raw) {
    var lines = String(raw).replace(/\r\n?/g, '\n').replace(/\u200b/g, '').split('\n');
    var out = [];
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i].trim();
      ln = ln.replace(/^[■▣●○◇◆★☆▶▷※\-\*\#·•]+\s*/, '');
      ln = ln.replace(/[■▣●○◇◆★☆▶▷※]+\s*$/, '');
      ln = ln.replace(/[\(\[]\s*(하트|굿|짱|최고|박수|엄지|웃음|미소|꽃|별|해|손|과일|초롱초롱|선물|커피|아이스커피|러브|땡큐|굿잡|하트뿅뿅|박수짝짝|만세|화이팅|파이팅|좋아요|감사|사랑|미안|눈물|땀|축하|생일|케이크|맥주|건배)\s*[\)\]]/g, '');
      ln = ln.replace(/^[♡♥☆★ㅋㅎ~\s\.!]+/, '');
      ln = ln.replace(/^[^\w가-힣]+/, '');
      ln = ln.replace(/(~|\^){2,}/g, '$1$1').replace(/\^\^\^/g, '^^');
      ln = ln.trim();
      if (!ln) { if (out.length && out[out.length - 1] !== '') out.push(''); continue; }
      if (/메시지가\s*삭제되었습니다/.test(ln)) continue;
      if (/^(사진|동영상|이모티콘|음성메시지|파일|지도|투표|연락처)$/.test(ln)) continue;
      if (/함께라서\s*가능한\s*(기적|기적!)/.test(ln)) continue;
      if (/^우리\s*(함께|그룹)?\s*(화이팅|파이팅)/.test(ln) || /^하이리빙\s*(화이팅|건식이\s*짱)/.test(ln)) continue;
      if (/^[\^\s~ㅎㅋㅠ\.!]+$/.test(ln)) continue;
      if (out.length && out[out.length - 1] === '' && ln === '') continue;
      out.push(ln);
    }
    var t = out.join('\n').replace(/\n{3,}/g, '\n\n').replace(/[ \t]{2,}/g, ' ').trim();
    t = t.replace(/([가-힣])\.([가-힣])/g, '$1 $2');
    t = t.replace(/(?<!\n)\n(?!\n)/g, ' ').replace(/ {2,}/g, ' ').trim();
    return t;
  }

  /* ---------------- 분석/점수 ---------------- */
  function analyze(text) {
    var L = text.replace(/\s/g, '').length;
    var flat = text.replace(/\s/g, '');
    var prods = [], pos = {}, hits = 0;
    for (var i = 0; i < PRODUCTS.length; i++) {
      var canon = PRODUCTS[i][0], syns = PRODUCTS[i][1];
      var min = 1e9;
      for (var j = 0; j < syns.length; j++) {
        var k = flat.indexOf(syns[j].replace(/\s/g, ''));
        if (k !== -1 && k < min) min = k;
      }
      if (min < 1e9) { prods.push(canon); pos[canon] = min; hits++; }
    }
    prods.sort(function (a, b) { return pos[a] - pos[b]; });
    var syms = [];
    for (var s = 0; s < SYMPTOMS.length; s++) {
      var words = SYMPTOMS[s][1];
      for (var w = 0; w < words.length; w++) {
        if (text.indexOf(words[w]) !== -1) { syms.push(SYMPTOMS[s][0]); break; }
      }
    }
    return {
      L: L, prods: prods, prodHits: hits, syms: syms,
      c: countHits(text, CHANGE), sk: countHits(text, SICK), tm: countHits(text, TIME),
      fp: countHits(text, FIRST), cs: countHits(text, CASE),
      promo: countHits(text, PROMO), congr: countHits(text, CONGRAT),
      symc: (text.match(/[■◇●○※★☆▶▷◆□◎△▽]/g) || []).length,
      urls: (text.match(/https?:\/\/|www\./g) || []).length
    };
  }
  function scoreOf(a, year) {
    var sc = 0;
    sc += Math.min(a.c, 4) * 6;
    sc += Math.min(a.syms.length, 4) * 4;
    sc += Math.min(a.sk, 3) * 2;
    sc += Math.min(a.tm, 3) * 2;
    if (a.prodHits) sc += 8;
    if (a.fp) sc += 5;
    if (a.cs) sc += 6;
    var L = a.L;
    if (L >= 120 && L <= 700) sc += 10;
    else if (L >= 80 && L < 120) sc += 6;
    else if (L > 700 && L <= 1000) sc += 3;
    else if (L > 1200) sc -= 8;
    sc += ({ 2026: 6, 2025: 5, 2024: 2 })[year] || 0;
    sc -= Math.min(a.promo, 4) * 5;
    sc -= Math.min(a.congr, 3) * 6;
    sc -= a.symc * 5;
    sc -= a.urls * 8;
    return Math.round(sc * 10) / 10;
  }
  function keep(a) {
    if (a.L < 60) return false;
    if (a.L < 80 && !a.prodHits) return false;
    if (!a.prods.length) return false;
    if (a.urls >= 2) return false;
    if (a.symc >= 3) return false;
    if (a.symc >= 2 && a.c < 2) return false;
    if (a.promo >= 3) return false;
    if (a.promo >= 2 && a.c === 0) return false;
    if (a.congr >= 2 && a.c === 0 && a.syms.length < 2) return false;
    if (a.congr >= 3 && a.c < 3) return false;
    if (a.c === 0) return false;
    if (a.syms.length === 0 && a.sk === 0 && a.c < 2) return false;
    return true;
  }

  /* ---------------- 카톡 파일 파싱 ---------------- */
  var HDR = /^(\d{4}년 \d{1,2}월 \d{1,2}일 (?:오전|오후) \d{1,2}:\d{2}), ([^:\n]+?) : (.*)$/;
  var SYSLINE = /^\d{4}년 \d{1,2}월 \d{1,2}일 (?:오전|오후) \d{1,2}:\d{2}/;

  function parseDate(d) {
    var m = d.match(/(\d{4})년 (\d{1,2})월 (\d{1,2})일 (오전|오후) (\d{1,2}):(\d{2})/);
    if (!m) return null;
    var y = +m[1], mo = +m[2], da = +m[3];
    return y + '-' + ('0' + mo).slice(-2) + '-' + ('0' + da).slice(-2);
  }

  function parseTxt(raw) {
    raw = String(raw).replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
    var lines = raw.split('\n');
    var msgs = [], cur = null;
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i];
      var m = ln.match(HDR);
      if (m) {
        if (cur) msgs.push(cur);
        cur = { d: m[1], a: m[2].trim(), t: m[3] };
      } else if (SYSLINE.test(ln)) {
        if (cur) msgs.push(cur);
        cur = null;
      } else if (cur) {
        cur.t += '\n' + ln;
      }
    }
    if (cur) msgs.push(cur);
    return msgs;
  }

  function extractReviews(raw, existingKeys) {
    var msgs = parseTxt(raw);
    var out = [], dup = 0, rejected = 0, seen = {};
    existingKeys.forEach(function (k) { seen[k] = 1; });
    for (var i = 0; i < msgs.length; i++) {
      var msg = msgs[i];
      var date = parseDate(msg.d);
      if (!date) continue;
      var text = cleanText(msg.t);
      if (!text) continue;
      var a = analyze(text);
      if (!keep(a)) { rejected++; continue; }
      var author = maskName(msg.a);
      text = maskText(text, msg.a, author).replace(/https?:\/\/\S+|www\.\S+/g, '').trim();
      if (!text) { rejected++; continue; }
      a = analyze(text);
      var key = normKey(text).slice(0, 60);
      if (!key || seen[key]) { dup++; continue; }
      seen[key] = 1;
      out.push({
        author: author, date: date, yearMonth: date.slice(0, 4) + '.' + date.slice(5, 7),
        text: text, score: scoreOf(a, date.slice(0, 4)),
        tags: a.prods.slice(0, 2).concat(a.syms.slice(0, 3)), added: true
      });
    }
    return { items: out, dup: dup, rejected: rejected, total: msgs.length };
  }

  /* ---------------- 렌더 ---------------- */
  function buildAll() {
    ALL = ADDED.concat(BASE);
    ALL.forEach(function (r) {
      r._hay = norm(r.text + ' ' + r.tags.join(' '));
    });
    var total = ALL.length, minD = '9999', maxD = '0000';
    ALL.forEach(function (r) {
      if (r.date < minD) minD = r.date;
      if (r.date > maxD) maxD = r.date;
    });
    $('statTotal').textContent = fmt(total);
    if (minD !== '9999') $('statPeriod').textContent = minD.slice(0, 4) + ' – ' + maxD.slice(0, 4);
    renderChips();
    updateAddedInfo();
  }

  function tagCounts() {
    var c = {};
    ALL.forEach(function (r) {
      r.tags.forEach(function (t) { c[t] = (c[t] || 0) + 1; });
    });
    return c;
  }

  function renderChips() {
    var counts = tagCounts();
    var pc = $('productChips'), sc = $('symptomChips');
    pc.innerHTML = '<button class="chip" data-q="">전체</button>';
    PRODUCT_CHIP_ORDER.forEach(function (name) {
      if (!counts[name] || counts[name] < 5) return;
      pc.insertAdjacentHTML('beforeend', '<button class="chip" data-q="' + esc(name) + '">' + esc(name) + '<span class="n">' + counts[name] + '</span></button>');
    });
    sc.innerHTML = '';
    SYMPTOM_CHIP_ORDER.forEach(function (name) {
      if (!counts[name]) return;
      sc.insertAdjacentHTML('beforeend', '<button class="chip" data-q="' + esc(name) + '">' + esc(name) + '</button>');
    });
  }

  function tokenVariants(t) {
    var v = [t];
    if (t.length > 2) {
      var s = t.replace(/(이|가|은|는|을|를|에|의|도|와|과|으로|로|에서|에게|께)$/, '');
      if (s && s !== t && s.length >= 1) v.push(s);
    }
    return v;
  }

  function search(q) {
    var raw = q.trim();
    if (!raw) {
      var arr = ALL.slice().sort(function (a, b) {
        if (sortMode === 'date') return a.date < b.date ? 1 : a.date > b.date ? -1 : b.score - a.score;
        return b.score - a.score || (a.date < b.date ? 1 : -1);
      });
      return { items: arr, tokens: [] };
    }
    var toks = raw.toLowerCase().split(/[\s,]+/).filter(Boolean).map(function (t) { return SYN[t] || t; });
    var expanded = [];
    toks.forEach(function (t) { tokenVariants(t).forEach(function (v) { expanded.push(v); }); });
    var results = [];
    for (var i = 0; i < ALL.length; i++) {
      var r = ALL[i], hit = 0;
      for (var j = 0; j < toks.length; j++) {
        var vs = tokenVariants(toks[j]);
        for (var k = 0; k < vs.length; k++) {
          if (r._hay.indexOf(norm(vs[k])) !== -1) { hit++; break; }
        }
      }
      if (!hit) continue;
      var tier = hit === toks.length ? 0 : 1;
      var prim = (toks.length && PRODUCT_SET[toks[0]] && r.tags[0] === toks[0]) ? 0 : 1;
      results.push({ r: r, tier: tier, prim: prim });
    }
    results.sort(function (a, b) {
      if (a.tier !== b.tier) return a.tier - b.tier;
      if (a.prim !== b.prim) return a.prim - b.prim;
      if (sortMode === 'date') {
        if (a.r.date !== b.r.date) return a.r.date < b.r.date ? 1 : -1;
        return b.r.score - a.r.score;
      }
      return b.r.score - a.r.score || (a.r.date < b.r.date ? 1 : -1);
    });
    return { items: results.map(function (x) { return x.r; }), tokens: expanded };
  }

  /* ---------------- 카드 제목 ---------------- */
  function starName(name) {
    return String(name || '익명').replace(/O+$/, function (m) { return new Array(m.length + 1).join('*'); });
  }
  function shownDate(r) {
    var d = String(r.date || '');
    if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return d.replace(/-/g, '.');
    return String(r.yearMonth || '').replace(/-/g, '.');
  }
  function queryProducts(q) {
    var raw = String(q || '').trim().toLowerCase();
    if (!raw) return [];
    var out = [];
    raw.split(/[\s,]+/).forEach(function (t) {
      if (!t) return;
      var vs = tokenVariants(SYN[t] || t);
      for (var i = 0; i < vs.length; i++) {
        if (PRODUCT_SET[vs[i]] && out.indexOf(vs[i]) === -1) out.push(vs[i]);
      }
    });
    return out;
  }
  function reviewProduct(r, qProds) {
    var tags = r.tags || [], i;
    for (i = 0; i < qProds.length; i++) {
      if (tags.indexOf(qProds[i]) !== -1) return qProds[i];
    }
    for (i = 0; i < tags.length; i++) {
      if (PRODUCT_SET[tags[i]]) return tags[i];
    }
    return '제품';
  }
  function reviewTitle(r, qProds) {
    return starName(r.author) + '(' + shownDate(r) + ') ' + reviewProduct(r, qProds) + ' 체험담';
  }

  function highlight(text, tokens) {
    if (!tokens.length) return esc(text);
    var alts = tokens.filter(Boolean).sort(function (a, b) { return b.length - a.length; }).map(escRe);
    if (!alts.length) return esc(text);
    var re = new RegExp('(' + alts.join('|') + ')', 'gi');
    var out = '', last = 0, m;
    while ((m = re.exec(text)) !== null) {
      out += esc(text.slice(last, m.index)) + '<mark>' + esc(m[0]) + '</mark>';
      last = m.index + m[0].length;
      if (re.lastIndex === m.index) re.lastIndex++;
    }
    return out + esc(text.slice(last));
  }

  function cardHTML(r, idx, tokens, qProds) {
    var rank = idx + 1;
    var body = r.text.replace(/\n{2,}/g, '\n');
    var cls = rank === 1 ? ' top1' : rank === 2 ? ' top2' : rank === 3 ? ' top3' : '';
    var tags = r.tags.map(function (t) {
      var isP = PRODUCT_SET[t];
      return '<span class="tag ' + (isP ? 'prod' : 'sym') + '">' + esc(t) + '</span>';
    }).join('');
    var long = body.length > 170;
    var title = '<span class="t-name">' + esc(starName(r.author)) + '</span>' +
      '<span class="t-date">(' + esc(shownDate(r)) + ')</span> ' +
      '<span class="t-prod">' + esc(reviewProduct(r, qProds)) + '</span> 체험담';
    return '' +
      '<article class="card" style="animation-delay:' + Math.min(idx, 8) * 28 + 'ms">' +
        '<div class="card-head">' +
          '<div class="rank' + cls + '">' + rank + '위</div>' +
          '<div class="who">' +
            '<h3 class="card-title">' + title + '</h3>' +
            '<span class="meta">' + (r.added ? '추가한 체험담' : '우리그룹 사장님') + '</span>' +
          '</div>' +
          '<button class="copy-btn" type="button" data-copy="' + idx + '" aria-label="체험담 복사">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M15 6.5V5a1.5 1.5 0 0 0-1.5-1.5H5A1.5 1.5 0 0 0 3.5 5v8.5A1.5 1.5 0 0 0 5 15h1.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>' +
            '<span>복사</span></button>' +
        '</div>' +
        '<div class="tags">' + tags + '</div>' +
        '<div class="card-text' + (long ? ' clamped' : '') + '">' + highlight(body, tokens) + '</div>' +
        (long ? '<button class="more-text" type="button" data-more="' + idx + '">더 보기</button>' : '') +
      '</article>';
  }

  function render() {
    var q = query;
    var res = search(q);
    currentResults = res.items;
    currentQProds = queryProducts(q);
    var list = $('list');
    var title = $('resultTitle'), sub = $('resultSub');
    var total = res.items.length;

    if (!q) {
      title.textContent = sortMode === 'date' ? '최신 체험담' : '최근 인기 체험담';
      sub.textContent = (sortMode === 'date' ? '최신순' : '중요도 순') + ' 상위 ' + Math.min(10, total) + '건 · 전체 ' + fmt(ALL.length) + '건';
    } else {
      title.innerHTML = '<span class="hl">' + esc(q) + '</span> 검색 결과';
      sub.textContent = (sortMode === 'date' ? '최신순' : '중요도 순') + ' · 총 ' + fmt(total) + '건' +
        (total > 10 ? ' 중 상위 ' + Math.min(shown, total) + '건' : '');
    }

    if (!ALL.length) {
      list.innerHTML = '<div class="skel"></div><div class="skel" style="margin-top:14px"></div>';
      return;
    }
    if (!total) {
      list.innerHTML = '<div class="empty"><div class="big">🔎</div><b>검색 결과가 없습니다</b>' +
        '<p>다른 제품명이나 증상으로 찾아보세요. 예: 무릎, 혈압, 수면</p>' +
        '<div class="sugs"><button class="chip" data-q="라파402">라파402</button><button class="chip" data-q="음파방석">음파방석</button><button class="chip" data-q="관절·무릎">관절·무릎</button></div></div>';
      $('moreBtn').hidden = true;
      return;
    }
    var slice = res.items.slice(0, shown);
    list.innerHTML = slice.map(function (r, i) { return cardHTML(r, i, res.tokens, currentQProds); }).join('');
    Array.prototype.forEach.call(list.querySelectorAll('.card'), function (card) {
      var tx = card.querySelector('.card-text');
      var btn = card.querySelector('.more-text');
      if (btn && tx && tx.scrollHeight <= tx.clientHeight + 2) { btn.remove(); tx.classList.remove('clamped'); }
    });
    var moreBtn = $('moreBtn');
    if (total > shown) {
      moreBtn.hidden = false;
      $('moreCount').textContent = '(' + fmt(total) + '건 중 ' + fmt(shown) + '건 표시)';
    } else {
      moreBtn.hidden = true;
    }
  }

  /* ---------------- 복사 ---------------- */
  function doCopy(idx, btn) {
    var r = currentResults[idx];
    if (!r) return;
    var text = reviewTitle(r, currentQProds) + '\n\n' + r.text.replace(/\n{2,}/g, '\n');
    function done() {
      btn.classList.add('done');
      btn.querySelector('span').textContent = '복사됨';
      toast('체험담을 복사했습니다. 카톡에 붙여넣으세요.');
      setTimeout(function () {
        btn.classList.remove('done');
        btn.querySelector('span').textContent = '복사';
      }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallback(text, done); });
    } else fallback(text, done);
  }
  function fallback(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { toast('복사에 실패했습니다. 글을 길게 눌러 복사해 주세요.'); }
    document.body.removeChild(ta);
  }

  var toastTimer = null;
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2400);
  }

  /* ---------------- 업로드 ---------------- */
  var pendingFiles = [];
  function openModal() {
    $('uploadModal').hidden = false;
    document.body.style.overflow = 'hidden';
    updateAddedCount();
  }
  function closeModal() {
    $('uploadModal').hidden = true;
    document.body.style.overflow = '';
  }
  function updateAddedCount() {
    $('addedCount').textContent = fmt(ADDED.length) + '건';
  }
  function updateAddedInfo() {
    $('addedInfo').textContent = ADDED.length ? '이 브라우저에 추가된 체험담 ' + fmt(ADDED.length) + '건이 함께 검색됩니다.' : '';
  }

  function handleFiles(files) {
    if (!files || !files.length) return;
    var list = Array.prototype.slice.call(files).filter(function (f) { return /\.txt$/i.test(f.name); });
    if (!list.length) { toast('카카오톡에서 내보낸 .txt 파일을 선택해 주세요.'); return; }
    $('progress').hidden = false;
    $('uploadResult').hidden = true;
    var existingKeys = ALL.map(function (r) { return normKey(r.text).slice(0, 60); });
    var added = [], dup = 0, rejected = 0, total = 0, done = 0;

    function finish() {
      $('progress').hidden = true;
      if (added.length) {
        var startId = ADDED.length;
        added.forEach(function (r, i) { r.id = 'u' + (startId + i + 1); });
        ADDED = added.concat(ADDED);
        try { localStorage.setItem(STORE_KEY, JSON.stringify(ADDED)); } catch (e) {
          toast('저장 공간이 부족해 이번 추가분은 이 화면에서만 보입니다.');
        }
        buildAll();
        render();
      }
      $('uploadResult').hidden = false;
      $('uploadResult').innerHTML = '<b>' + fmt(added.length) + '건</b>을 새로 추가했습니다.' +
        '<div class="warn">중복 ' + fmt(dup) + '건 · 공지·축하·단문 ' + fmt(rejected) + '건은 제외했습니다. (전체 ' + fmt(total) + '개 메시지 확인)</div>';
      updateAddedCount();
    }

    list.forEach(function (file) {
      var reader = new FileReader();
      reader.onload = function (e) {
        var res = extractReviews(e.target.result, existingKeys);
        added = added.concat(res.items);
        res.items.forEach(function (r) { existingKeys.push(normKey(r.text).slice(0, 60)); });
        dup += res.dup; rejected += res.rejected; total += res.total;
        done++;
        if (done === list.length) finish();
      };
      reader.onerror = function () {
        done++;
        toast('파일을 읽지 못했습니다: ' + file.name);
        if (done === list.length) finish();
      };
      reader.readAsText(file, 'utf-8');
    });
  }

  /* ---------------- 이벤트 ---------------- */
  function setQuery(q, opts) {
    query = q || '';
    shown = 10;
    $('q').value = query;
    $('clearBtn').hidden = !query;
    document.querySelectorAll('.chip').forEach(function (c) {
      c.classList.toggle('is-on', query ? c.getAttribute('data-q') === query : c.getAttribute('data-q') === '');
    });
    render();
    if (!opts || !opts.silent) {
      var y = $('list').getBoundingClientRect().top + window.pageYOffset - 90;
      if (window.pageYOffset > y) window.scrollTo({ top: y, behavior: 'smooth' });
   }
  }

  function bind() {
    var input = $('q');
    input.addEventListener('input', function () {
      $('clearBtn').hidden = !input.value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () { setQuery(input.value, { silent: true }); }, 140);
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); input.blur(); setQuery(input.value); }
    });
    $('clearBtn').addEventListener('click', function () { setQuery(''); input.focus(); });

    document.addEventListener('click', function (e) {
      var chip = e.target.closest('.chip');
      if (chip) {
        var q = chip.getAttribute('data-q') || '';
        setQuery(q === query ? '' : q);
        return;
      }
      var cp = e.target.closest('.copy-btn');
      if (cp) { doCopy(+cp.getAttribute('data-copy'), cp); return; }
      var mt = e.target.closest('.more-text');
      if (mt) {
        var card = mt.closest('.card');
        var tx = card.querySelector('.card-text');
        tx.classList.toggle('clamped');
        mt.textContent = tx.classList.contains('clamped') ? '더 보기' : '접기';
        return;
      }
      var sb = e.target.closest('.sort-btn');
      if (sb) {
        sortMode = sb.getAttribute('data-sort');
        document.querySelectorAll('.sort-btn').forEach(function (b) { b.classList.toggle('is-on', b === sb); });
        shown = 10;
        render();
        return;
      }
      if (e.target.closest('[data-close]')) closeModal();
    });

    $('moreBtn').addEventListener('click', function () { shown += 10; render(); });
    $('openUpload').addEventListener('click', openModal);
    $('resetAdded').addEventListener('click', function () {
      if (!ADDED.length) { toast('추가한 체험담이 없습니다.'); return; }
      if (!confirm('이 브라우저에 추가한 체험담 ' + ADDED.length + '건을 모두 지울까요?')) return;
      ADDED = [];
      try { localStorage.removeItem(STORE_KEY); } catch (e) {}
      buildAll();
      render();
      updateAddedCount();
      $('uploadResult').hidden = true;
      toast('추가한 체험담을 지웠습니다.');
    });

    var dz = $('dropZone');
    ['dragenter', 'dragover'].forEach(function (ev) {
      dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.add('drag'); });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.remove('drag'); });
    });
    dz.addEventListener('drop', function (e) {
      if (e.dataTransfer && e.dataTransfer.files) handleFiles(e.dataTransfer.files);
    });
    $('fileInput').addEventListener('change', function (e) { handleFiles(e.target.files); e.target.value = ''; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
  }

  /* ---------------- 시작 ---------------- */
  function loadAdded() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        var arr = JSON.parse(raw);
        if (Array.isArray(arr)) ADDED = arr.filter(function (r) { return r && r.text && r.tags; });
      }
    } catch (e) { ADDED = []; }
  }

  function init() {
    if (window.matchMedia('(max-width:720px)').matches) {
      $('q').placeholder = '제품명이나 증상으로 검색 (예: 라파402)';
    }
    loadAdded();
    bind();
    $('list').innerHTML = '<div class="skel"></div><div class="skel" style="margin-top:14px"></div><div class="skel" style="margin-top:14px"></div>';
    fetch('data/reviews.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (data) {
        BASE = data;
        buildAll();
        render();
      })
      .catch(function (err) {
        $('list').innerHTML = '<div class="empty"><div class="big">⚠️</div><b>체험담을 불러오지 못했습니다</b>' +
          '<p>' + esc(err.message) + ' — 잠시 후 새로고침해 주세요.</p></div>';
      });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
