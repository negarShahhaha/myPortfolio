import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

// پلاگین next-intl رو به فایل request.ts وصل می‌کنیم
const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

const nextConfig: NextConfig = {
  allowedDevOrigins: ['10.77.201.72'],

  // سایت رو به‌صورت فایل‌های ثابت (HTML) می‌سازیم تا روی Cloudflare Pages بدون هیچ پکیج اضافه‌ای بالا بیاد
  output: 'export',

  // در حالت export، بهینه‌سازی تصویر سمت سرور وجود نداره
  images: { unoptimized: true },
}

// کانفیگ رو با پلاگین wrap می‌کنیم
export default withNextIntl(nextConfig)