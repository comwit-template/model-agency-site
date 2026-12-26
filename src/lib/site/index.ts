import { z } from 'zod'

export { siteCopy } from './copy'

/** 고객 화면, 관리자, 견본, DB가 함께 쓰는 내용의 모양과 입력 한도. */

const line = (max: number) =>
  z
    .string()
    .trim()
    .min(1, '비어 있는 칸이 있어요.')
    .max(max, `${max}자까지 입력할 수 있습니다.`)
const optional = (max: number) => z.string().trim().max(max, `${max}자까지 입력할 수 있습니다.`)
const link = z.string().max(500).regex(/^(https:\/\/|\/[^/])/, '사진 주소가 올바르지 않아요.')

export const photoSchema = z.object({
  url: link,
  width: z.number().int().positive().max(10000),
  height: z.number().int().positive().max(10000),
  thumb: link.optional(),
})
const height = z
  .number('키를 적어 주세요.')
  .int('키는 정수로 적어 주세요.')
  .min(100, '키를 확인해 주세요.')
  .max(230, '키를 확인해 주세요.')
const unique = (list: string[]) => new Set(list).size === list.length

export const siteContentSchema = z.object({
  company: z.object({
    name: line(20),
    email: z.email('이메일 주소를 확인해 주세요.').max(100),
    /** 비우면 화면에 나오지 않는다. */
    phone: z.string().max(20).regex(/^[0-9-]*$/, '전화번호는 숫자와 -만 쓸 수 있어요.'),
    /** 아이디만 적는다. 주소는 화면이 만든다. */
    instagram: z
      .string()
      .trim()
      .transform((value) => value.replace(/^@/, ''))
      .pipe(z.string().regex(/^[A-Za-z0-9._]{0,30}$/, '인스타그램은 아이디만 적어 주세요.')),
    owner: line(20),
    businessNumber: line(20),
    address: line(100),
  }),
  hero: z.object({
    /** 필름 아래에 크게 쓰는 문장. 줄을 바꾸면 화면에서도 바뀐다. */
    body: line(80),
    photo: photoSchema,
    /** 휴대폰에서 대신 쓰는 세로 사진. 없으면 위의 사진을 그대로 쓴다. */
    photoTall: photoSchema.nullable(),
  }),
  /** 화보, 광고 같은 분야. 모델을 추리는 단추와 섭외 문의에서 고르는 답으로 함께 쓴다. */
  fields: z
    .array(line(12))
    .min(1, '분야를 하나 이상 적어 주세요.')
    .max(10, '분야는 10개까지 넣을 수 있어요.')
    .refine(unique, '같은 분야가 두 번 있어요.'),
  about: z.object({
    /** 빈 줄로 문단을 나눈다. */
    body: line(800),
    photo: photoSchema,
    photoTall: photoSchema.nullable(),
    /** 소개에 이어지는 현장 사진. */
    scenes: z.array(z.object({ label: line(30), image: photoSchema })).max(8),
    /** 섭외가 진행되는 순서. */
    steps: z.array(z.object({ title: line(16), body: line(120) })).max(6),
  }),
  apply: z.object({
    body: line(200),
    /** 지원 받는 기준. 한 줄에 하나씩. */
    rules: z.array(line(80)).min(1, '지원 받는 기준을 한 줄은 적어 주세요.').max(10),
  }),
  contact: z.object({
    title: line(40),
    body: line(120),
    photo: photoSchema,
    photoTall: photoSchema.nullable(),
  }),
})
export type SiteContent = z.infer<typeof siteContentSchema>

export const talentId = z.string().regex(/^[a-z0-9-]{1,40}$/)
/** 모델 한 명. 몸무게는 받지 않는다. */
export const talentSchema = z.object({
  name: line(12),
  /** 화면에 크게 쓰는 로마자 이름. */
  roman: line(24),
  height,
  fields: z.array(line(12)).min(1, '분야를 하나 이상 골라 주세요.').max(10),
  /** 옷과 신발을 준비할 때 보는 치수. */
  sizes: z.array(z.object({ label: line(10), value: line(16) })).max(12),
  /** 쉬는 날 이야기 한 줄. 비우면 나오지 않는다. */
  dayOff: optional(80),
  /** 4:5 */
  portrait: photoSchema,
  /** 2:3. 없으면 자리를 만들지 않는다. */
  full: photoSchema.nullable(),
  /** 3:2 필름 칸. */
  frames: z
    .array(
      z.object({
        image: photoSchema,
        /** 첫 화면의 필름에 넣을 칸. */
        home: z.boolean(),
        /** 첫 화면에 우선 노출할 칸. 여러 칸이면 맨 앞 하나만 쓴다. */
        mark: z.boolean(),
      }),
    )
    .max(36),
  published: z.boolean(),
})
export type TalentInput = z.infer<typeof talentSchema>
export type TalentView = TalentInput & { id: string }

/** 홈, 목록, 상세가 같은 목록을 쓴다. 키와 분야는 화면에서 추리므로 한 번에 가져온다. */
export const TALENTS_PER_PAGE = 200
export const firstTalents = { page: 1, limit: TALENTS_PER_PAGE }
/** 첫 화면 필름의 줄 수와 칸 수. */
export const FILM_ROWS = 5
export const HOME_FRAMES = 60
/** 한 번에 문의할 수 있는 후보 수. */
export const PICK_LIMIT = 20

