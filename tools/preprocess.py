#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""카카오톡 그룹 대화에서 제품 체험담만 추출해 reviews.json 생성."""
import re, json, sys, os, collections, unicodedata

SRC = sys.argv[1] if len(sys.argv) > 1 else 'downloads/kakao_group_chat.txt'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'work/woori-review/site/data/reviews.json'

HDR = re.compile(r'^(\d{4}년 \d{1,2}월 \d{1,2}일 (?:오전|오후) \d{1,2}:\d{2}), ([^:\n]+?) : (.*)$')
SYS = re.compile(r'^\d{4}년 \d{1,2}월 \d{1,2}일 (?:오전|오후) \d{1,2}:\d{2}')


def parse(path):
    raw = open(path, encoding='utf-8-sig').read().replace('\r\n', '\n').replace('\r', '\n')
    msgs, cur = [], None
    for line in raw.split('\n'):
        line = line.replace('\ufeff', '')
        m = HDR.match(line)
        if m:
            if cur:
                msgs.append(cur)
            cur = {'d': m.group(1), 'a': m.group(2).strip(), 't': m.group(3)}
        elif SYS.match(line):
            if cur:
                msgs.append(cur)
            cur = None
        elif cur is not None:
            cur['t'] += '\n' + line
    if cur:
        msgs.append(cur)
    return msgs


# ---------- 개인정보 마스킹 ----------
def mask_name(name):
    n = name.strip()
    n = re.sub(r'^[\W_]+', '', n)
    if not n or n in ('(알 수 없음)', '알수없음'):
        return '익명'
    # 괄호 안 실명(3~4자 한글)만 우선 사용: 김영희(비) -> 김영희, 序玹(김복임) -> 김복임
    pm = re.search(r'[\(\[]([가-힣]{3,4})[\)\]]', n)
    if pm:
        n = pm.group(1)
    else:
        n = re.sub(r'[\(\[][^\)\]]*[\)\]]', '', n).strip()
    hangul = re.findall(r'[가-힣]+', n)
    if hangul and n.replace(' ', '') == ''.join(hangul) and len(''.join(hangul)) in (2, 3, 4):
        full = ''.join(hangul)
        if len(full) >= 3:
            return full[0] + 'OO'
        return full[0] + 'O'
    # 닉네임: 앞 한글 1~2자 + OO
    if hangul:
        head = hangul[0]
        return head[0] + 'OO'
    if re.match(r'[A-Za-z]', n):
        return n[0].upper() + 'OO'
    return '익명'


PHONE = re.compile(r'0(?:1[016789]|2|3[1-3]|4[1-4]|5[1-5]|6[1-4]|7[0]?|8[0]?)[\-\s\.]?\d{3,4}[\-\s\.]?\d{4}')
RRN = re.compile(r'\b\d{6}[\-\s]?[1-4]\d{6}\b')
ACCT = re.compile(r'\b\d{2,6}[-\s]\d{2,6}[-\s]\d{2,8}\b')
LONGNUM = re.compile(r'\b\d{8,}\b')


SURNAMES = set('김이박최정강조윤장임한오서신권황안송류유홍전고문양손배백허남심노하곽성차주우구민진지엄채원천방공현함변염여추도소석선설마길연위표명기반왕금옥육인맹제모탁국어은편용예경봉사부')
BLOCK = set('사장님 회원님 고객님 대표님 원장님 선생님 부장님 팀장님 이사님 사모님 형님 누님 언니 오빠 여사님 전무님 실장님 과장님 점장님 총무님 강사님 스폰서 파트너 코치 입니다 사람 이것 이게 이번 이때 이제 여기 저기 우리 저희 모두 정말 너무 진짜 하나 둘 셋 때문 경우 생각 마음 건강 사랑 감사 행복 가족 회원 고객 제품 사업 모임 교육 세미나 지점 센터 화이팅 파이팅 하이리빙 선물 사랑해 고맙습니다 감사합니다 축하합니다 안녕하세요 반갑습니다 건강하세요 행복하세요 여러분 자기 오늘 내일 어제 아침 저녁 하루 매일 시간 사람들 여성 남성 소비자 회원들 제품들 고객들'.split())


