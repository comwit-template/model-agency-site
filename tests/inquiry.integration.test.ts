import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import type { ApplyInput, CastingInput, ContactInput, InquiryInput } from '@/lib/site'
import type { Database } from '@/server/db'
import { openLocalDb } from './local-db'

const context = vi.hoisted(() => ({ db: null as Database | null, admin: false }))
vi.mock('@/server/db', () => ({ getDb: async () => context.db! }))
vi.mock('@/server/auth/admin', () => ({
  requireAdmin: async () => {
    if (!context.admin) throw new Error('관리자 로그인이 필요합니다.')
  },
}))
const storage = vi.hoisted(() => ({
  createPresignedUploadUrl: vi.fn(),
  deleteObject: vi.fn(),
  publicObjectUrl: (key: string) => `https://assets.invalid/${key}`,
}))
vi.mock('@/server/storage', () => storage)

import { inquiryRepository, siteRepository, talentRepository } from '@/server/repository'
import { inquiry } from '@/services/app/api/inquiry'
import { inquiry as adminInquiry } from '@/services/admin/api/inquiry'
import { media } from '@/services/admin/api/media'
import { site as adminSite } from '@/services/admin/api/site'
import { talent as adminTalent } from '@/services/admin/api/talent'
import { kstToday } from '@/lib/kst'
import { sampleData } from '@/lib/sample-site'

const { content, talents } = sampleData
const sender = {
  name: '홍길동',
  phone: '010-0000-0000',
  email: 'hello@example.com',
  agreed: true,
} as const
const [first, second] = talents
const casting: CastingInput = {
  kind: 'casting',
  talents: [second.id, first.id],
  date: 'open',
  fields: content.fields.slice(0, 2),
  place: '성수동',
  company: '',
  note: '겨울 외투 화보',
  ...sender,
}
const apply: ApplyInput = {
  kind: 'apply',
  birthYear: 2000,
  height: 174,
  link: '',
  guardian: null,
  note: '',
  ...sender,
}
const contact: ContactInput = { kind: 'contact', company: '', note: '안녕하세요', ...sender }
const page = { page: 1, limit: 20 }
const every = { status: null, kind: null }

let close: () => void
beforeEach(async () => {
  const local = await openLocalDb()
  context.db = local.db
  context.admin = true
  close = local.close
  await siteRepository.save(content)
  for (const [index, { id, ...talent }] of talents.entries())
    await talentRepository.create(talent, id, index)
  storage.deleteObject.mockResolvedValue(undefined)
  storage.createPresignedUploadUrl.mockImplementation(
    async (name: string, _type: string, path: string) => ({
      key: `${path}/${crypto.randomUUID()}.${name.split('.')[1]}`,
      url: 'https://upload.invalid',
      method: 'PUT',
      headers: {},
      publicUrl: null,
    }),
  )
})
afterEach(() => close())

it('후보와 촬영 내용이 관리자에 들어오고, 모델을 고쳐도 그때의 이름이 남는다', async () => {
  const { id } = await inquiry.create(casting, [])
  const { id: _id, ...rest } = first
  await talentRepository.update(first.id, { ...rest, name: '바뀐 이름' })
  const { items, counts } = await adminInquiry.findAll(every, page)
  expect(counts).toEqual({ new: 1, talking: 0, done: 0 })
  expect(items[0]).toMatchObject({
    id,
    kind: 'casting',
    phone: '010-0000-0000',
    note: '겨울 외투 화보',
    details: {
      date: 'open',
      fields: casting.fields,
      place: '성수동',
      // 고른 순서와 상관없이 관리자가 정한 순서로 남는다.
      talents: [first, second].map(({ id, name, height }) => ({ id, name, height })),
    },
  })
})

it('숨긴 모델, 없어진 분야, 지난 날짜로는 섭외를 받지 않는다', async () => {
  const { id: _id, ...rest } = first
  await talentRepository.update(first.id, { ...rest, published: false })
  await expect(inquiry.create(casting, [])).rejects.toThrow('후보를 다시')
  const alone = { ...casting, talents: [second.id] }
  await expect(inquiry.create({ ...alone, fields: ['없는 분야'] }, [])).rejects.toThrow('촬영 분야가 변경')
  await expect(inquiry.create({ ...alone, date: '2020-01-01' }, [])).rejects.toThrow('지난 날짜')
  await inquiry.create({ ...alone, date: kstToday() }, [])
  expect((await adminInquiry.findAll(every, page)).total).toBe(1)
})

