'use server'

import { z } from 'zod'
import {
  inquirySchema,
  PHOTO_LIMIT,
  uploadType,
  type InquiryDetails,
  type InquiryInput,
  type UploadType,
} from '@/lib/site'
import { kstToday } from '@/lib/kst'
import { ActionError, createAction } from '@/lib/utils'
import { inquiryRepository, siteRepository, talentRepository } from '@/server/repository'
import { inquiryPhotoPath } from '@/server/site'
import { createPresignedUploadUrl } from '@/server/storage'
import type { CreatedInquiry } from '../types'

const HOUR = 60 * 60 * 1000
/** 한 번호로 한 시간에 받을 문의와, 홈페이지 전체가 한 시간에 받을 문의. */
const PER_PHONE = 5
const PER_SITE = 60

async function _create(input: InquiryInput, photoTypes: UploadType[]): Promise<CreatedInquiry> {
  const parsed = inquirySchema.safeParse(input)
  const types = z.array(uploadType).max(PHOTO_LIMIT).safeParse(photoTypes)
  if (!parsed.success || !types.success)
    throw new ActionError('적은 내용을 다시 확인해 주세요.')

  const since = new Date(Date.now() - HOUR)
  const [samePhone, all] = await Promise.all([
    inquiryRepository.countSince(since, parsed.data.phone),
    inquiryRepository.countSince(since),
  ])
  if (samePhone >= PER_PHONE || all >= PER_SITE)
    throw new ActionError('지금은 추가 접수가 어렵습니다. 이메일로 문의해 주세요.')

  const { kind, name, phone, email, note } = parsed.data
  const id = await inquiryRepository.create({
    kind,
    name,
    phone,
    email,
    note,
    details: await readDetails(parsed.data),
  })
  if (kind !== 'apply') return { id, tickets: [] }
  try {
    const tickets = await Promise.all(
      types.data.map((type) =>
        createPresignedUploadUrl(
          type === 'image/webp' ? 'photo.webp' : 'photo.jpg',
          type,
          inquiryPhotoPath(id),
        ),
      ),
    )
    return {
      id,
      tickets: tickets.map(({ key, url, method, headers }) => ({ key, url, method, headers })),
    }
  } catch (error) {
    // 문의는 이미 저장됐다. 저장소 문제로 문의까지 잃지 않게 사진만 포기한다.
    console.error('[inquiry] photo upload unavailable', error instanceof Error ? error.name : '')
    return { id, tickets: [] }
  }
}

/** 종류마다 다른 답. 고른 모델과 분야는 저장된 내용과 다시 비교한다. */
async function readDetails(input: InquiryInput): Promise<InquiryDetails> {
  if (input.kind === 'contact') return { company: input.company }
  if (input.kind === 'apply') {
    const { birthYear, height, link, guardian } = input
    return {
      birthYear,
      height,
      link,
      guardian: guardian && { name: guardian.name, phone: guardian.phone },
    }
  }
  const { date, fields, place, company } = input
  if (date !== 'open' && date < kstToday())
    throw new ActionError('지난 날짜는 선택할 수 없습니다. 촬영 날짜를 다시 골라 주세요.')
  const [site, found] = await Promise.all([
    siteRepository.find(),
    talentRepository.findPublished(input.talents),
  ])
  if (!fields.every((field) => site?.fields.includes(field)))
    throw new ActionError('촬영 분야가 변경됐습니다. 새로고침하고 다시 골라 주세요.')
  if (found.length !== new Set(input.talents).size)
    throw new ActionError('현재 공개하지 않는 모델이 포함돼 있습니다. 새로고침하고 후보를 다시 확인해 주세요.')
  return {
    date,
    fields,
    place,
    company,
    talents: found.map(({ id, name, height }) => ({ id, name, height })),
  }
}

export const create = createAction(_create)
