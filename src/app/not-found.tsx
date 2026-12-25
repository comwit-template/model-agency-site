import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-start justify-end gap-2 bg-paper p-6 text-ink">
      <h1 className="text-[32px] font-light tracking-tight">없는 페이지예요</h1>
      <Link href="/" className="flex min-h-11 items-center text-[15px] underline underline-offset-[6px]">
        첫 화면으로
      </Link>
    </main>
  );
}
