import { FILM_ROWS, HOME_FRAMES, type TalentView } from './index'

export type SheetFrame = {
  talent: TalentView
  /** 1부터 센다. */
  number: number
  marked: boolean
  row: number
  column: number
}

/** 추린 조건에 맞는 사람인지. height 170 은 170대다. */
export const fits = (
  talent: TalentView,
  { height, field }: { height: number | null; field: string | null },
) =>
  (height === null || Math.floor(talent.height / 10) * 10 === height) &&
  (field === null || talent.fields.includes(field))

/** 한 사람을 이어서 찍은 칸 수. 진짜 필름처럼 비슷한 칸이 나란히 온다. */
const RUN = 3

/**
 * 첫 화면 필름의 칸 순서. 한 사람을 세 칸씩 이어 붙여 다섯 줄로 나누고,
 * 격자가 세로로 먼저 채우므로 세로 순서로 돌려준다.
 */
export function contactSheet(talents: TalentView[]): SheetFrame[] {
  const runs = talents.map((talent) =>
    talent.frames.flatMap((frame, index) =>
      frame.home ? [{ talent, number: index + 1, marked: frame.mark }] : [],
    ),
  )
  const longest = Math.max(0, ...runs.map((run) => run.length))
  const line = Array.from({ length: Math.ceil(longest / RUN) }, (_, round) =>
    runs.flatMap((run) => run.slice(round * RUN, (round + 1) * RUN)),
  )
    .flat()
    .slice(0, HOME_FRAMES)
  // 우선 노출은 맨 앞 한 칸만 적용한다.
  const mark = line.findIndex(({ marked }) => marked)

  const short = Math.floor(line.length / FILM_ROWS)
  const extra = line.length % FILM_ROWS
  let at = 0
  const rows = Array.from({ length: FILM_ROWS }, (_, row) => {
    const start = at
    at += short + (row < extra ? 1 : 0)
    return line
      .slice(start, at)
      .map((frame, column) => ({ ...frame, marked: start + column === mark, row, column }))
  })
  return Array.from({ length: short + 1 }, (_, column) =>
    rows.flatMap((row) => row[column] ?? []),
  ).flat()
}
