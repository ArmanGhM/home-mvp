import type { Project } from '../types/content'

export interface BilingualText {
  readonly fa: string
  readonly en: string
}

export interface ProjectFeatureItem {
  readonly title: BilingualText
  readonly detail: BilingualText
}

export interface ProjectDossier {
  readonly category: BilingualText
  readonly deliveryStatus: BilingualText
  readonly overview: {
    readonly introduction: BilingualText
    readonly purposeAndNeed: BilingualText
    readonly audienceAndUseCase: BilingualText
    readonly distinctiveHighlight: BilingualText
  }
  readonly visualPresentation: {
    readonly caption: BilingualText
    readonly viewNote: BilingualText
  }
  readonly contributorRoles: Readonly<Record<string, BilingualText>>
  readonly technologiesExplained: Readonly<Record<string, BilingualText>>
  readonly features: readonly ProjectFeatureItem[]
  readonly implementation: {
    readonly architecture: BilingualText
    readonly dataAndRouting: BilingualText
    readonly interfaceAndConstraints: BilingualText
  }
  readonly sourceGapsNote?: BilingualText
}

export const SHARED_TECH_EXPLANATIONS: Readonly<Record<string, BilingualText>> = {
  HTML: {
    fa: 'ساختار معنایی صفحات، فرم‌ها و بخش‌های اصلی محتوا بر پایه نشانه‌گذاری استاندارد.',
    en: 'Semantic page markup structuring headings, forms, landmarks, and primary UI sections.',
  },
  CSS: {
    fa: 'پیاده‌سازی چیدمان واکنش‌گرا، تایپوگرافی، فاصله‌گذاری و استایل اجزای رابط کاربری.',
    en: 'Responsive layout styling, typography scale, spacing rules, and interface surface treatment.',
  },
  JavaScript: {
    fa: 'مدیریت منطق کلاینت، تعاملات کاربر، کنترل رویدادها و پردازش داده‌های رابط.',
    en: 'Client-side application logic, user interaction handlers, and interface state updates.',
  },
  TypeScript: {
    fa: 'تایپ‌گذاری ایستا برای مدل‌های داده، قرارداد کامپوننت‌ها و کاهش خطاهای زمان اجرا.',
    en: 'Static type safety across data contracts, component props, and application selectors.',
  },
  React: {
    fa: 'ساخت رابط کاربری ماژولار بر پایه کامپوننت‌های قابل استفاده مجدد و مدیریت وضعیت.',
    en: 'Component-driven UI composition with reusable stateful views and declarative rendering.',
  },
  Vite: {
    fa: 'ابزار ساخت و محیط توسعه سریع با باندلینگ بهینه دارایی‌ها و خروجی تولیدی.',
    en: 'Fast development server and optimized production asset bundling.',
  },
  'Tailwind CSS': {
    fa: 'کلاس‌های کاربردی برای چیدمان سریع، طراحی واکنش‌گرا و یکپارچگی فاصله‌گذاری.',
    en: 'Utility-first styling for responsive grids, spacing scales, and dual-theme alignment.',
  },
  Zustand: {
    fa: 'مدیریت سبک و متمرکز وضعیت سبد خرید و تعاملات کلاینت در لایه رابط.',
    en: 'Lightweight centralized client state store for shopping cart and session selections.',
  },
  'TanStack Router': {
    fa: 'مسیریابی ساختارمند بین نمای کاتالوگ، دسته‌بندی‌ها و مسیرهای رابط کاربری.',
    en: 'Structured client-side route transitions across catalog categories and storefront views.',
  },
  'React Router': {
    fa: 'مسیریابی سمت کلاینت، همگام‌سازی فیلترهای URL و مدیریت مسیرهای پویا و ۴۰۴.',
    en: 'Client-side routing, URL query parameter sync, dynamic entity routes, and 404 boundaries.',
  },
  'Fuse.js': {
    fa: 'جستجوی تقریبی سمت کلاینت در نام و اطلاعات محصولات بدون نیاز به پرس‌وجوی سرور.',
    en: 'Client-side fuzzy catalog search matching user queries across product titles and attributes.',
  },
  Docker: {
    fa: 'کانتینری‌سازی محیط اجرا و ساخت یکنواخت برنامه برای استقرار تکرارپذیر.',
    en: 'Containerized build and runtime packaging for reproducible deployment environments.',
  },
  'GitHub Actions': {
    fa: 'اجرای خودکار بررسی کیفیت، آزمون‌ها و فرآیند ساخت در مخزن پروژه.',
    en: 'Automated CI verification for linting, test suites, and production build checks.',
  },
  Git: {
    fa: 'کنترل نسخه و مدیریت تاریخچه تغییرات در توسعه پروژه.',
    en: 'Version control workflow tracking iterative commits and feature history.',
  },
  Vitest: {
    fa: 'اجرای آزمون‌های واحد و کامپوننت برای اعتبارسنجی منطق رابط، جستجو و مسیرها.',
    en: 'Automated unit and component testing across routing, selectors, and UI behavior.',
  },
  Playwright: {
    fa: 'آزمون سرتاسری مرورگر برای بررسی جریان‌های تعاملی و نمایش واقعی رابط.',
    en: 'End-to-end browser verification for user flows and rendered UI states.',
  },
  PWA: {
    fa: 'پیکربندی قابلیت‌های وب‌اپلیکیشن پیشرونده برای دسترسی بهتر و تجربه شبه اپلیکیشن.',
    en: 'Progressive Web App capabilities supporting installable and resilient browser usage.',
  },
  'REST API': {
    fa: 'تبادل داده‌های ساختارمند بین رابط کاربری و سرویس‌های بک‌اند در قالب HTTP.',
    en: 'HTTP JSON request/response integration between interface views and backend endpoints.',
  },
  Python: {
    fa: 'زبان اصلی پیاده‌سازی منطق سرور، پردازش داده یا مدل‌سازی علمی پروژه.',
    en: 'Core implementation language for backend services, data processing, or numerical notebooks.',
  },
  FastAPI: {
    fa: 'فریمورک سریع ساخت API در Python با اعتبارسنجی خودکار مدل‌های ورودی و خروجی.',
    en: 'High-performance Python web framework providing typed REST API endpoints and validation.',
  },
  PostgreSQL: {
    fa: 'پایگاه داده رابطه‌ای برای ذخیره پایدار داده‌ها، مدیریت روابط و تراکنش‌ها.',
    en: 'Relational database engine persisting domain entities, schemas, and transactional integrity.',
  },
  Alembic: {
    fa: 'مدیریت نسخه‌بندی و اجرای Migrationهای ساختار پایگاه داده.',
    en: 'Schema migration tool tracking incremental database structural changes.',
  },
}

