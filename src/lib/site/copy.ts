/**
 * 업종마다 달라지는 낱말. 다른 업종으로 만들 때 이 파일과 `src/lib/sample-site/content.ts` 를 바꾼다.
 * 이름, 모델, 분야처럼 관리자에서 고치는 내용은 여기에 두지 않는다.
 */
export const siteCopy = {
  label: { models: '모델', picks: '후보', about: '소개', apply: '지원', contact: '문의' },
  sheet: {
    hint: '마음에 드는 칸을 누르면 동그라미가 그려지고 후보에 모여요.',
    height: '키',
    field: '분야',
    all: '전체',
    none: '맞는 사람이 없어요.',
  },
  form: {
    date: { label: '촬영 날짜', open: '아직 미정' },
    fields: { label: '분야', hint: '여러 개 고를 수 있어요.' },
    castingNote: {
      label: '촬영 내용',
      placeholder: '어떤 촬영인지, 몇 시간쯤 걸리는지, 사진을 어디에 얼마 동안 쓰는지 적어 주세요.',
    },
    place: { label: '장소 (선택)', name: '장소', placeholder: '예: 성수동 스튜디오' },
    company: { label: '회사나 브랜드 (선택)', name: '회사' },
    name: { label: '이름' },
    phone: { label: '연락처', placeholder: '010-0000-0000' },
    email: { label: '이메일 (선택)', name: '이메일', placeholder: 'name@example.com' },
    birthYear: { label: '태어난 해', placeholder: '예: 2001' },
    height: { label: '키', placeholder: '예: 174' },
    link: { label: '포트폴리오 링크 (선택)', name: '링크' },
    guardianName: { label: '보호자 이름' },
    guardianPhone: { label: '보호자 연락처' },
    guardianAgreed: '보호자가 지원 내용을 확인했고 동의했습니다',
    photos: {
      label: '사진 (선택)',
      hint: '얼굴과 전신이 보이는 사진 4장까지. 평소 입는 옷 그대로 찍어 주세요.',
    },
    applyNote: { label: '하고 싶은 말 (선택)', name: '하고 싶은 말' },
    contactNote: { label: '남길 말' },
  },
  submit: { casting: '섭외 문의 보내기', apply: '지원하기', contact: '문의 보내기' },
  /** 지원하는 사람이 가장 먼저 봐야 하는 약속. */
  promise: [
    '지원비, 교육비, 프로필 촬영비를 받지 않습니다.',
    '노출이 있는 사진을 요구하지 않습니다.',
    '미성년자는 보호자 동의를 받고, 보호자와 함께 만납니다.',
  ],
  /** 개인정보 동의 문구. 실제로 쓰기 전에 보관 기간을 맞게 고친다. */
  consent: {
    label: '개인정보 수집과 이용에 동의합니다',
    rows: {
      casting: [
        ['모으는 정보', '이름, 연락처, 이메일, 회사, 적어 주신 글'],
        ['쓰는 곳', '섭외 상담과 답장'],
        ['보관 기간', '상담을 마친 뒤 1년까지'],
      ],
      apply: [
        ['모으는 정보', '이름, 연락처, 이메일, 태어난 해, 키, 사진, 보호자 이름과 연락처(미성년자)'],
        ['쓰는 곳', '지원 검토와 답장'],
        ['보관 기간', '검토를 마친 뒤 6개월까지'],
      ],
      contact: [
        ['모으는 정보', '이름, 연락처, 이메일, 회사, 적어 주신 글'],
        ['쓰는 곳', '문의 상담과 답장'],
        ['보관 기간', '상담을 마친 뒤 1년까지'],
      ],
    },
    note: '동의하지 않으셔도 됩니다. 그때는 이메일로 연락해 주세요.',
  },
} as const
