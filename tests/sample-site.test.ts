import { readFileSync } from 'node:fs'
import sharp from 'sharp'
import { expect, it } from 'vitest'
import { sampleData } from '@/lib/sample-site'
import {
  applySchema,
  contactSchema,
  dateLabel,
  FILM_ROWS,
  formatPhone,
  HOME_FRAMES,
  needsGuardian,
  siteContentSchema,
  talentId,
  talentSchema,
  type TalentView,
} from '@/lib/site'
import { contactSheet, fits } from '@/lib/site/sheet'
import { SETUP_PROMPT } from '@/lib/setup-prompt'

const { content, talents } = sampleData
const { hero, about, contact } = content

it('견본은 관리자 입력 한도를 지키고, 사진 파일의 비율이 적어 둔 크기와 같다', async () => {
  expect(siteContentSchema.parse(content)).toEqual(content)
  const images = [
    hero.photo,
    hero.photoTall,
    about.photo,
    about.photoTall,
    ...about.scenes.map(({ image }) => image),
    contact.photo,
    contact.photoTall,
  ]
  for (const { id, ...talent } of talents) {
    expect(talentId.safeParse(id).success, id).toBe(true)
    expect(talentSchema.parse(talent)).toEqual(talent)
    images.push(talent.portrait, talent.full, ...talent.frames.map(({ image }) => image))
  }
  for (const image of images) {
    if (!image) continue
    const { width, height } = await sharp(`public${image.url}`).metadata()
    expect({ width, height }, image.url).toEqual({ width: image.width, height: image.height })
    const small = await sharp(`public${image.thumb}`).metadata()
    expect(small.width! / small.height!, image.thumb).toBeCloseTo(width! / height!, 2)
  }
  expect(new Set(talents.map(({ id }) => id)).size).toBe(talents.length)
})

it('자리마다 사진 비율이 맞고, 가로로 넓은 사진에는 휴대폰용 세로 사진이 있다', () => {
  for (const { id, portrait, full, frames } of talents) {
    expect(portrait.width / portrait.height, id).toBeCloseTo(4 / 5, 1)
    if (full) expect(full.width / full.height, id).toBeCloseTo(2 / 3, 1)
    for (const { image } of frames) expect(image.width / image.height, id).toBeCloseTo(3 / 2, 1)
  }
  for (const phone of [
    hero.photoTall ?? hero.photo,
    about.photoTall ?? about.photo,
    contact.photoTall ?? contact.photo,
  ])
    expect(phone.height).toBeGreaterThan(phone.width)
})

it('첫 화면의 필름은 다섯 줄로 고르게 나뉘고 우선 노출할 칸은 하나다', () => {
  const set = (change: Partial<TalentView['frames'][number]>, list = talents) =>
    list.map((talent) => ({
      ...talent,
      frames: talent.frames.map((frame) => ({ ...frame, ...change })),
    }))
  const all = set({ home: true, mark: true })
  const count = Math.min(HOME_FRAMES, all.flatMap(({ frames }) => frames).length)
  const sheet = contactSheet(all)
  expect(sheet).toHaveLength(count)
  expect(sheet.filter(({ marked }) => marked)).toHaveLength(Math.min(1, count))
  expect(new Set(sheet.map(({ talent, number }) => `${talent.id}-${number}`)).size).toBe(count)
  // 격자가 세로로 먼저 채우므로 칸의 순서가 곧 줄과 칸의 자리다.
  sheet.forEach(({ row, column }, index) => expect(column * FILM_ROWS + row).toBe(index))
  expect(contactSheet(set({ home: false }))).toEqual([])
  expect(contactSheet([])).toEqual([])
})

it('키와 분야로 사람을 추린다', () => {
  const [talent] = talents
  const height = Math.floor(talent.height / 10) * 10
  expect(fits(talent, { height: null, field: null })).toBe(true)
  expect(fits(talent, { height, field: talent.fields[0] })).toBe(true)
  expect(fits(talent, { height: height + 10, field: null })).toBe(false)
  expect(fits(talent, { height, field: '없는 분야' })).toBe(false)
  // 견본 모델의 분야는 모두 고를 수 있는 분야다.
  for (const { fields } of talents)
    for (const field of fields) expect(content.fields).toContain(field)
})

it('견본 연락처는 자리표시다', () => {
  // 실제 이름으로 바꾸면 이 검사는 지나간다.
  if (content.company.name !== 'Off Duty') return
  expect(content.company.phone).toBe('010-0000-0000')
  expect(content.company.businessNumber).toBe('000-00-00000')
  expect(content.company.email).toMatch(/@example\.com$/)
})

it('인스타그램은 @를 붙여 적어도 아이디만 남긴다', () => {
  const save = (instagram: string) =>
    siteContentSchema.safeParse({ ...content, company: { ...content.company, instagram } })
  expect(save('@off.duty').data?.company.instagram).toBe('off.duty')
  expect(save('').success).toBe(true)
  expect(save('https://instagram.com/off').success).toBe(false)
})

it('분야와 지원 기준이 비거나 겹치면 저장하지 않는다', () => {
  const save = (change: object) => siteContentSchema.safeParse({ ...content, ...change }).success
  expect(save({})).toBe(true)
  expect(save({ fields: [] })).toBe(false)
  expect(save({ fields: ['화보', '화보'] })).toBe(false)
  expect(save({ apply: { ...content.apply, rules: [] } })).toBe(false)
})

it('세팅 프롬프트가 어디서나 줄까지 같고, 빈칸이 5~8줄이다', () => {
  expect(SETUP_PROMPT.length).toBeLessThanOrEqual(1000)
  const blanks = SETUP_PROMPT.split('\n').filter((line) => line.endsWith(':'))
  expect(blanks.length).toBeGreaterThanOrEqual(5)
  expect(blanks.length).toBeLessThanOrEqual(8)
  expect(readFileSync('README.md', 'utf8')).toContain(SETUP_PROMPT)
  const quoted = readFileSync('AGENTS.md', 'utf8').replaceAll(/^ *> ?/gm, '')
  expect(quoted).toContain(SETUP_PROMPT)
})

it('열아홉 살이 되는 해까지 보호자 동의를 묻는다', () => {
  const now = new Date('2027-06-01T00:00:00Z')
  expect(needsGuardian(2008, now)).toBe(true)
  expect(needsGuardian(2007, now)).toBe(false)
  const minor = applySchema.safeParse({
    kind: 'apply',
    birthYear: new Date().getFullYear() - 17,
    height: 170,
    link: '',
    guardian: null,
    note: '',
    name: '홍길동',
    phone: '01000000000',
    email: '',
    agreed: true,
  })
  expect(minor.error?.issues[0].path).toEqual(['guardian', 'name'])
})

it('전화번호와 날짜를 읽기 좋은 모양으로 바꾼다', () => {
  expect(formatPhone('01012345678')).toBe('010-1234-5678')
  expect(formatPhone('0212345678')).toBe('02-1234-5678')
  expect(formatPhone('021234567')).toBe('02-123-4567')
  expect(formatPhone('0101')).toBe('010-1')
  const parsed = contactSchema.safeParse({
    kind: 'contact',
    company: '',
    note: '안녕하세요',
    name: '홍길동',
    phone: '01000000000',
    email: '',
    agreed: true,
  })
  expect(parsed.data?.phone).toBe('010-0000-0000')
  expect(dateLabel('2027-01-14')).toBe('2027. 1. 14. (목)')
  expect(dateLabel('open')).toBe('미정')
})
