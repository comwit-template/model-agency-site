'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { siteCopy } from '@/lib/site'
import { Brand, usePicks, WaxRing } from '@/services/app/_components'
import styles from '@/services/app/_components/site.module.css'

const links = [
  ['/models', siteCopy.label.models],
  ['/about', siteCopy.label.about],
  ['/apply', siteCopy.label.apply],
  ['/contact', siteCopy.label.contact],
] as const

export function Header() {
  const pathname = usePathname()
  const count = usePicks().picks.length
  return (
    <header className={styles.bar}>
      <Brand />
      <nav className={styles.nav} aria-label="주요 메뉴">
        {links.map(([href, name]) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname.startsWith(href) ? 'page' : undefined}
          >
            {name}
          </Link>
        ))}
        <Link
          href="/picks"
          className={styles.picks}
          aria-label={`${siteCopy.label.picks} ${count}명`}
          aria-current={pathname === '/picks' ? 'page' : undefined}
        >
          {siteCopy.label.picks}
          <span className={styles.count}>
            {count}
            {count ? <WaxRing key={count} seed={`count-${count}`} shape="dot" /> : null}
          </span>
        </Link>
      </nav>
    </header>
  )
}
