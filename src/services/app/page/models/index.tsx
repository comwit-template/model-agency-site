'use client'

import { firstTalents, siteCopy } from '@/lib/site'
import { fits } from '@/lib/site/sheet'
import { CastingBar } from '@/services/app/_components'
import { useSheet } from '@/services/app/state/sheet'
import { useTalent } from '@/services/app/state/talent'
import styles from './models.module.css'
import { Roll } from './roll'

export default function ModelsPage() {
  const talent = useTalent((state) => ({ list: state.list.suspend(firstTalents) }))
  const sheet = useSheet((state) => ({ height: state.height, field: state.field }))
  const { items } = talent.list.data
  const shown = items.filter((item) => fits(item, sheet))
  return (
    <>
      <div className={styles.page}>
        <h1>
          {siteCopy.label.models} <span>{shown.length}</span>
        </h1>
        {shown.length ? (
          shown.map((item) => <Roll key={item.id} talent={item} />)
        ) : (
          <p className={styles.empty}>
            {items.length ? siteCopy.sheet.none : '현재 공개한 모델이 없습니다.'}
          </p>
        )}
      </div>
      {items.length ? <CastingBar talents={items} shown={shown.length} /> : null}
    </>
  )
}
