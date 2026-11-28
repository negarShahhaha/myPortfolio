import {
  faCode,
  faChartLine,
  faScrewdriverWrench,
  faUsersGear,
} from '@fortawesome/free-solid-svg-icons'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'

// حالا به‌جای عنوان ثابت، یه titleKey داریم که به فایل ترجمه اشاره می‌کنه
export type SkillCategory = {
  titleKey: 'frontend' | 'business' | 'tools' | 'soft'
  icon: IconDefinition
  skills: { fa: string; en: string }[] // 👈 هر مهارت دو نسخه
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    titleKey: 'frontend',
    icon: faCode,
    skills: [
      { fa: 'React', en: 'React' },
      { fa: 'Next.js (App Router)', en: 'Next.js (App Router)' },
      { fa: 'TypeScript', en: 'TypeScript' },
      { fa: 'Tailwind CSS', en: 'Tailwind CSS' },
      { fa: 'Framer Motion', en: 'Framer Motion' },
      { fa: 'سایت دوزبانه (RTL/LTR)', en: 'Bilingual sites (RTL/LTR)' },
      { fa: 'اتصال به API', en: 'REST API integration' },
      { fa: 'HTML & CSS', en: 'HTML & CSS' },
      { fa: 'Git', en: 'Git' },
    ],
  },
  {
    titleKey: 'business',
    icon: faChartLine,
    skills: [
      { fa: 'تحلیل بازار', en: 'Market Analysis' },
      { fa: 'استراتژی محصول', en: 'Product Strategy' },
      { fa: 'دیجیتال مارکتینگ', en: 'Digital Marketing' },
      { fa: 'تحلیل داده', en: 'Data Analysis' },
      { fa: 'مدل کسب‌وکار', en: 'Business Model' },
    ],
  },
  {
    titleKey: 'tools',
    icon: faScrewdriverWrench,
    skills: [
      { fa: 'Figma', en: 'Figma' },
      { fa: 'VS Code', en: 'VS Code' },
      { fa: 'Cloudflare Pages', en: 'Cloudflare Pages' },
      { fa: 'Vercel', en: 'Vercel' },
    ],
  },
  {
    titleKey: 'soft',
    icon: faUsersGear,
    skills: [
      { fa: 'فارسی (زبان مادری)', en: 'Persian (native)' },
      { fa: 'انگلیسی (حرفه‌ای)', en: 'English (professional working)' },
      { fa: 'همکاری با توسعه‌دهنده‌ی بک‌اند', en: 'Working with backend developers' },
      { fa: 'استفاده از ابزارهای هوش مصنوعی', en: 'AI-assisted workflows' },
    ],
  },
]