'use client'

import { ArrowDownIcon, ArrowUpIcon, PlusIcon } from '@comwit/ui/icons'
import { adminRoutes } from '@/lib/admin-routes'
import { ForesightLink as Link } from '@/lib/components/foresight-link'
import { Button } from '@/lib/components/ui/button'
import { Chip } from '@/lib/components/ui/chip'
import { EmptyState } from '@/lib/components/ui/empty-state'
import { Pager } from '@/lib/components/ui/pager'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { cn } from '@/lib/utils'
import { adminCardRaised, AdminPage, AdminPageHeader } from '@/services/admin/_components'
import { useAdminTalent } from '@/services/admin/state/talent'

export default function Talents() {
  const talent = useAdminTalent((state) => ({
    list: state.list.load({ page: state.page, limit: 20 }),
    isSaving: state.isSaving,
    actions: state.actions,
  }))
  const { items, page, totalPages } = talent.list.data
  return (
    <AdminPage>
      <AdminPageHeader
        title="모델"
        description="보이는 순서예요. 첫 화면의 필름에 넣을 칸은 모델 안에서 골라요."
        action={
          <Button asChild>
            <Link href={`${adminRoutes.talents}/new`}>
              <PlusIcon />
              모델 등록
            </Link>
          </Button>
        }
      />
      {talent.list.isLoading ? (
        <Skeleton className="h-96 w-full rounded-card" />
      ) : talent.list.isError ? (
        <EmptyState title="모델을 불러오지 못했어요" description="잠시 뒤에 새로고침해 주세요." />
      ) : items.length ? (
        <ul
          className={cn(adminCardRaised, 'divide-y divide-border overflow-hidden')}
          aria-busy={talent.list.isFetching}
        >
          {items.map((item, index) => (
            <li
              key={item.id}
              className="flex items-center pr-2 transition-colors hover:bg-accent sm:pr-4"
            >
              <Link
                href={`${adminRoutes.talents}/${item.id}`}
                className="flex min-w-0 flex-1 items-center gap-4 p-3 sm:p-4"
              >
                <span className="flex h-20 shrink-0 gap-0.5 overflow-hidden rounded-control sm:h-24">
                  <img
                    src={item.portrait.thumb ?? item.portrait.url}
                    alt=""
                    width={item.portrait.width}
                    height={item.portrait.height}
                    className="aspect-[4/5] h-full w-auto object-cover"
                  />
                  {item.frames.slice(0, 2).map(({ image }) => (
                    <img
                      key={image.url}
                      src={image.thumb ?? image.url}
                      alt=""
                      width={image.width}
                      height={image.height}
                      className="aspect-[3/2] h-full w-auto object-cover max-md:hidden"
                    />
                  ))}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-x-2">
                    <span className="truncate text-body font-semibold">{item.name}</span>
                    <span className="text-body-sm text-muted-foreground">{item.roman}</span>
                    {item.published ? null : (
                      <Chip size="sm" variant="soft" tone="warning">
                        숨김
                      </Chip>
                    )}
                  </span>
                  <span className="block truncate text-body-sm text-muted-foreground">
                    {item.height}cm, {item.fields.join(', ')}, 필름 {item.frames.length}칸
                  </span>
                </span>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`${item.name} 위로`}
                disabled={talent.isSaving || (page === 1 && index === 0)}
                onClick={() => talent.actions.move(item.id, 'up')}
              >
                <ArrowUpIcon />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`${item.name} 아래로`}
                disabled={talent.isSaving || (page === totalPages && index === items.length - 1)}
                onClick={() => talent.actions.move(item.id, 'down')}
              >
                <ArrowDownIcon />
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title="등록한 모델이 없어요"
          description="프로필 사진 한 장이면 등록할 수 있어요."
        />
      )}
      <Pager page={page} totalPages={totalPages} onChange={talent.actions.setPage} />
    </AdminPage>
  )
}