export const PHOTO_LIMIT = 4
export const uploadType = z.enum(['image/webp', 'image/jpeg'])
export type UploadType = z.infer<typeof uploadType>

/** 숫자만 남기고 전화번호 모양으로 만든다. */
export function formatPhone(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  const head = digits.startsWith('02') ? 2 : 3
  if (digits.length <= head) return digits
  const middle = digits.length - head > 7 ? 4 : 3
  return [digits.slice(0, head), digits.slice(head, head + middle), digits.slice(head + middle)]
    .filter(Boolean)
    .join('-')
}

const phone = z
  .string()
  .transform(formatPhone)
  .pipe(z.string().regex(/^0\d{1,2}-\d{3,4}-\d{4}$/, '연락받을 번호를 확인해 주세요.'))
const sender = {
  name: z.string().trim().min(1, '이름을 적어 주세요.').max(20, '20자까지 입력할 수 있습니다.'),
  phone,
  email: z.union([z.literal(''), z.email('이메일 주소를 확인해 주세요.').max(100)]),
  agreed: z.literal(true, '동의가 필요합니다.'),
}

/** 태어난 해로 세는 나이. 생일을 받지 않으므로 해가 바뀔 때 한 살씩 센다. */
export const yearsOld = (birthYear: number, now = new Date()) => now.getFullYear() - birthYear
/** 열아홉 살이 되는 해까지는 보호자 동의를 받는다. */
export const needsGuardian = (birthYear: number, now?: Date) => yearsOld(birthYear, now) < 20
const YOUNGEST = 15

/** 후보 목록에서 보내는 섭외 문의. */
export const castingSchema = z.object({
  kind: z.literal('casting'),
  talents: z.array(talentId).min(1, '섭외 후보를 선택해 주세요.').max(PICK_LIMIT),
  /** 정하지 않았으면 open. */
  date: z
    .string()
    .refine(
      (value) => value === 'open' || z.iso.date().safeParse(value).success,
      '날짜를 고르거나 미정을 눌러 주세요.',
    ),
  fields: z.array(z.string().trim().min(1).max(12)).min(1, '분야를 골라 주세요.').max(10),
  place: optional(40),
  company: optional(40),
  note: z.string().trim().min(1, '어떤 촬영인지 적어 주세요.').max(1000, '1000자까지 입력할 수 있습니다.'),
  ...sender,
})
/** 모델 지원. */
export const applySchema = z
  .object({
    kind: z.literal('apply'),
    birthYear: z
      .number('태어난 해를 적어 주세요.')
      .int()
      .min(1920, '태어난 해를 확인해 주세요.')
      .refine((year) => yearsOld(year) >= YOUNGEST, `${YOUNGEST}살이 되는 해부터 지원할 수 있어요.`),
    height,
    link: optional(200),
    /** 미성년자만. */
    guardian: z
      .object({
        name: z.string().trim().min(1, '보호자 이름을 적어 주세요.').max(20, '20자까지 입력할 수 있습니다.'),
        phone,
        agreed: z.literal(true, '보호자 동의가 필요합니다.'),
      })
      .nullable(),
    note: optional(1000),
    ...sender,
  })
  .refine(({ birthYear, guardian }) => !needsGuardian(birthYear) || guardian !== null, {
    path: ['guardian', 'name'],
    message: '보호자 이름을 적어 주세요.',
  })
/** 그 밖의 문의. */
export const contactSchema = z.object({
  kind: z.literal('contact'),
  company: optional(40),
  note: z.string().trim().min(1, '문의 내용을 적어 주세요.').max(1000, '1000자까지 입력할 수 있습니다.'),
  ...sender,
})
export const inquirySchema = z.discriminatedUnion('kind', [castingSchema, applySchema, contactSchema])
export type CastingInput = z.infer<typeof castingSchema>
export type ApplyInput = z.infer<typeof applySchema>
export type ContactInput = z.infer<typeof contactSchema>
export type InquiryInput = z.infer<typeof inquirySchema>

export const inquiryKinds = { casting: '섭외', apply: '지원', contact: '문의' } as const
export type InquiryKind = keyof typeof inquiryKinds
/** 종류마다 다른 답. 받은 것만 있다. */
export type InquiryDetails = {
  company?: string
  /** 문의할 때의 이름. 나중에 모델을 고치거나 지워도 남는다. */
  talents?: { id: string; name: string; height: number }[]
  date?: string
  fields?: string[]
  place?: string
  birthYear?: number
  height?: number
  link?: string
  guardian?: { name: string; phone: string } | null
}
export const inquiryStatuses = { new: '새 문의', talking: '상담 중', done: '완료' } as const
export type InquiryStatus = keyof typeof inquiryStatuses

/** 2027-01-14 → 2027. 1. 14. (목) */
export function dateLabel(value: string) {
  if (value === 'open') return '미정'
  const [year, month, day] = value.split('-').map(Number)
  const week = '일월화수목금토'[new Date(Date.UTC(year, month - 1, day)).getUTCDay()]
  return `${year}. ${month}. ${day}. (${week})`
}
