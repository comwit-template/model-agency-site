'use client'

import { useParams } from 'next/navigation'
import { adminRoutes } from '@/lib/admin-routes'
import { EmptyState } from '@/lib/components/ui/empty-state'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { AdminPage, AdminPageHeader } from '@/services/admin/_components'
import { useAdminTalent } from '@/services/admin/state/talent'
import { TalentForm } from './talent-form'

/** /models/new 는 빈 양식, /models/{id} 는 저장된 모델을 채운 양식. */
export default function TalentEdit() {
  const { id } = useParams<{ id?: string }>()
  return (
    <AdminPage width="4xl">
      <AdminPageHeader
        title={id ? '모델 고치기' : '모델 등록'}
        backHref={adminRoutes.talents}
        backLabel="모델"
      />
      {id ? <SavedTalent id={id} /> : <TalentForm talent={null} />}
    </AdminPage>
  )
}

function SavedTalent({ id }: { id: string }) {
  const talent = useAdminTalent((state) => ({ detail: state.detail.load(id) }))
  if (talent.detail.isLoading) return <Skeleton className="h-[640px] w-full rounded-card" />
  if (!talent.detail.data) return <EmptyState title="없는 모델이에요" />
  return <TalentForm key={id} talent={talent.detail.data} />
}
