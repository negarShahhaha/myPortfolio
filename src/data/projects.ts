// هر پروژه دو نسخه متن داره: فارسی (fa) و انگلیسی (en).
// تگ‌ها و لینک‌ها چون فنی‌ان، مشترک می‌مونن.
//
// 👇 پروژه‌ی جدید که اضافه می‌کنی: اگه برای مشتری بوده، فقط با اجازه‌ی خودش اسم و لینکش رو بذار.
//    خط image رو فقط وقتی فعال کن که فایل عکس توی public/images/projects/ باشه.
export type Project = {
  title: { fa: string; en: string }
  description: { fa: string; en: string }
  tags: string[]
  image?: string
  github?: string
  demo?: string
}

export const PROJECTS: Project[] = [
  {
    title: {
      fa: 'فروشگاه آنلاین فول‌استک',
      en: 'Full-stack E-commerce Store',
    },
    description: {
      fa: 'فروشگاه آنلاین با بک‌اند Django و فرانت‌اند Next.js؛ شامل ورود، ثبت‌نام و تأیید با کد یک‌بارمصرف (OTP)، با معماری ماژولار.',
      en: 'An online store with a Django backend and a Next.js frontend, including login, signup and OTP verification, built on a modular architecture.',
    },
    tags: ['Next.js', 'Django', 'TypeScript', 'Auth / OTP'],
    // image: '/images/projects/ecommerce-store.jpg',
    // github: 'https://github.com/negarShahhaha/...',
    // demo: 'https://...',
  },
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
    image: '/images/projects/ecommerce.jpg',
    github: 'https://github.com/negarShahhaha/ecommerce',
    demo: 'https://ecommerce-d32.pages.dev',
  },
]