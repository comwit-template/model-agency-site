/**
 * 업종마다 달라지는 낱말. 다른 업종으로 만들 때 이 파일과 `src/lib/sample-site/content.ts` 를 바꾼다.
 * 이름, 모델, 분야처럼 관리자에서 고치는 내용은 여기에 두지 않는다.
 */
export const siteCopy = {
  label: {
    models: '모델',
    picks: '후보',
    about: '소개',
    apply: '지원',
    contact: '일반 문의',
    casting: '섭외 문의',
  },
  sheet: {
    hint: '필름 사진을 누르면 섭외 후보에 추가됩니다.',
    height: '키',
    field: '분야',
    all: '전체',
    none: '조건에 맞는 모델이 없습니다.',
  },
  form: {
    date: { label: '촬영 날짜', open: '날짜 미정' },
    fields: { label: '촬영 분야', hint: '복수 선택 가능' },
    castingNote: {
      label: '촬영 내용',
      placeholder: '촬영 콘셉트와 예상 소요 시간, 사진·영상의 사용 매체와 사용 기간을 적어 주세요.',
    },
    place: { label: '장소 (선택)', name: '장소', placeholder: '예: 성수동 스튜디오' },
    company: { label: '회사나 브랜드 (선택)', name: '회사' },
    name: { label: '이름' },
    phone: { label: '연락처', placeholder: '010-0000-0000' },
    email: { label: '이메일 (선택)', name: '이메일', placeholder: 'name@example.com' },
    birthYear: { label: '태어난 해', placeholder: '예: 2001' },
    height: { label: '키(cm)', placeholder: '예: 174' },
    link: { label: '포트폴리오 링크 (선택)', name: '링크' },
    guardianName: { label: '보호자 이름' },
    guardianPhone: { label: '보호자 연락처' },
    guardianAgreed: '보호자가 지원 내용을 확인했고 동의했습니다',
    photos: {
      label: '사진 (선택)',
      hint: '평소 입는 옷차림으로 얼굴과 전신을 찍은 사진을 최대 4장까지 첨부할 수 있습니다.',
    },
    applyNote: { label: '하고 싶은 말 (선택)', name: '하고 싶은 말' },
    contactNote: { label: '문의 내용' },
  },
  submit: { casting: '섭외 문의 보내기', apply: '지원하기', contact: '일반 문의 보내기' },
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
        ['수집 항목', '이름, 연락처, 이메일, 회사명, 문의 내용'],
        ['이용 목적', '섭외 상담과 답장'],
        ['보관 기간', '상담을 마친 뒤 1년까지'],
      ],
      apply: [
        ['수집 항목', '이름, 연락처, 이메일, 태어난 해, 키, 사진, 포트폴리오 링크, 지원 내용, 보호자 이름과 연락처(미성년자)'],
        ['이용 목적', '지원 검토와 답장'],
        ['보관 기간', '검토를 마친 뒤 6개월까지'],
      ],
      contact: [
        ['수집 항목', '이름, 연락처, 이메일, 회사명, 문의 내용'],
        ['이용 목적', '문의 상담과 답장'],
        ['보관 기간', '상담을 마친 뒤 1년까지'],
      ],
    },
    note: '동의하지 않으시면 이메일로 문의할 수 있습니다.',
  },
} as const
