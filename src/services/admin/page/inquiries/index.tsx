'use client'

import { ImageIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { EmptyState } from '@/lib/components/ui/empty-state'
import { Pager } from '@/lib/components/ui/pager'
import { SegmentedControl } from '@/lib/components/ui/segmented-control'
import { Skeleton } from '@/lib/components/ui/skeleton'
import {
  dateLabel,
  inquiryKinds,
  inquiryStatuses,
  type InquiryKind,
  type InquiryStatus,
} from '@/lib/site'
import { cn } from '@/lib/utils'
import { adminCardRaised, AdminPage, AdminPageHeader } from '@/services/admin/_components'
import { useAdminInquiry } from '@/services/admin/state/inquiry'
import { InquirySheet } from './inquiry-sheet'
import { StatusChip } from './status-chip'
import { summary } from './summary'

export default function Inquiries() {
  const inquiry = useAdminInquiry((state) => ({
    list: state.list.load({ status: state.status, kind: state.kind, page: state.page }),
    status: state.status,
    kind: state.kind,
    actions: state.actions,
  }))
  const { items, counts, page, totalPages } = inquiry.list.data
  return (
    <AdminPage>
      <AdminPageHeader title="문의" />
      <div className="flex flex-wrap gap-3">
        <SegmentedControl<InquiryKind | null>
          aria-label="문의 종류"
          value={inquiry.kind}
          onValueChange={(kind) => inquiry.actions.filter({ kind })}
          options={[
            { label: '전체', value: null },
            ...Object.entries(inquiryKinds).map(([value, label]) => ({
              label,
              value: value as InquiryKind,
            })),
          ]}
        />
        <SegmentedControl<InquiryStatus | null>
          aria-label="문의 상태"
          value={inquiry.status}
          onValueChange={(status) => inquiry.actions.filter({ status })}
          options={[
            { label: '전체', value: null },
            ...Object.entries(inquiryStatuses).map(([value, label]) => ({
              label,
              value: value as InquiryStatus,
              count: counts[value as InquiryStatus],
            })),
          ]}
        />
      </div>
      {inquiry.list.isLoading ? (
        <Skeleton className="h-80 w-full rounded-card" />
      ) : inquiry.list.isError ? (
        <EmptyState title="문의를 불러오지 못했어요" description="잠시 뒤에 새로고침해 주세요." />
      ) : items.length ? (
        <ul
          className={cn(adminCardRaised, 'divide-y divide-border overflow-hidden')}
          aria-busy={inquiry.list.isFetching}
        >
          {items.map((item) => (
            <li key={item.id}>
              <Button
                variant="plain"
                size="none"
                className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1 rounded-none px-4 py-3.5 text-left whitespace-normal hover:bg-accent active:scale-100 sm:px-5 lg:grid-cols-[84px_52px_0.8fr_2fr_1.1fr_1.1fr_44px_84px]"
                onClick={() => inquiry.actions.open(item)}
              >
                <StatusChip status={item.status} />
                <span className="text-body-sm text-muted-foreground max-lg:hidden">
                  {inquiryKinds[item.kind]}
                </span>
                <span className="text-body-sm font-semibold">
                  {item.name}
                  <span className="ml-2 font-normal text-muted-foreground lg:hidden">
                    {inquiryKinds[item.kind]}
                  </span>
                </span>
                <span className="truncate text-body-sm text-soft-foreground max-lg:col-start-2 max-lg:row-start-2">
                  {summary(item)}
                </span>
                <span className="text-body-sm text-soft-foreground max-lg:hidden">
                  {item.details.date ? dateLabel(item.details.date) : null}
                </span>
                <span className="truncate text-body-sm text-soft-foreground max-lg:hidden">
                  {item.details.company}
                </span>
                <span className="inline-flex items-center gap-1 text-label text-muted-foreground max-lg:hidden">
                  {item.photos.length ? (
                    <>
                      <ImageIcon className="size-4" aria-label="사진" />
                      {item.photos.length}
                    </>
                  ) : null}
                </span>
                <span className="text-right text-label text-muted-foreground max-lg:col-start-3 max-lg:row-start-1">
                  {item.createdLabel}
                </span>
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title={inquiry.status || inquiry.kind ? '고른 조건의 문의가 없어요' : '아직 들어온 문의가 없어요'}
        />
      )}
      <Pager page={page} totalPages={totalPages} onChange={inquiry.actions.setPage} />
      <InquirySheet />
    </AdminPage>
  )
}
