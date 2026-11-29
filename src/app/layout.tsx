
import type { ReactNode } from 'react'

// لایه‌ی ریشه فقط children رو رد می‌کنه؛ تگ‌های html و body توی src/app/[locale]/layout.tsx هستن
export default function RootLayout({ children }: { children: ReactNode }) {
  return children
}