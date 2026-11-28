// هر آیتم دو نسخه متن داره: فارسی (fa) و انگلیسی (en).
export type TimelineItem = {
  type: 'work' | 'education'
  title: { fa: string; en: string }
  org: { fa: string; en: string }
  period: { fa: string; en: string }
  description: { fa: string; en: string }
}

export const TIMELINE: TimelineItem[] = [
  {
    type: 'work',
    title: {
      fa: 'توسعه‌دهنده‌ی فرانت‌اند (فریلنس)',
      en: 'Front-end Developer (Freelance)',
    },
    org: {
      fa: 'پروژه‌های سفارشی برای مشتری',
      en: 'Client projects',
    },
    period: {
      fa: '۱۴۰۲ — اکنون',
      en: '2023 — Present',
    },
    description: {
      fa: 'ساخت وب‌سایت‌های دوزبانه‌ی شرکتی و فروشگاهی با Next.js و TypeScript، اتصال به API بک‌اند و استقرار روی Cloudflare.',
      en: 'Building bilingual company and e-commerce websites with Next.js and TypeScript, integrating backend APIs, and deploying on Cloudflare.',
    },
  },
  {
    type: 'education',
    title: {
      fa: 'کارشناسی مدیریت بازرگانی (در حال تحصیل)',
      en: "Bachelor's in Business Administration (in progress)",
    },
    org: {
      fa: 'دانشگاه آزاد اسلامی، واحد علوم و تحقیقات',
      en: 'Islamic Azad University, Science and Research Branch',
    },
    period: {
      fa: '۱۴۰۲ — اکنون',
      en: '2023 — Present',
    },
    description: {
      fa: 'تمرکز روی بازاریابی، رفتار مصرف‌کننده و استراتژی؛ همین نگاه به تصمیم‌های محصولی‌ام جهت می‌دهد.',
      en: 'Focused on marketing, consumer behavior, and strategy; the same lens that guides my product decisions.',
    },
  },
  {
    type: 'education',
    title: {
      fa: 'یادگیری خودآموز فرانت‌اند',
      en: 'Self-taught Front-end Development',
    },
    org: {
      fa: 'دوره‌های آنلاین و پروژه‌محور',
      en: 'Online, project-based learning',
    },
    period: {
      fa: '۱۴۰۱ — ۱۴۰۲',
      en: '2022 — 2023',
    },
    description: {
      fa: 'یادگیری JavaScript، React و اکوسیستم مدرن وب از طریق ساخت پروژه‌های واقعی.',
      en: 'Learned JavaScript, React, and the modern web ecosystem by building real projects.',
    },
  },
]