def name_core(n):
    pm = re.search(r'[\(\[]([가-힣]{3,4})[\)\]]', n)
    if pm:
        return pm.group(1)
    n2 = re.sub(r'[\(\[][^\)\]]*[\)\]]', '', n)
    parts = re.findall(r'[가-힣]{2,4}', n2)
    for p in parts:
        if len(p) == 3 and p[0] in SURNAMES:
            return p
    return parts[-1] if parts else ''


def mask_text(t, author_raw=None, masked_name=None, member_names=None):
    t = RRN.sub('******-*******', t)
    t = PHONE.sub('010-****-****', t)
    t = ACCT.sub('***-***-****', t)
    t = LONGNUM.sub('********', t)
    t = re.sub(r'(회원\s*번호\s*[:：]?\s*)[0-9\-]{4,}', r'\1****', t)
    if author_raw:
        for cand in [author_raw] + re.findall(r'[\(\[][가-힣]{2,4}[\)\]]', author_raw):
            cand = cand.strip('()[]').strip()
            if 3 <= len(cand) <= 4 and re.fullmatch(r'[가-힣]+', cand) and cand not in BLOCK and cand[0] in SURNAMES:
                t = t.replace(cand, masked_name)
    if member_names:
        for pat, repl in member_names:
            t = pat.sub(repl, t)
    return t


# ---------- 사전 ----------
PRODUCTS = [
    ('라파402', ['라파402', '라파 402', '라파']),
    ('음파방석', ['음파방석', '훌스', 'HOOLS', 'Hools']),
    ('키뮨', ['키뮨']),
    ('커큐민', ['커큐민', 'C3맥스', 'C3 맥스']),
    ('에스론우먼골드', ['에스론', '우먼골드']),
    ('애피더스', ['애피더스']),
    ('멀티돔', ['멀티돔']),
    ('메타엑티브', ['메타엑티브', '메티엑티브']),
    ('매직포인트', ['매직포인트']),
    ('떼즈블랑', ['떼즈블랑']),
    ('미라클골드', ['미라클']),
    ('진홍삼', ['진홍삼']),
    ('프로폴리스', ['프로폴리스', '프로플리스']),
    ('당식이밸런스', ['당식이밸런스']),
    ('참효소', ['참효소']),
    ('비타민C', ['비타민C', '비타민 C']),
    ('오메가3', ['오메가3', '오메가 3', '오메가']),
    ('유산균', ['유산균', '프로바이오틱스']),
    ('홍삼', ['홍삼']),
    ('콜라겐', ['콜라겐']),
    ('루테인', ['루테인']),
    ('밀크씨슬', ['밀크씨슬']),
    ('가시엉겅퀴', ['가시엉겅퀴']),
    ('글루코사민', ['글루코사민']),
    ('칼슘마그네슘', ['칼슘', '마그네슘']),
]
PROD_KEYS = [(canon, [s.replace(' ', '') for s in syns]) for canon, syns in PRODUCTS]

SYMPTOM_TAGS = [
    ('관절·무릎', ['무릎', '관절', '연골']),
    ('허리·디스크', ['허리', '디스크', '좌골']),
    ('어깨·목', ['어깨', '목이', '목을', '목덜미', '거북목', '승모', '목디스크', '목뼈', '목주변', '목아', '목구멍']),
    ('혈압', ['혈압']),
    ('당뇨·혈당', ['당뇨', '혈당']),
    ('수면·불면', ['수면', '불면', '잠을', '숙면']),
    ('소화·변비', ['소화', '변비', '숙변', '쾌변', '설사', '과민성', '장운동', '장건강', '배변', '복부팽만', '가스찬']),
    ('피로', ['피로', '기력', '피곤', '체력']),
    ('면역·감기', ['면역', '감기', '기침', '가래', '비염', '기관지']),
    ('피부', ['피부', '여드름', '아토피', '주름', '물광', '색소', '기미']),
    ('갱년기', ['갱년기', '폐경', '호르몬']),
    ('눈', ['눈이', '시력', '눈가', '안구', '백내장', '녹내장', '안과']),
    ('체중·다이어트', ['다이어트', '체중', '몸무게', '감량']),
    ('전립선', ['전립선']),
    ('혈액순환', ['혈액', '혈관', '순환', '중성지방', '콜레스테롤']),
    ('두통·어지럼', ['두통', '어지럼', '빈혈']),
    ('손발저림', ['저림', '손발', '부종', '붓기']),
    ('뼈·골다공증', ['골다공증', '골밀도', '뼈가', '뼈를', '뼈에', '척추']),
    ('간', ['간수치', '지방간', '간기능', '간이 안', '간이 좋']),
    ('위·역류', ['위염', '역류', '속쓰림', '위가']),
]

