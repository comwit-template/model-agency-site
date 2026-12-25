'use client'

import { firstTalents } from '@/lib/site'
import { useTalent } from '@/services/app/state/talent'
import { ContactSheet } from './contact-sheet'
import { Crew } from './crew'
import { Names } from './names'

export default function HomePage() {
  const talent = useTalent((state) => ({ list: state.list.suspend(firstTalents) }))
  const { items } = talent.list.data
  return (
    <>
      <ContactSheet talents={items} />
      <Crew />
      <Names talents={items} />
    </>
  )
}
