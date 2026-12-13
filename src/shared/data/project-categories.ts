import type { Project } from '../types/content'

export interface BilingualCategory {
  readonly fa: string
  readonly en: string
}

export const projectCategories: Readonly<Record<string, BilingualCategory>> = {
  'sam-market': { fa: 'فروشگاه اینترنتی راست‌به‌چپ', en: 'RTL E-Commerce Storefront' },
  prism4: { fa: 'پلتفرم تیمی و سیستم طراحی مشترک', en: 'Collaborative Capstone & Design System' },
  shahrava: {
    fa: 'کاوشگر جغرافیایی و مصورسازی داده (PWA)',
    en: 'Geospatial Explorer & Data Visualization (PWA)',
  },
  marto: { fa: 'فروشگاه آنلاین متصل به API', en: 'API-Connected Online Supermarket' },
  'strategic-shop': {
    fa: 'فروشگاه اینترنتی با اعتبارسنجی API',
    en: 'Validated-API RTL Storefront',
  },
  sabzkale: { fa: 'فروشگاه آنلاین با معماری لایه‌ای', en: 'Layered-Architecture Storefront' },
  'atlas-workspace': {
    fa: 'پرتال شرکتی و داشبورد دوزبانه',
    en: 'Bilingual Company Portal & Dashboard',
  },
  'startup-portal': {
    fa: 'پلتفرم خدمات دیجیتال و داشبورد چندنقشی',
    en: 'Digital Services & Multi-Role Portal',
  },
  'beauty-clinic': {
    fa: 'وب‌سایت معرفی خدمات کلینیک (RTL)',
    en: 'Responsive Medical & Aesthetic Clinic Site',
  },
  safirsazan: { fa: 'وب‌سایت چندصفحه‌ای املاک', en: 'Multi-Page Real Estate Portal' },
  'b2b-azad': { fa: 'پلتفرم ارتباط تجاری (B2B)', en: 'B2B Trade Platform Frontend' },
  'armin-portfolio': { fa: 'وب‌سایت پورتفولیوی شخصی دوزبانه', en: 'Bilingual Personal Portfolio' },
  'resume-template': { fa: 'قالب داده-محور رزومه و پورتفولیو', en: 'Data-Driven Resume Template' },
  'nova-calculator': {
    fa: 'ابزار کاربردی محاسبه و تبدیل (PWA)',
    en: 'Responsive Web Calculator & Converter (PWA)',
  },
  'life-flow': {
    fa: 'داشبورد بهره‌وری و مدیریت وظایف شخصی',
    en: 'Personal Productivity & Task Dashboard',
  },
  'sam-portfolio': { fa: 'وب‌سایت پورتفولیوی شخصی', en: 'Responsive Personal Portfolio Website' },
  'molecular-planet': {
    fa: 'تجسم سه‌بعدی WebGL و بینایی ماشین',
    en: '3D WebGL & Hand-Gesture Visualization',
  },
  'neon-air-hockey': { fa: 'بازی مرورگری Canvas 2D', en: '2D Canvas Browser Game' },
  'gleam-game': { fa: 'بازی پازل مرورگری', en: 'Browser Jewel Puzzle Game' },
  'arisa-shop': { fa: 'نمونه رابط فروشگاه آنلاین', en: 'Storefront Frontend Design Reference' },
  kargah: {
    fa: 'بازارگاه دوطرفه خدمات (نمونه آموزشی)',
    en: 'Two-Sided Craft Marketplace (Educational)',
  },
  'business-card': { fa: 'تمرین چیدمان و تایپوگرافی وب', en: 'HTML/CSS Layout Exercise' },
  nasbyar: {
    fa: 'نرم‌افزار دسکتاپ مدیریت بسته ویندوز (Electron)',
    en: 'Windows Desktop Package Manager (Electron)',
  },
  'data-mining': {
    fa: 'تحلیل داده و یادگیری ماشین (Jupyter)',
    en: 'Data Mining & ML Classification Notebooks',
  },
  'computer-simulation': {
    fa: 'مدل‌سازی آماری و شبیه‌سازی مونت‌کارلو',
    en: 'Statistical Modeling & Monte Carlo Simulation',
  },
  'milou-email': {
    fa: 'سرویس پیام‌رسانی ایمیل متنی (Java CLI + ORM)',
    en: 'CLI Email Service (Java, Hibernate & MySQL)',
  },
  todolist: {
    fa: 'سرویس مدیریت پروژه و وظایف (DDD + API + CLI)',
    en: 'Task Manager (DDD, FastAPI & CLI)',
  },
  'url-shortener': {
    fa: 'سرویس بک‌اند کوتاه‌کننده لینک (REST API)',
    en: 'Backend URL Shortener REST Service',
  },
  'cinema-reservation': {
    fa: 'سامانه رزرواسیون و تراکنش هم‌زمان (Django)',
    en: 'Cinema Ticket Booking & Concurrency System',
  },
  'skip-list': { fa: 'ساختمان داده و الگوریتم (++C)', en: 'Probabilistic Data Structure in C++' },
  autocomplete: {
    fa: 'موتور پیشنهاد واژه با درخت Trie (++C)',
    en: 'Frequency-Ranked Trie Autocomplete in C++',
  },
  'rss-reader': {
    fa: 'جمع‌آوری و خواننده خوراک خبر (Java CLI)',
    en: 'Java CLI RSS Feed Aggregator',
  },
}

export function getProjectCategory(project: Project): BilingualCategory {
  return (
    projectCategories[project.id] ?? { fa: 'پروژه ثبت‌شده در کاتالوگ', en: 'Cataloged Project' }
  )
}