export function buildFallbackDossier(project: Project): ProjectDossier {
  const hasLive = Boolean(project.links.live)
  const hasRepo = Boolean(project.links.repository)

  return {
    category: {
      fa: 'پروژه ثبت‌شده در کاتالوگ',
      en: 'Cataloged Project',
    },
    deliveryStatus: hasLive
      ? {
          fa: 'نسخه آنلاین و کد منبع در دسترس',
          en: 'Live web deployment & repository verified',
        }
      : hasRepo
        ? {
            fa: 'مخزن کد منبع در دسترس (بدون پیش‌نمایش آنلاین)',
            en: 'Source repository available (no live deployment recorded)',
          }
        : {
            fa: 'رکورد پروژه بدون لینک خارجی ثبت‌شده',
            en: 'Project record without external links recorded',
          },
    overview: {
      introduction: {
        fa: project.summary,
        en: project.summary,
      },
      purposeAndNeed: {
        fa: project.problem,
        en: project.problem,
      },
      audienceAndUseCase: {
        fa: project.solution,
        en: project.solution,
      },
      distinctiveHighlight: {
        fa:
          project.learnings.length > 0
            ? `تمرکز کلیدی این پروژه بر محورهای ${project.learnings.join('، ')} شکل گرفته است.`
            : 'پیاده‌سازی اختصاصی متناسب با نیازهای اصلی تعریف‌شده در رکورد پروژه.',
        en:
          project.learnings.length > 0
            ? `Key documented focus areas span ${project.learnings.join(', ')}.`
            : 'Focused implementation tailored to the project goals recorded in shared data.',
      },
    },
    visualPresentation: {
      caption: project.image
        ? {
            fa: `تصویر ثبت‌شده از رابط پروژه ${project.title}.`,
            en: `Captured preview of ${project.title}.`,
          }
        : {
            fa: `نمای معماری PRISM4 برای ${project.title} (تصویر اسکرین‌شات اختصاصی در مخزن ثبت نشده است).`,
            en: `PRISM4 architectural specimen for ${project.title} (no repository screenshot recorded).`,
          },
      viewNote: project.image
        ? {
            fa: 'نمایش اسکرین‌شات ثبت‌شده در دارایی‌های مخزن همراه با امکان بزرگ‌نمایی.',
            en: 'Displays the repository screenshot asset with inspectable preview.',
          }
        : {
            fa: 'به دلیل نبود تصویر ثابت در مخزن، نمای ساختارمند مهندسی نمایش داده می‌شود.',
            en: 'Structured specimen preview shown because no static screenshot exists in repository assets.',
          },
    },
    contributorRoles: {},
    technologiesExplained: Object.fromEntries(
      project.tags.map((tag) => [
        tag,
        SHARED_TECH_EXPLANATIONS[tag] ?? {
          fa: `به‌کارگیری ${tag} به عنوان بخشی از پشته فنی تاییدشده در پیاده‌سازی ${project.title}.`,
          en: `${tag} verified in the technical stack implementing ${project.title}.`,
        },
      ]),
    ),
    features:
      project.learnings.length > 0
        ? project.learnings.map((item, idx) => ({
            title: {
              fa: `قابلیت ${idx + 1}: ${item}`,
              en: `Capability ${idx + 1}: ${item}`,
            },
            detail: {
              fa: `پیاده‌سازی مستقیم این بخش بر پایه داده‌های ثبت‌شده برای ${project.title}.`,
              en: `Implemented according to the documented scope of ${project.title}.`,
            },
          }))
        : [
            {
              title: { fa: 'هسته عملکرد پروژه', en: 'Core Project Scope' },
              detail: { fa: project.solution, en: project.solution },
            },
          ],
    implementation: {
      architecture: {
        fa: project.solution,
        en: project.solution,
      },
      dataAndRouting: {
        fa: `مبتنی بر پشته ${project.tags.join('، ')} مطابق داده‌های تاییدشده پروژه.`,
        en: `Structured around the verified ${project.tags.join(', ')} stack.`,
      },
      interfaceAndConstraints: {
        fa: project.problem,
        en: project.problem,
      },
    },
  }
}
