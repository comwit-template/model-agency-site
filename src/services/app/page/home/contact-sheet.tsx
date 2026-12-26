'use client'

import { useEffect, useRef, type CSSProperties } from 'react'
import { FILM_ROWS, siteCopy, type TalentView } from '@/lib/site'
import { contactSheet, fits } from '@/lib/site/sheet'
import { CastingBar, Film, FilmFrame, usePicks } from '@/services/app/_components'
import { useSheet } from '@/services/app/state/sheet'
import styles from './contact-sheet.module.css'

/** 줄마다 칸을 조금씩 어긋나게 놓는다. 필름 높이에 대한 비율이다. 칸이 하나 적을 수 있는 아래 줄은 덜 민다. */
const SHIFT = [-0.08, -0.9, -0.45, 0, -0.26]
/** 휴대폰에서 우선 노출할 칸이 첫 화면에 들어오는 자리. */
const PHONE_MARK = 5
/** 휴대폰에서 처음부터 바로 부르는 칸과, 넓은 화면에서 보이는 줄의 칸. */
const EAGER = 45

/** 첫 화면. 필름 다섯 줄이 화면을 채운다. */
export function ContactSheet({ talents }: { talents: TalentView[] }) {
  const sheet = useSheet((state) => ({
    height: state.height,
    field: state.field,
    actions: state.actions,
  }))
  const { picks } = usePicks()
  const section = useRef<HTMLElement>(null)
  // 좁은 화면에서는 우선 노출할 칸이 오른쪽 밖에 있을 수 있다. 처음 한 번만 필름을 당겨 가운데에 둔다.
  useEffect(() => {
    const mark = section.current?.querySelector('li[data-featured]')
    const film = mark?.closest('ul')?.parentElement
    if (!mark || !film || mark.getBoundingClientRect().right <= film.clientWidth) return
    const { left, width } = mark.getBoundingClientRect()
    film.scrollLeft += left + width / 2 - film.clientWidth / 2
  }, [])
  const frames = contactSheet(talents)
  const mark = frames.findIndex(({ marked }) => marked)
  const phoneOrder = (index: number) =>
    index === mark ? PHONE_MARK : index === PHONE_MARK && mark >= 0 ? mark : index
  const shown = talents.filter((talent) => fits(talent, sheet)).length
  const filtered = sheet.height !== null || sheet.field !== null
  return (
    <section ref={section} className={styles.sheet} data-filtered={filtered || undefined}>
      <h1 className="sr-only">{siteCopy.label.models}</h1>
      {!shown || !picks.length ? (
        <p className={styles.hint}>{shown ? siteCopy.sheet.hint : siteCopy.sheet.none}</p>
      ) : null}
      <Film rows={FILM_ROWS} label="필름" className={styles.film}>
        {frames.map(({ talent, number, marked, row, column }, index) => (
          <FilmFrame
            key={`${talent.id}-${number}`}
            talent={talent}
            number={number}
            picked={picks.some((pick) => pick.id === talent.id && pick.number === number)}
            featured={marked}
            off={!fits(talent, sheet)}
            eager={index < EAGER}
            style={
              {
                '--shift': SHIFT[row],
                '--phone': phoneOrder(index),
                '--delay': `${column * 45 + row * 70}ms`,
              } as CSSProperties
            }
            onPick={() => sheet.actions.toggle({ id: talent.id, number })}
          />
        ))}
      </Film>
      <CastingBar home talents={talents} shown={shown} />
    </section>
  )
}
