import { Suspense } from 'react'
import type { Metadata } from 'next'
import { connection } from 'next/server'
import { buildMetadata } from '@/lib/seo'
import { siteCopy } from '@/lib/site'
import ModelDetail from '@/services/app/page/model-detail'
import { talentApi } from '@/services/app/state/source'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const talent = await talentApi.find(id)
  if (!talent) return { title: siteCopy.label.models, robots: { index: false, follow: false } }
  return buildMetadata({
    title: `${talent.roman} ${talent.name}`,
    description: `키 ${talent.height}cm, ${talent.fields.join(', ')}`,
    path: `/models/${id}`,
    ogImage: talent.portrait,
  })
}

// 본문은 정적이다. id 는 화면이 직접 읽고, 목록에서 넘어오면 기다리지 않고 그린다.
export default function Page() {
  return (
    <>
      <Suspense fallback={null}>
        <ModelDetail />
      </Suspense>
      <Suspense>
        <Connection />
      </Suspense>
    </>
  )
}

async function Connection() {
  await connection()
  return null
}
