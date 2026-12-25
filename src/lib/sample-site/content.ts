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
    body: '오프 듀티는 촬영이 끝난 뒤의 얼굴을 봅니다. 외투를 걸치고 종이컵을 든 채 웃는 얼굴, 계단에 앉아 조는 얼굴. 그 사람이 어떤 사람인지는 그때 더 잘 보입니다.\n\n그래서 프로필 옆에 늘 쉬는 모습을 함께 둡니다. 나이와 키를 한 가지로 정해 두지 않고, 오래 함께 일할 사람을 천천히 만납니다.',
    photo: photo('walk-wide', THREE_TWO),
    photoTall: photo('walk-tall', THREE_FOUR),
    scenes: [
      { label: '복도 의자', image: photo('bench', FOUR_FIVE) },
      { label: '돌아가는 차', image: photo('van', THREE_TWO) },
      { label: '모두 나간 뒤', image: photo('studio-empty', THREE_TWO) },
    ],
    steps: [
      { title: '동그라미', body: '마음에 드는 사람에게 동그라미를 치고 후보를 모읍니다.' },
      { title: '일정 확인', body: '날짜와 촬영 내용을 보고 모델의 일정을 확인합니다.' },
      { title: '조건 안내', body: '촬영 시간, 쓰는 곳과 기간에 맞춰 조건을 알려 드립니다.' },
      { title: '촬영', body: '담당자가 촬영 당일까지 함께 챙깁니다.' },
    ],
  },
  apply: {
    body: '경력보다 평소의 모습이 궁금합니다. 휴대폰으로 찍은 사진이면 충분해요.',
    rules: [
      '나이와 키에 정해진 기준은 없습니다.',
      '처음이어도 괜찮습니다.',
      '만나기로 하면 적어 주신 연락처로 먼저 전화드립니다.',
    ],
  },
  contact: {
    title: '무엇이든 물어보세요',
    body: '섭외는 후보를 모아 보내 주시면 더 빨리 답해 드려요.',
    photo: photo('studio-table', THREE_TWO),
    photoTall: photo('studio-table-tall', THREE_FOUR),
  },
}

type Sample = Pick<TalentView, 'id' | 'name' | 'roman' | 'height' | 'fields' | 'dayOff'> & {
  /** 상의, 하의, 어깨, 소매, 안쪽 기장, 신발, 머리, 눈 */
  sizes: [string, string, string, string, string, string, string, string]
}
const SIZES = ['상의', '하의', '어깨', '소매', '안쪽 기장', '신발', '머리', '눈'] as const
/** 견본 모델마다 필름이 여섯 칸이다. */
const FRAMES = [1, 2, 3, 4, 5, 6]
/** 처음 온 손님에게 동그라미를 쳐서 보여 줄 칸. */
const MARK = 'iseo-4'

/** 보이는 순서대로 적는다. id 는 주소가 된다: /models/iseo */
const samples: Sample[] = [
  {
    id: 'iseo',
    name: '윤이서',
    roman: 'Yoon Iseo',
    height: 176,
    fields: ['화보', '룩북', '런웨이'],
    dayOff: '커피를 들고 한강까지 걸었다가 버스를 타고 돌아옵니다.',
    sizes: ['55', '26', '40', '60', '82', '245', '검정', '짙은 갈색'],
  },
  {
    id: 'doeon',
    name: '차도언',
    roman: 'Cha Doeon',
    height: 187,
    fields: ['광고', '화보', '영상'],
    dayOff: '귤 한 봉지를 사서 만화책을 처음부터 다시 봅니다.',
    sizes: ['100', '31', '48', '65', '86', '280', '검정', '짙은 갈색'],
  },
  {
    id: 'yuju',
    name: '남유주',
    roman: 'Nam Yuju',
    height: 171,
    fields: ['광고', '뷰티', '영상'],
    dayOff: '친구 차를 얻어 타고 샌드위치가 맛있는 곳을 찾아갑니다.',
    sizes: ['66', '28', '41', '58', '78', '245', '검정', '검정'],
  },
  {
    id: 'sion',
    name: '백시언',
    roman: 'Baek Sion',
    height: 184,
    fields: ['룩북', '런웨이', '화보'],
    dayOff: '옥상에 올라가 바람이 멎을 때까지 음악을 듣습니다.',
    sizes: ['95', '29', '46', '64', '85', '275', '검정', '짙은 갈색'],
  },
  {
    id: 'haram',
    name: '오하람',
    roman: 'Oh Haram',
    height: 174,
    fields: ['뷰티', '화보', '광고'],
    dayOff: '머리를 질끈 묶고 하루 종일 그릇을 빚습니다.',
    sizes: ['55', '27', '41', '60', '81', '250', '짙은 갈색', '갈색'],
  },
  {
    id: 'jinmok',
    name: '서진목',
    roman: 'Seo Jinmok',
    height: 189,
    fields: ['광고', '영상', '룩북'],
    dayOff: '새벽 시장에 들러 생선을 사고 온 동네에 나눠 줍니다.',
    sizes: ['105', '33', '50', '67', '87', '285', '검정', '검정'],
  },
  {
    id: 'gaon',
    name: '류가온',
    roman: 'Ryu Gaon',
    height: 179,
    fields: ['런웨이', '화보', '뷰티'],
    dayOff: '아무 데나 누워서 잡니다. 스튜디오 바닥도 좋아합니다.',
    sizes: ['55', '25', '40', '62', '85', '250', '백금색', '짙은 갈색'],
  },
  {
    id: 'haesu',
    name: '임해수',
    roman: 'Lim Haesu',
    height: 168,
    fields: ['광고', '뷰티', '화보'],
    dayOff: '안경을 두 개 챙겨 도서관에 갑니다. 하나는 꼭 잃어버려서요.',
    sizes: ['66', '27', '39', '57', '77', '240', '은색', '갈색'],
  },
]

export const talents: TalentView[] = samples.map(({ sizes, ...talent }) => ({
  ...talent,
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