CHANGE = ['좋아졌', '좋아지', '나아졌', '나아지', '호전', '개선', '효과', '효험', '덜하', '덜해',
          '편해', '사라졌', '회복', '개운', '신기', '줄었', '늘었', '빠졌', '괜찮', '완화',
          '달라졌', '달라지', '거뜬', '가벼워', '편안', '숙면', '푹잤', '잘잤', '살것같', '정상',
          '좋더', '좋습', '좋았', '났어', '났습', '없어졌', '없어지', '멈췄', '가라앉',
          '줄어', '체감', '가볍', '풀려', '풀어졌', '사그라', '없어', '안걸리', '건강해', '좋대',
          '좋다', '낫', '완치', '호전됐', '개선됐', '나았', '괜찮아', '편해졌', '수월']
SICK = ['통증', '아팠', '아프', '시큰', '저리', '붓', '멍', '열이', '기침', '가래', '숨이', '소화가',
        '힘들', '불편', '고생', '고통', '심했', '심한', '지속', '오래']
TIME = ['일주일', '한달', '두달', '3개월', '2주', '보름', '매일', '아침', '저녁', '하루', '며칠',
        '삼일', '일주', '개월', '년', '한달만', '이틀']
FIRST = ['제가', '저는', '저희', '어머니', '아버지', '남편', '친정', '시어머니', '시아버지', '언니',
         '아들', '딸', '고객님', '회원님', '사장님', '지인', '동생', '올케', '며느리']
CASE = ['체험사례', '체험담', '체험기', '후기', '사례', '경험담', '체험글', '체험 후', '먹고난후', '먹고 난 후']

PROMO = ['공지', '세미나', '줌', 'ZOOM', '입금', '계좌', '마감', '접수', '추첨', '회원번호', '신청',
         '모집', '특강', '행사', '프로모션', '이벤트', '할인', '특가', '오더', '택배', '송장',
         '일정', '명단', '총회', '정기모임', '발주', '배송', '출고', '교육위원회', '설명회', '간담회',
         '안내말씀', '공문', '제출', '마감일', '선착순', '당첨', '경품', '사은품', '쿠폰']
CONGRAT = ['축하', '승급', '달성', '핀 ', '마스터', '프론티어', '오너', '자이언트', '하이패밀리',
           '고마스타', '하이마스타', '첫핀', '축 승', '승진']
SYM_CHARS = re.compile(r'[■◇●○※★☆▶▷◆□◎△▽]')


def clean_text(t):
    t = t.replace('\u200b', '')
    lines = []
    for ln in t.split('\n'):
        ln = ln.strip()
        ln = re.sub(r'^[■▣●○◇◆★☆▶▷◇※\-\*\#·•]+\s*', '', ln)
        ln = re.sub(r'[■▣●○◇◆★☆▶▷◇※]+\s*$', '', ln)
        if not ln:
            lines.append('')
            continue
        if re.search(r'메시지가\s*삭제되었습니다', ln):
            continue
        if re.search(r'^(사진|동영상|이모티콘|음성메시지|파일|지도|투표|연락처)$', ln):
            continue
        ln = re.sub(r'[\(\[]\s*(하트|굿|짱|최고|박수|엄지|웃음|미소|꽃|별|해|손|과일|초롱초롱|선물|커피|아이스커피|러브|땡큐|굿잡|하트뿅뿅|박수짝짝|만세|화이팅|파이팅|좋아요|감사|사랑|미안|눈물|땀|축하|생일|케이크|맥주|건배)\s*[\)\]]', '', ln)
        ln = re.sub(r'^[♡♥☆★ㅋㅎ~\s\.!]+', '', ln)
        ln = re.sub(r'^[^\w가-힣]+', '', ln)
        ln = re.sub(r'(~|\^){2,}', r'\1\1', ln)
        ln = ln.replace('^^^', '^^')
        ln = ln.strip()
        if not ln:
            continue
        if re.search(r'함께라서\s*가능한\s*(기적|기적!)', ln):
            continue
        if re.search(r'^우리\s*(함께|그룹)?\s*(화이팅|파이팅)', ln) or re.search(r'^하이리빙\s*(화이팅|건식이\s*짱)', ln):
            continue
        if re.fullmatch(r'[\^\s~ㅎㅋㅠ\.!]+', ln):
            continue
        lines.append(ln)
    t = '\n'.join(lines)
    t = re.sub(r'\n{3,}', '\n\n', t).strip()
    t = re.sub(r'[ \t]{2,}', ' ', t)
    # 한 줄바꿈은 공백으로: 카톡의 잦은 줄바꿈을 문단으로 정리
    t = re.sub(r'(?<!\n)\n(?!\n)', ' ', t)
    t = re.sub(r' {2,}', ' ', t)
    return t.strip()


