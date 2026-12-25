import { buildMetadata } from '@/lib/seo'
import { siteCopy } from '@/lib/site'
import ApplyPage from '@/services/app/page/apply'

export const metadata = buildMetadata({ title: siteCopy.label.apply, path: '/apply' })

export default function Page() {
  return <ApplyPage />
}
