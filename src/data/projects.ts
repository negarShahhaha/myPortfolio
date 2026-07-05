// هر پروژه دو نسخه متن داره: فارسی (fa) و انگلیسی (en).
// تگ‌ها و لینک‌ها چون فنی‌ان، مشترک می‌مونن.
export type Project = {
  title: { fa: string; en: string }
  description: { fa: string; en: string }
  tags: string[]
  image?: string // 👈 جدید (اختیاری)
  github?: string
  demo?: string
}

export const PROJECTS: Project[] = [
{
    title: {
      fa: 'صفحه‌ی محصول فروشگاهی',
      en: 'E-commerce Product Page',
    },
    description: {
      fa: 'صفحه‌ی محصول یک فروشگاه آنلاین با گالری تصاویر lightbox و سبد خرید تعاملی؛ تمرینی برای تقویت مهارت JavaScript در ساخت رابط‌های پویا.',
      en: 'An e-commerce product page with a lightbox image gallery and interactive cart; built to sharpen JavaScript skills for dynamic UIs.',
    },
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: '/images/projects/ecommerce.jpg', // 👈 جدید
    github: 'https://github.com/negarShahhaha/ecommerce',
    demo: 'https://ecommerce-d32.pages.dev',
  },
  {
    title: {
      fa: 'داشبورد تحلیل فروش',
      en: 'Sales Analytics Dashboard',
    },
    description: {
      fa: 'داشبورد نمایش KPIهای فروش با نمودارهای تعاملی؛ همون‌جایی که نگاه کسب‌وکاری و فرانت‌اند به هم می‌رسن.',
      en: 'A dashboard showing sales KPIs with interactive charts; where business thinking meets front-end.',
    },
    tags: ['React', 'Charts', 'Dashboard', 'Data Viz'],
    github: 'https://github.com/your-username/sales-dashboard',
    demo: 'https://sales-dashboard-demo.vercel.app',
  },
  {
    title: {
      fa: 'لندینگ محصول دیجیتال',
      en: 'Digital Product Landing',
    },
    description: {
      fa: 'صفحه‌ی فرود واکنش‌گرا برای یک محصول SaaS با تمرکز روی کپی‌رایتینگ و دکمه‌های دعوت‌به‌اقدام مؤثر.',
      en: 'A responsive landing page for a SaaS product, focused on copywriting and effective call-to-action buttons.',
    },
    tags: ['Next.js', 'Tailwind', 'Landing', 'SEO'],
    github: 'https://github.com/your-username/saas-landing',
    demo: 'https://saas-landing-demo.vercel.app',
  },
]