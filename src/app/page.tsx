
import { redirect } from 'next/navigation'
import { routing } from '@/i18n/routing'

// وقتی کسی مستقیم به / میاد، به زبان پیش‌فرض (فارسی) هدایت می‌شه
export default function RootPage() {
  redirect(`/${routing.defaultLocale}`)
}