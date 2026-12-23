import type { ReactNode } from 'react'

/** Бегущая строка. Содержимое повторяется трижды: сдвиг на одну копию незаметен, а двух оставшихся хватает на широкий экран. */
export default function Marquee({ children, seconds, back = false }: { children: ReactNode; seconds: number; back?: boolean }) {
  return (
    <div className="marquee" aria-hidden="true">
      <div style={{ animationDuration: `${seconds}s`, animationDirection: back ? 'reverse' : 'normal' }}>
        <span>{children}</span>
        <span>{children}</span>
        <span>{children}</span>
      </div>
    </div>
  )
}
