import 'server-only'
import { and, asc, count, desc, eq, gt, inArray, isNull, lt, min, or } from 'drizzle-orm'
import type { TalentInput } from '@/lib/site'
import { getDb } from '@/server/db'
import { talents } from '@/server/db/schema'
import { uuid } from './id'
import { toPage, type Pageable, type PageRequest } from './types'

export type Talent = typeof talents.$inferSelect

/** 관리자가 정한 순서. 고객 화면은 공개한 것만 본다. */
async function findAll(
  filter: { publishedOnly: boolean },
  { page, limit }: PageRequest,
): Promise<Pageable<Talent>> {
  const db = await getDb()
  const where = and(
    isNull(talents.deletedAt),
    filter.publishedOnly ? eq(talents.published, true) : undefined,
  )
  const [items, [{ total }]] = await Promise.all([
    db
      .select()
      .from(talents)
      .where(where)
      .orderBy(asc(talents.position), asc(talents.id))
      .limit(limit)
      .offset((page - 1) * limit),
    db.select({ total: count() }).from(talents).where(where),
  ])
  return toPage(items, total, { page, limit })
}

async function findById(id: string): Promise<Talent | null> {
  const db = await getDb()
  const [talent] = await db
    .select()
    .from(talents)
    .where(and(eq(talents.id, id), isNull(talents.deletedAt)))
  return talent ?? null
}

/** 후보로 고른 모델. 공개한 것만, 관리자가 정한 순서로. */
async function findPublished(ids: string[]): Promise<Talent[]> {
  if (!ids.length) return []
  const db = await getDb()
  return db
    .select()
    .from(talents)
    .where(and(inArray(talents.id, ids), eq(talents.published, true), isNull(talents.deletedAt)))
    .orderBy(asc(talents.position), asc(talents.id))
}

/** 견본을 옮길 때 쓴다. 관리자가 지운 모델도 이미 있던 것으로 본다. */
async function exists(id: string): Promise<boolean> {
  const db = await getDb()
  const rows = await db.select({ id: talents.id }).from(talents).where(eq(talents.id, id))
  return rows.length > 0
}

/** 자리를 정하지 않으면 맨 앞에 넣는다. */
async function create(input: TalentInput, id = uuid(), position?: number): Promise<string> {
  const db = await getDb()
  const now = new Date()
  let place = position
  if (place === undefined) {
    const [{ first }] = await db
      .select({ first: min(talents.position) })
      .from(talents)
      .where(isNull(talents.deletedAt))
    place = (first ?? 1) - 1
  }
  await db.insert(talents).values({ ...input, id, position: place, createdAt: now, updatedAt: now })
  return id
}

async function update(id: string, input: TalentInput): Promise<void> {
  const db = await getDb()
  await db
    .update(talents)
    .set({ ...input, updatedAt: new Date() })
    .where(and(eq(talents.id, id), isNull(talents.deletedAt)))
}

/** 바로 앞이나 뒤의 모델과 자리를 바꾼다. 끝에 있으면 그대로 둔다. */
async function move(id: string, to: 'up' | 'down'): Promise<void> {
  const talent = await findById(id)
  if (!talent) return
  const db = await getDb()
  const [past, order] = to === 'up' ? [lt, desc] : [gt, asc]
  const [other] = await db
    .select({ id: talents.id, position: talents.position })
    .from(talents)
    .where(
      and(
        isNull(talents.deletedAt),
        or(
          past(talents.position, talent.position),
          and(eq(talents.position, talent.position), past(talents.id, talent.id)),
        ),
      ),
    )
    .orderBy(order(talents.position), order(talents.id))
    .limit(1)
  if (!other) return
  // 두 관리자가 동시에 눌러 자리가 같아졌으면 한 칸 벌린다.
  const step = other.position === talent.position ? (to === 'up' ? -1 : 1) : 0
  await db.batch([
    db.update(talents).set({ position: other.position + step }).where(eq(talents.id, id)),
    db.update(talents).set({ position: talent.position }).where(eq(talents.id, other.id)),
  ])
}

async function remove(id: string): Promise<void> {
  const db = await getDb()
  await db.update(talents).set({ deletedAt: new Date() }).where(eq(talents.id, id))
}

export const talentRepository = { findAll, findById, findPublished, exists, create, update, move, remove }
