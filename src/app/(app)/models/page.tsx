import { buildMetadata } from '@/lib/seo'
import { siteCopy } from '@/lib/site'
import ModelsPage from '@/services/app/page/models'

export const metadata = buildMetadata({ title: siteCopy.label.models, path: '/models' })

export default function Page() {
  return <ModelsPage />
}