def parse_date(d):
    m = re.match(r'(\d{4})년 (\d{1,2})월 (\d{1,2})일 (오전|오후) (\d{1,2}):(\d{2})', d)
    if not m:
        return None
    y, mo, da, ampm, hh, mm = m.groups()
    hh = int(hh)
    if ampm == '오후' and hh < 12:
        hh += 12
    if ampm == '오전' and hh == 12:
        hh = 0
    return f'{int(y):04d}-{int(mo):02d}-{int(da):02d}', hh * 60 + int(mm)


def count_hits(text, words):
    return sum(text.count(w) for w in words)


def analyze(text):
    L = len(re.sub(r'\s', '', text))
    prods, prod_hits = [], 0
    flat = text.replace(' ', '')
    pos_map = {}
    for canon, syns in PROD_KEYS:
        pos = [flat.find(x) for x in syns if x in flat]
        if pos:
            prods.append(canon)
            prod_hits += 1
            pos_map[canon] = min(pos)
    prods.sort(key=lambda c: pos_map.get(c, 9999))
    syms = []
    for tag, words in SYMPTOM_TAGS:
        if any(w in text for w in words):
            syms.append(tag)
    c = count_hits(text, CHANGE)
    s = count_hits(text, SICK)
    tm = count_hits(text, TIME)
    fp = count_hits(text, FIRST)
    cs = count_hits(text, CASE)
    promo = count_hits(text, PROMO)
    congr = count_hits(text, CONGRAT)
    symc = len(SYM_CHARS.findall(text))
    urls = len(re.findall(r'https?://|www\.', text))
    return dict(L=L, prods=prods, prod_hits=prod_hits, syms=syms, c=c, s=s, tm=tm, fp=fp,
                cs=cs, promo=promo, congr=congr, symc=symc, urls=urls)


def score(a, year):
    sc = 0.0
    sc += min(a['c'], 4) * 6
    sc += min(len(a['syms']), 4) * 4
    sc += min(a['s'], 3) * 2
    sc += min(a['tm'], 3) * 2
    sc += 8 if a['prod_hits'] else 0
    sc += 5 if a['fp'] else 0
    sc += 6 if a['cs'] else 0
    L = a['L']
    if 120 <= L <= 700:
        sc += 10
    elif 80 <= L < 120:
        sc += 6
    elif 700 < L <= 1000:
        sc += 3
    elif L > 1200:
        sc -= 8
    y = int(year)
    sc += {2026: 6, 2025: 5, 2024: 2}.get(y, 0)
    sc -= min(a['promo'], 4) * 5
    sc -= min(a['congr'], 3) * 6
    sc -= a['symc'] * 5
    sc -= a['urls'] * 8
    if text_excl(a) if False else False:
        pass
    return sc


def text_excl(a):
    return False


def keep(msg, a):
    if a['L'] < 60:
        return False
    if a['L'] < 80 and a['prod_hits'] == 0:
        return False
    if not a['prods']:
        return False
    if a['urls'] >= 2:
        return False
    # 공지/홍보성
    if a['symc'] >= 3:
        return False
    if a['symc'] >= 2 and a['c'] < 2:
        return False
    if a['promo'] >= 3:
        return False
    if a['promo'] >= 2 and a['c'] == 0:
        return False
    # 축하글
    if a['congr'] >= 2 and a['c'] == 0 and len(a['syms']) < 2:
        return False
    if a['congr'] >= 3 and a['c'] < 3:
        return False
    if a['c'] == 0:
        return False
    if len(a['syms']) == 0 and a['s'] == 0 and a['c'] < 2:
        return False
    return True


def norm_key(text):
    return re.sub(r'[^가-힣a-zA-Z0-9]', '', text).lower()


def shingles(s, n=3):
    s = norm_key(s)
    return set(s[i:i + n] for i in range(max(0, len(s) - n + 1)))


