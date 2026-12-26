import type { ImageAsset } from '@/lib/image'
import type { SiteContent, TalentView } from '@/lib/site'

/**
 * 견본 내용. 연결하기 전에는 이 파일이 곧 홈페이지이고, `pnpm seed:site` 가 이 내용을 DB로 옮긴다.
 * 회사와 모델은 모두 지어낸 예시이고 사진은 AI로 만들었다(docs/photos.md).
 */

/** `public/site/` 의 사진. 필름과 목록에 쓰는 작은 파일(`-s`)이 함께 있다. */
const photo = (name: string, [width, height]: readonly [number, number]): ImageAsset => ({
  url: `/site/${name}.webp`,
  width,
  height,
  thumb: `/site/${name}-s.webp`,
})
const FOUR_FIVE = [1122, 1402] as const
const THREE_TWO = [1536, 1024] as const
const TWO_THREE = [1024, 1536] as const
const THREE_FOUR = [1086, 1448] as const
const SIXTEEN_NINE = [1672, 941] as const

export const content: SiteContent = {
  company: {
    name: 'Off Duty',
    email: 'hello@example.com',
    phone: '010-0000-0000',
    instagram: '',
    owner: '홍길동',
    businessNumber: '000-00-00000',
    address: '서울특별시 ○○구 ○○로 00',
  },
  hero: {
    body: '카메라가 꺼진 뒤에\n더 오래 보게 되는 얼굴들.',
    photo: photo('crew-wide', SIXTEEN_NINE),
    photoTall: photo('crew-tall', THREE_FOUR),
  },
  fields: ['화보', '룩북', '광고', '런웨이', '뷰티', '영상'],
  about: {
    body: '화보와 룩북, 광고에 어울리는 모델을 한 번에 비교하고 섭외를 문의할 수 있습니다.\n\n오프 듀티는 정면 프로필과 전신 사진 옆에 촬영 사이의 표정도 담습니다. 모델별로 활동 분야와 의상·신발 사이즈를 확인할 수 있습니다.',
    photo: photo('walk-wide', THREE_TWO),
    photoTall: photo('walk-tall', THREE_FOUR),
    scenes: [
      { label: '복도 의자', image: photo('bench', FOUR_FIVE) },
      { label: '돌아가는 차', image: photo('van', THREE_TWO) },
      { label: '모두 나간 뒤', image: photo('studio-empty', THREE_TWO) },
    ],
    steps: [
      { title: '섭외 문의', body: '후보를 고르고 촬영 날짜와 내용을 알려 주세요. 날짜는 미정으로 둘 수 있습니다.' },
      { title: '일정 확인', body: '담당자가 후보별로 촬영 가능 일정을 확인합니다.' },
      { title: '조건 안내', body: '촬영 시간과 사진·영상의 사용 매체, 사용 기간에 따라 섭외 조건을 안내합니다.' },
      { title: '촬영', body: '담당자가 촬영 당일까지 일정을 함께 조율합니다.' },
    ],
  },
  apply: {
    body: '모델 경력이 없어도 지원할 수 있습니다. 사진은 휴대폰으로 찍은 일상 사진도 좋습니다.',
    rules: [
      '나이와 키에 정해진 기준은 없습니다.',
      '미팅을 제안할 때는 지원서에 적으신 번호로 먼저 전화드립니다.',
    ],
  },
  contact: {
    title: '일반 문의',
    body: '섭외 문의에서는 여러 모델의 촬영 가능 일정을 한 번에 물어볼 수 있습니다.',
    photo: photo('studio-table', THREE_TWO),
    photoTall: photo('studio-table-tall', THREE_FOUR),
  },
}

type Sample = Pick<TalentView, 'id' | 'name' | 'roman' | 'height' | 'fields'> & {
  /** 상의, 하의, 어깨, 소매, 안쪽 기장, 신발, 머리, 눈 */
  sizes: [string, string, string, string, string, string, string, string]
}
const SIZES = ['상의', '하의', '어깨', '소매', '안쪽 기장', '신발', '머리', '눈'] as const
/** 견본 모델마다 필름이 여섯 칸이다. */
const FRAMES = [1, 2, 3, 4, 5, 6]
/** 첫 화면에 우선 노출할 칸. */
const MARK = 'iseo-4'

/** 보이는 순서대로 적는다. id 는 주소가 된다: /models/iseo */
const samples: Sample[] = [
  {
    id: 'iseo',
    name: '윤이서',
    roman: 'Yoon Iseo',
    height: 176,
    fields: ['화보', '룩북', '런웨이'],
    sizes: ['55', '26', '40', '60', '82', '245', '검정', '짙은 갈색'],
  },
  {
    id: 'doeon',
    name: '차도언',
    roman: 'Cha Doeon',
    height: 187,
    fields: ['광고', '화보', '영상'],
    sizes: ['100', '31', '48', '65', '86', '280', '검정', '짙은 갈색'],
  },
  {
    id: 'yuju',
    name: '남유주',
    roman: 'Nam Yuju',
    height: 171,
    fields: ['광고', '뷰티', '영상'],
    sizes: ['66', '28', '41', '58', '78', '245', '검정', '검정'],
  },
  {
    id: 'sion',
    name: '백시언',
    roman: 'Baek Sion',
    height: 184,
    fields: ['룩북', '런웨이', '화보'],
    sizes: ['95', '29', '46', '64', '85', '275', '검정', '짙은 갈색'],
  },
  {
    id: 'haram',
    name: '오하람',
    roman: 'Oh Haram',
    height: 174,
    fields: ['뷰티', '화보', '광고'],
    sizes: ['55', '27', '41', '60', '81', '250', '짙은 갈색', '갈색'],
  },
  {
    id: 'jinmok',
    name: '서진목',
    roman: 'Seo Jinmok',
    height: 189,
    fields: ['광고', '영상', '룩북'],
    sizes: ['105', '33', '50', '67', '87', '285', '검정', '검정'],
  },
  {
    id: 'gaon',
    name: '류가온',
    roman: 'Ryu Gaon',
    height: 179,
    fields: ['런웨이', '화보', '뷰티'],
    sizes: ['55', '25', '40', '62', '85', '250', '백금색', '짙은 갈색'],
  },
  {
    id: 'haesu',
    name: '임해수',
    roman: 'Lim Haesu',
    height: 168,
    fields: ['광고', '뷰티', '화보'],
    sizes: ['66', '27', '39', '57', '77', '240', '은색', '갈색'],
  },
]

export const talents: TalentView[] = samples.map(({ sizes, ...talent }) => ({
  ...talent,
  dayOff: '',
  sizes: SIZES.map((label, index) => ({ label, value: sizes[index] })),
  portrait: photo(`${talent.id}-portrait`, FOUR_FIVE),
  full: photo(`${talent.id}-full`, TWO_THREE),
  frames: FRAMES.map((number) => ({
    image: photo(`${talent.id}-${number}`, THREE_TWO),
    home: true,
    mark: `${talent.id}-${number}` === MARK,
  })),
  published: true,
}))
