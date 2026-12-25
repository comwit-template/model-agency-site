/**
 * Drizzle ORM Schema
 *
 * This file is loaded by both the app and drizzle-kit. Do not import
 * server-only here; repository modules remain server-only boundaries.
 */
import { index, integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'
import type { ImageAsset } from '@/lib/image'
import type {
  InquiryDetails,
  InquiryKind,
  InquiryStatus,
  SiteContent,
  TalentInput,
} from '@/lib/site'

export * from './plugin/auth/admin-schema'

/** 이름, 연락처와 화면 문구. 한 줄만 있고 id 는 언제나 'main' 이다. */
export const siteProfile = sqliteTable('site_profile', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  phone: text('phone').notNull(),
  instagram: text('instagram').notNull(),
  owner: text('owner').notNull(),
  businessNumber: text('business_number').notNull(),
  address: text('address').notNull(),
  /** 첫 화면, 분야, 소개, 지원, 문의. */
  page: text('page', { mode: 'json' }).$type<Omit<SiteContent, 'company'>>().notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
})

/** 모델. position 이 작은 것부터 보인다. 몸무게는 두지 않는다. */
export const talents = sqliteTable(
  'talents',
  {
    id: text('id').primaryKey(),
    position: integer('position').notNull(),
    name: text('name').notNull(),
    roman: text('roman').notNull(),
    height: integer('height').notNull(),
    fields: text('fields', { mode: 'json' }).$type<string[]>().notNull(),
    sizes: text('sizes', { mode: 'json' }).$type<TalentInput['sizes']>().notNull(),
    dayOff: text('day_off').notNull(),
    portrait: text('portrait', { mode: 'json' }).$type<ImageAsset>().notNull(),
    full: text('full', { mode: 'json' }).$type<ImageAsset>(),
    frames: text('frames', { mode: 'json' }).$type<TalentInput['frames']>().notNull(),
    published: integer('published', { mode: 'boolean' }).notNull(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
    deletedAt: integer('deleted_at', { mode: 'timestamp_ms' }),
  },
  (t) => [
    index('talents_public_idx').on(t.published, t.deletedAt, t.position, t.id),
    index('talents_position_idx').on(t.deletedAt, t.position, t.id),
  ],
)

/** 섭외, 지원, 그 밖의 문의. 개인정보라서 지울 때는 사진과 함께 완전히 지운다. */
export const inquiries = sqliteTable(
  'inquiries',
  {
    id: text('id').primaryKey(),
    kind: text('kind').$type<InquiryKind>().notNull(),
    name: text('name').notNull(),
    phone: text('phone').notNull(),
    email: text('email').notNull(),
    note: text('note').notNull(),
    /** 종류마다 다른 답: 후보와 날짜, 태어난 해와 키 같은 것. */
    details: text('details', { mode: 'json' }).$type<InquiryDetails>().notNull(),
    photos: text('photos', { mode: 'json' }).$type<ImageAsset[]>().notNull(),
    status: text('status').$type<InquiryStatus>().notNull(),
    consentedAt: integer('consented_at', { mode: 'timestamp_ms' }).notNull(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (t) => [
    index('inquiries_created_idx').on(t.createdAt, t.id),
    index('inquiries_status_idx').on(t.status, t.createdAt),
    index('inquiries_kind_idx').on(t.kind, t.createdAt),
    index('inquiries_phone_idx').on(t.phone, t.createdAt),
  ],
)