def main():
    msgs = parse(SRC)
    counts = collections.Counter(m['a'].strip() for m in msgs)
    core_count = collections.Counter()
    for name, c in counts.items():
        core = name_core(name)
        if len(core) >= 3 and core not in BLOCK:
            core_count[core] += c
    cores = set(core_count)
    HONOR = r'(?:님|사장|회원|강사|선생|대표|원장|부장|팀장|이사|전무|실장|과장|스폰서|파트너|코치|지사장|센터장|점장|총무|팀|입니다)'
    member_names = []
    for c in cores:
        member_names.append((re.compile(re.escape(c) + r'(?=\s?' + HONOR + r')'), c[0] + 'OO'))
    for c in cores:
        if len(c) == 3 and c[0] in SURNAMES and core_count[c] >= 30:
            member_names.append((re.compile(r'(?<![가-힣])' + re.escape(c) + r'(?![가-힣])'), c[0] + 'OO'))
    rows = []
    for m in msgs:
        dt = parse_date(m['d'])
        if not dt:
            continue
        date, _ = dt
        raw_text = clean_text(m['t'])
        if not raw_text:
            continue
        lvl = analyze(raw_text)
        if not keep(m, lvl):
            continue
        masked_author = mask_name(m['a'])
        text = mask_text(raw_text, m['a'], masked_author, member_names)
        text = re.sub(r'https?://\S+|www\.\S+', '', text).strip()
        lvl = analyze(text)
        sc = score(lvl, date[:4])
        rows.append({
            'author': masked_author,
            'date': date,
            'yearMonth': date[:4] + '.' + date[5:7],
            'text': text,
            'score': round(sc, 1),
            'tags': lvl['prods'][:2] + lvl['syms'][:3],
            'prods': lvl['prods'],
            'L': lvl['L'],
            '_orig': m['t'],
        })
    print(f'parsed {len(msgs)} / candidates {len(rows)}', file=sys.stderr)

    # 중복 제거: 점수 높은 순으로 유지
    rows.sort(key=lambda r: (-r['score'], r['date']))
    kept, buckets = [], collections.defaultdict(list)
    for r in rows:
        k = norm_key(r['text'])
        first = k[:60]
        if any(ex['_k60'] == first for ex in buckets[first[:12]]):
            continue
        sh = shingles(r['text'])
        dup = False
        for ex in buckets[k[:12] or 'x']:
            inter = len(sh & ex['_sh'])
            if inter and inter / max(1, min(len(sh), len(ex['_sh']))) > 0.8:
                dup = True
                break
        if dup:
            continue
        r['_k60'] = first
        r['_sh'] = sh
        buckets[k[:12] or 'x'].append(r)
        kept.append(r)
    print(f'after dedup {len(kept)}', file=sys.stderr)

    # 점수순 상위 선별 (용량 목표 1.6MB 내외)
    kept.sort(key=lambda r: (-r['score'], r['date']))
    sel = kept[:1900]
    # 제품별 최소 노출 보장 (데모 검색 품질)
    have = collections.Counter()
    for r in sel:
        for c, _ in PROD_KEYS:
            if c in r['tags']:
                have[c] += 1
    chosen = set(id(r) for r in sel)
    for c, _ in PROD_KEYS:
        if have[c] >= 12:
            continue
        need = 12 - have[c]
        for r in kept:
            if need <= 0:
                break
            if id(r) in chosen or c not in r['tags']:
                continue
            sel.append(r)
            chosen.add(id(r))
            need -= 1
    sel.sort(key=lambda r: (-r['score'], r['date']))
    out = []
    for i, r in enumerate(sel):
        out.append({
            'id': i + 1,
            'author': r['author'],
            'date': r['date'],
            'yearMonth': r['yearMonth'],
            'text': r['text'],
            'score': r['score'],
            'tags': r['tags'],
        })
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
    size = os.path.getsize(OUT)
    print(f'wrote {len(out)} reviews, {size/1024/1024:.2f} MB -> {OUT}', file=sys.stderr)
    # 통계
    pc = collections.Counter()
    for r in out:
        for t in r['tags']:
            pc[t] += 1
    print('TOP TAGS:', pc.most_common(30), file=sys.stderr)
    yc = collections.Counter(r['date'][:4] for r in out)
    print('YEARS:', sorted(yc.items()), file=sys.stderr)


if __name__ == '__main__':
    main()
