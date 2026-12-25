/** 동그라미를 친 칸. number 가 0 이면 프로필 사진이다. 한 사람에게 동그라미는 하나다. */
export type Pick = { id: string; number: number }
export type SheetState = {
  picks: Pick[]
  /** 이 브라우저에 남아 있던 후보를 읽었는지. 읽기 전에는 후보가 없다고 말하지 않는다. */
  ready: boolean
  /** 170 이면 170대. */
  height: number | null
  field: string | null
}
export type SheetActions = {
  /** 이 브라우저에 남아 있던 후보를 되살린다. */
  restore(): void
  /** 같은 칸을 다시 누르면 지우고, 같은 사람의 다른 칸을 누르면 동그라미를 옮긴다. */
  toggle(pick: Pick): void
  remove(id: string): void
  clear(): void
  filter(change: Partial<{ height: number | null; field: string | null }>): void
}
