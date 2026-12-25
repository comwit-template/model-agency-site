import { buildMetadata } from '@/lib/seo'
import { siteCopy } from '@/lib/site'
import PicksPage from '@/services/app/page/picks'

export const metadata = buildMetadata({ title: siteCopy.label.picks, path: '/picks', noIndex: true })

export default function Page() {
  return <PicksPage />
}