it('지원이 사진과 함께 들어오고, 상태를 바꾸고, 지우면 사진까지 사라진다', async () => {
  const { id, tickets } = await inquiry.create(apply, ['image/webp', 'image/jpeg'])
  expect(tickets).toHaveLength(2)
  await inquiry.attachPhotos(id, [{ key: tickets[0].key, width: 800, height: 600 }])
  const [item] = (await adminInquiry.findAll({ status: null, kind: 'apply' }, page)).items
  expect(item).toMatchObject({
    details: { birthYear: 2000, height: 174, guardian: null },
    photos: [{ url: `https://assets.invalid/${tickets[0].key}`, width: 800, height: 600 }],
  })

  await adminInquiry.setStatus(id, 'talking')
  expect((await adminInquiry.findAll({ status: 'new', kind: null }, page)).total).toBe(0)
  expect((await adminInquiry.findAll({ status: 'talking', kind: 'apply' }, page)).total).toBe(1)
  expect((await adminInquiry.findAll({ status: null, kind: 'casting' }, page)).counts.talking).toBe(0)

  await adminInquiry.remove(id)
  expect(storage.deleteObject).toHaveBeenCalledWith(tickets[0].key)
  expect(await inquiryRepository.findById(id)).toBeNull()
})

it('미성년자는 보호자 동의가 있어야 지원할 수 있다', async () => {
  const year = new Date().getFullYear()
  const minor = { ...apply, birthYear: year - 17 }
  const guardian = { name: '홍판서', phone: '010-0000-0002', agreed: true } as const
  await expect(inquiry.create(minor, [])).rejects.toThrow('다시 확인')
  await expect(
    inquiry.create({ ...minor, guardian: { ...guardian, agreed: false } } as unknown as InquiryInput, []),
  ).rejects.toThrow('다시 확인')
  await expect(inquiry.create({ ...minor, birthYear: year - 14, guardian }, [])).rejects.toThrow(
    '다시 확인',
  )
  await inquiry.create({ ...minor, guardian }, [])
  const [item] = (await adminInquiry.findAll(every, page)).items
  expect(item.details.guardian).toEqual({ name: '홍판서', phone: '010-0000-0002' })
})

it('저장소가 멈춰도 지원은 남고, 다른 문의에는 사진 주소를 주지 않는다', async () => {
  expect((await inquiry.create(contact, ['image/webp'])).tickets).toEqual([])
  vi.spyOn(console, 'error').mockImplementation(() => {})
  storage.createPresignedUploadUrl.mockRejectedValue(new Error('down'))
  const { id, tickets } = await inquiry.create(apply, ['image/webp'])
  expect(tickets).toEqual([])
  expect(await inquiryRepository.findById(id)).not.toBeNull()
})

it('동의가 없거나 빈칸이 있으면 받지 않는다', async () => {
  for (const wrong of [
    { ...casting, agreed: false },
    { ...casting, phone: '123' },
    { ...casting, talents: [] },
    { ...casting, fields: [] },
    { ...casting, date: '' },
    { ...casting, note: '' },
    { ...casting, place: '가'.repeat(41) },
    { ...apply, height: 20 },
    { ...apply, name: '' },
    { ...contact, email: 'hello' },
    { ...contact, note: '가'.repeat(1001) },
    { ...contact, kind: 'other' },
  ])
    await expect(inquiry.create(wrong as InquiryInput, [])).rejects.toThrow('다시 확인')
  await expect(inquiry.create(apply, Array(5).fill('image/webp'))).rejects.toThrow('다시 확인')
  expect((await adminInquiry.findAll(every, page)).total).toBe(0)
})

it('한 번호로 이어서 보내는 장난 문의를 막는다', async () => {
  for (let i = 0; i < 5; i++) await inquiry.create(contact, [])
  await expect(inquiry.create(contact, [])).rejects.toThrow('이메일로')
  await inquiry.create({ ...contact, phone: '010-0000-0001' }, [])
})

it('남의 지원에 사진을 붙이거나 두 번 붙일 수 없다', async () => {
  const mine = await inquiry.create(apply, ['image/webp'])
  const other = await inquiry.create(apply, ['image/webp'])
  const photo = (key: string) => [{ key, width: 10, height: 10 }]
  await expect(inquiry.attachPhotos(mine.id, photo(other.tickets[0].key))).rejects.toThrow()
  await expect(inquiry.attachPhotos(mine.id, photo('site/logo.webp'))).rejects.toThrow()
  await inquiry.attachPhotos(mine.id, photo(mine.tickets[0].key))
  await expect(inquiry.attachPhotos(mine.id, photo(mine.tickets[0].key))).rejects.toThrow()
})

it('로그인하지 않으면 관리자 API가 모두 막힌다', async () => {
  const { id } = await inquiry.create(contact, [])
  context.admin = false
  const { id: talentId, ...input } = first
  for (const call of [
    () => adminInquiry.findAll(every, page),
    () => adminInquiry.setStatus(id, 'done'),
    () => adminInquiry.remove(id),
    () => adminTalent.findAll(page),
    () => adminTalent.find(talentId),
    () => adminTalent.save(null, input),
    () => adminTalent.move(talentId, 'up'),
    () => adminTalent.remove(talentId),
    () => adminSite.find(),
    () => adminSite.save(content),
    () => media.prepare('image/webp'),
  ])
    await expect(call()).rejects.toThrow('관리자 로그인')
  expect((await inquiryRepository.findById(id))!.status).toBe('new')
})
