import { existsSync } from 'node:fs'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import type { ImageAsset } from '@/lib/image'
import { sampleData, sampleSiteApi, sampleTalent } from '@/lib/sample-site'
import type { Database } from '@/server/db'
import { openLocalDb } from './local-db'

const context = vi.hoisted(() => ({ db: null as Database | null }))
vi.mock('@/server/db', () => ({ getDb: async () => context.db! }))

import { samplePhotos, seedSite } from '../scripts/seed/site'
import { siteRepository, talentRepository } from '@/server/repository'
import { site } from '@/services/app/api/site'
import { talent } from '@/services/app/api/talent'

let close: () => void
beforeEach(async () => {
  const local = await openLocalDb()
  context.db = local.db
  close = local.close
})
afterEach(() => close())

const { content, talents } = sampleData
const { hero, about, contact } = content
/** 견본에 적힌 크기. 주소로 찾는다. */
const sizes = new Map(
  [
    hero.photo,
    hero.photoTall,
    about.photo,
    about.photoTall,
    ...about.scenes.map(({ image }) => image),
    contact.photo,
    contact.photoTall,
    ...talents.flatMap(({ portrait, full, frames }) => [
      portrait,
      full,
      ...frames.map(({ image }) => image),
    ]),
  ].flatMap((image) => (image ? [[image.url, image] as const] : [])),
)

/** 저장소에 올린 상태. 주소만 바뀌고 파일 이름은 그대로다. */
const photos = (): Record<string, ImageAsset> =>
  Object.fromEntries(
    Object.entries(samplePhotos()).map(([url, file]) => {
      expect(existsSync(file), file).toBe(true)
      const { width, height } = sizes.get(url)!
      const stored = `https://assets.invalid${url}`
      return [url, { url: stored, thumb: stored.replace('.webp', '-s.webp'), width, height }]
    }),
  )
const local = <T>(value: T): T =>
  JSON.parse(JSON.stringify(value).replaceAll('https://assets.invalid', ''))
const start = { page: 1, limit: 3 }
const all = { page: 1, limit: 200 }

it('옮긴 뒤에도 고객 화면이 견본과 같다', async () => {
  expect(await seedSite(photos())).toEqual({ added: talents.length, siteKept: false })
  expect(local(await site.find())).toEqual(await sampleSiteApi.find())
  // 순서, 쪽 나누기, 상세 주소까지 같아야 한다.
  expect(local(await talent.findAll(start))).toEqual(await sampleTalent.findAll(start))
  expect(local(await talent.findAll(all))).toEqual(await sampleTalent.findAll(all))
  for (const { id } of talents)
    expect(local(await talent.find(id))).toEqual(await sampleTalent.find(id))
})

it('다시 실행해도 주인이 고치고 지운 것을 그대로 둔다', async () => {
  await seedSite(photos())
  const content = (await siteRepository.find())!
  await siteRepository.save({ ...content, company: { ...content.company, name: '우리 에이전시' } })
  const [{ id }, { id: gone }] = talents
  const { id: _id, ...first } = (await talent.find(id))!
  await talentRepository.update(id, { ...first, name: '고친 이름' })
  await talentRepository.remove(gone)
  await talentRepository.move(id, 'down')

  expect(await seedSite(photos())).toEqual({ added: 0, siteKept: true })
  expect((await site.find())!.company.name).toBe('우리 에이전시')
  expect((await talent.find(id))!.name).toBe('고친 이름')
  expect(await talent.find(gone)).toBeNull()
  expect((await talent.findAll(all)).items[1].id).toBe(id)
})

it('중간에 멈춰도 다시 실행하면 빠진 것만 채운다', async () => {
  const create = talentRepository.create
  let calls = 0
  const spy = vi.spyOn(talentRepository, 'create').mockImplementation((...args) => {
    calls += 1
    return calls > 2 ? Promise.reject(new Error('offline')) : create(...args)
  })
  await expect(seedSite(photos())).rejects.toThrow('offline')
  spy.mockRestore()
  expect(await seedSite(photos())).toEqual({
    added: talents.length - 2,
    siteKept: false,
  })
  expect(local(await talent.findAll(all))).toEqual(await sampleTalent.findAll(all))
})

it('숨긴 모델은 고객 화면에 나오지 않는다', async () => {
  await seedSite(photos())
  const { id, ...first } = (await talent.find(talents[0].id))!
  await talentRepository.update(id, { ...first, published: false })
  expect(await talent.find(id)).toBeNull()
  expect((await talent.findAll(all)).items.map((item) => item.id)).not.toContain(id)
  expect((await talentRepository.findAll({ publishedOnly: false }, all)).total).toBe(
    talents.length,
  )
})

it('새 모델은 맨 앞에 서고, 관리자가 앞뒤로 옮긴다', async () => {
  await seedSite(photos())
  const { id: _id, ...input } = (await talent.find(talents[0].id))!
  const added = await talentRepository.create(input)
  const order = async () => (await talent.findAll(all)).items.map((item) => item.id)
  const rest = talents.map((item) => item.id)
  expect(await order()).toEqual([added, ...rest])
  await talentRepository.move(added, 'up')
  expect(await order()).toEqual([added, ...rest])
  await talentRepository.move(added, 'down')
  expect(await order()).toEqual([rest[0], added, ...rest.slice(1)])
  await talentRepository.move(added, 'up')
  expect(await order()).toEqual([added, ...rest])
})
