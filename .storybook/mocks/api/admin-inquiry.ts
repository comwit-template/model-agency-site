import { fn } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import type { InquiryKind, InquiryStatus } from '../../../src/lib/site'
import type { AdminInquiryAPI, InquiryItem } from '../../../src/services/admin/api/inquiry'

const { fields } = sampleData.content
const { talents } = sampleData
/** 스토리에서 여는 첫 문의. */
export const FIRST_NAME = '김하늘'

const pick = (...at: number[]) =>
  at.flatMap((index) => {
    const talent = talents[index]
    return talent ? [{ id: talent.id, name: talent.name, height: talent.height }] : []
  })
const some = (...at: number[]) => at.map((index) => fields[index] ?? fields[0])

// 이름과 연락처, 회사는 모두 지어낸 자리표시다.
const row = (
  id: string,
  kind: InquiryKind,
  status: InquiryStatus,
  name: string,
  [createdLabel, createdAtLabel]: [string, string],
  details: InquiryItem['details'],
  more: Partial<InquiryItem> = {},
): InquiryItem => ({
  id, kind, status, name, createdLabel, createdAtLabel, details,
  phone: '010-0000-0000', email: 'name@example.com', note: '', photos: [], ...more,
})
const samples = (): InquiryItem[] => [
  row('1', 'casting', 'new', FIRST_NAME, ['12분 전', '2026. 12. 25. 10:18'],
    { talents: pick(0, 4, 5), date: '2027-01-14', fields: some(0, 1), place: '성수동 스튜디오', company: '겨울 외투 브랜드' },
    { note: '겨울 외투 화보예요. 오전 열 시부터 네 시간쯤, 두 벌씩 갈아입습니다. 홈페이지와 인스타그램에 여섯 달 동안 씁니다.' }),
  row('2', 'apply', 'new', '이도윤', ['2시간 전', '2026. 12. 25. 08:31'],
    { birthYear: 2003, height: 181, link: 'instagram.com/example', guardian: null },
    { note: '처음 지원합니다.', photos: talents.slice(3, 4).flatMap(({ portrait, full }) => (full ? [portrait, full] : [portrait])) }),
  row('3', 'casting', 'new', '박서진', ['어제', '2026. 12. 24. 19:02'],
    { talents: pick(7), date: 'open', fields: some(4), place: '', company: '화장품 브랜드' }, { note: '스킨케어 광고, 얼굴 위주 촬영이에요.' }),
  row('4', 'casting', 'talking', '최유나', ['어제', '2026. 12. 24. 11:40'],
    { talents: pick(1, 3), date: '2027-01-08', fields: some(1), place: '파주', company: '' }, { note: '봄 룩북 서른 벌.' }),
  row('5', 'apply', 'talking', '정민재', ['3일 전', '2026. 12. 22. 15:27'],
    { birthYear: 2009, height: 178, link: '', guardian: { name: '정보호', phone: '010-0000-0000' } }),
  row('6', 'contact', 'done', '강예린', ['1주 전', '2026. 12. 17. 14:05'], { company: '' }, { note: '사무실에 직접 찾아가도 되나요?' }),
  row('7', 'casting', 'done', '윤태호', ['2주 전', '2026. 12. 10. 09:52'],
    { talents: pick(2, 6), date: '2026-12-18', fields: some(2, 5), place: '을지로', company: '전자제품 회사' }, { note: '15초 영상 광고.' }),
]
let rows = samples()

export const inquiry = {
  findAll: fn<AdminInquiryAPI['findAll']>(),
  setStatus: fn<AdminInquiryAPI['setStatus']>(),
  remove: fn<AdminInquiryAPI['remove']>(),
} satisfies AdminInquiryAPI

export function resetInquiries(initial = samples()) {
  rows = initial
  inquiry.findAll.mockReset().mockImplementation(async ({ status, kind }, { page, limit }) => {
    const same = rows.filter((item) => !kind || item.kind === kind)
    const count = (one: InquiryStatus) => same.filter((item) => item.status === one).length
    const items = same.filter((item) => !status || item.status === status)
    return {
      items: structuredClone(items), total: items.length, page, limit,
      totalPages: Math.ceil(items.length / limit),
      counts: { new: count('new'), talking: count('talking'), done: count('done') },
    }
  })
  inquiry.setStatus.mockReset().mockImplementation(async (id, status) => {
    rows = rows.map((item) => (item.id === id ? { ...item, status } : item))
  })
  inquiry.remove.mockReset().mockImplementation(async (id) => {
    rows = rows.filter((item) => item.id !== id)
  })
}
