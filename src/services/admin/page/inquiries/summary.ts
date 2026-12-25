import { dateLabel, type InquiryDetails, type InquiryKind } from '@/lib/site'

/** 종류마다 다른 답을 이름과 값으로 바꾼다. 비어 있는 답은 뺀다. */
export function detailRows({ details }: { details: InquiryDetails }): [string, string][] {
  const { talents, date, fields, place, company, birthYear, height, link, guardian } = details
  const rows: [string, string | undefined | null][] = [
    ['후보', talents?.map((one) => `${one.name} ${one.height}`).join(', ')],
    ['촬영 날짜', date && dateLabel(date)],
    ['분야', fields?.join(', ')],
    ['장소', place],
    ['회사', company],
    ['태어난 해', birthYear ? `${birthYear}년` : ''],
    ['키', height ? `${height}cm` : ''],
    ['링크', link],
    ['보호자', guardian && `${guardian.name}, ${guardian.phone}`],
  ]
  return rows.filter((row): row is [string, string] => Boolean(row[1]))
}

/** 목록 한 줄에 적는 요약. */
export function summary({ kind, details, note }: { kind: InquiryKind; details: InquiryDetails; note: string }) {
  if (kind === 'casting') return details.talents?.map(({ name }) => name).join(', ') ?? ''
  if (kind === 'apply') return `${details.birthYear}년생, ${details.height}cm`
  return note
}
