export interface BilingualCopy {
  readonly fa: string
  readonly en: string
}

export interface ResponsibilityGroup {
  readonly category: BilingualCopy
  readonly items: readonly BilingualCopy[]
}

export interface MemberContributionRecord {
  readonly memberId: string
  readonly packageCode: 'A' | 'B' | 'C' | 'D'
  readonly packageTitle: BilingualCopy
  readonly leadershipNote?: BilingualCopy
  readonly studioSummary: BilingualCopy
  readonly focusAreas: readonly BilingualCopy[]
  readonly confirmedResponsibilities: readonly ResponsibilityGroup[]
  readonly verifiedDeliverables: readonly BilingualCopy[]
  readonly unassignedOrUndocumented: readonly BilingualCopy[]
}

export const teamOverviewFacts = {
  teamSummary: {
    fa: 'PRISM4 یک پروژه تیمی چهارنفره در مهندسی فرانت اند است که هر عضو آن مالکیت یک بسته مستقل از محصول (صفحه خانه و سیستم طراحی، بخش اعضا و مسیریابی، پروژه ها و جستجو، و بلاگ و استقرار) را روی یک هسته مشترک تایپ شده پیش می برد.',
    en: 'PRISM4 is a four-engineer frontend capstone organized around four distinct feature packages—Home & Design System, Team & Routing, Projects & Search, and Blog & Delivery—built over one shared TypeScript core.',
  },
  collaborationModel: {
    fa: 'تمامی بخش ها به داده های تایپ شده مشترک در src/shared/data متصل هستند تا بدون واردات مستقیم بین فیچرها، اطلاعات اعضا، پروژه ها و مقاله ها همگام بمانند.',
    en: 'Every feature package reads from one typed shared data layer so member profiles, project links, and authored articles remain synchronized without cross-feature coupling.',
  },
} as const

export const memberContributions: readonly MemberContributionRecord[] = [
  {
    memberId: 'arman-gholamali',
    packageCode: 'A',
    packageTitle: {
      fa: 'پکیج A · صفحه خانه، سیستم طراحی و تم دوگانه',
      en: 'Package A · Home, Design System & Dual Theme',
    },
    studioSummary: {
      fa: 'طراح اولیه تجربه بصری PRISM4 در فیگما و مالک پکیج صفحه خانه، سیستم طراحی مشترک (prism-design)، چیدمان راست به چپ و چپ به راست، و تم دوگانه روشن و تاریک.',
      en: 'Creator of the initial PRISM4 Figma visual direction and owner of Package A: the Home experience, shared design tokens (prism-design), bilingual RTL/LTR layout support, and light/dark themes.',
    },
    focusAreas: [
      { fa: 'طراحی رابط کاربری (Figma)', en: 'Figma UI Design' },
      { fa: 'سیستم طراحی و توکن ها', en: 'Design System & Tokens' },
      { fa: 'صفحه اصلی و نمایش تعاملی', en: 'Home Experience' },
      { fa: 'تم تاریک/روشن و دوزبانه', en: 'Dual Theme & RTL/LTR' },
    ],
    confirmedResponsibilities: [
      {
        category: { fa: 'طراحی UI/UX و هویت بصری', en: 'UI/UX Design & Visual Direction' },
        items: [
          {
            fa: 'طراحی اولیه رابط کاربری و ساختار بخش های صفحه خانه در Figma (ثبت شده در PR #6 و سند معماری).',
            en: 'Created the initial Figma UI design and Home section composition (recorded in PR #6 and architecture decisions).',
          },
          {
            fa: 'تعریف پالت رنگی دوگانه (تاریک و روشن)، تایپوگرافی دوزبانه (Vazirmatn و Geist) و قواعد فاصله گذاری مشترک.',
            en: 'Defined the dual light/dark color system, bilingual typography (Vazirmatn & Geist), and shared spacing tokens.',
          },
        ],
      },
      {
        category: {
          fa: 'پیاده سازی صفحه خانه و سیستم طراحی',
          en: 'Home Page & Shared Design System',
        },
        items: [
          {
            fa: 'پیاده سازی بخش های صفحه اصلی شامل Hero، معرفی، پیش نمایش تیم، پروژه ها، مقالات و فرم تماس در src/features/home.',
            en: 'Built the Home page sections including Hero, About, TeamPreview, ProjectsShowcase, InsightsPreview, and ContactSection in src/features/home.',
          },
          {
            fa: 'ساخت و نگهداری لایه سیستم طراحی در src/shared/prism-design شامل هوک های تم (useTheme)، زبان (useI18n) و کامپوننت های پایه.',
            en: 'Developed the shared prism-design layer in src/shared/prism-design including theme hooks (useTheme), i18n context (useI18n), and UI primitives.',
          },
        ],
      },
      {
        category: { fa: 'تولید محتوای فنی', en: 'Technical Writing' },
        items: [
          {
            fa: 'نگارش ۳ مقاله تخصصی تایپ اسکریپت و React در بلاگ PRISM4 پیرامون حالت های غیرممکن، روتر ایمن از نظر نوع داده و جدول داده جنریک.',
            en: 'Authored 3 TypeScript and React engineering articles on the PRISM4 Blog covering unrepresentable states, type-safe routing, and generic data tables.',
          },
        ],
      },
    ],
    verifiedDeliverables: [
      {
        fa: 'بخش های صفحه اصلی (src/features/home)',
        en: 'Home feature sections (src/features/home)',
      },
      {
        fa: 'سیستم طراحی و دیکشنری های دوزبانه (src/shared/prism-design)',
        en: 'Design tokens, primitives & i18n (src/shared/prism-design)',
      },
      { fa: '۳ مقاله فنی در بلاگ PRISM4', en: '3 published articles in src/shared/data/blog' },
      { fa: '۵ پروژه ثبت شده در کاتالوگ تیمی', en: '5 attributed projects in shared catalog' },
    ],
    unassignedOrUndocumented: [
      {
        fa: 'پیکربندی زیرساخت React Router، صفحات ۴۰۴ و قالب رزومه (واگذار شده به پکیج B).',
        en: 'Core React Router setup, 404 boundaries, and member resume pages (assigned to Package B).',
      },
      {
        fa: 'موتور جستجو و فیلتر URL پروژه ها و زیرساخت تست Vitest (واگذار شده به پکیج C).',
        en: 'Project search/URL filtering engine and Vitest setup (assigned to Package C).',
      },
      {
        fa: 'پیکربندی Docker، جریان CI/CD و استقرار تولید (واگذار شده به پکیج D / ثبت نشده).',
        en: 'Docker configuration, CI/CD workflows, and production hosting (assigned to Package D / not documented).',
      },
    ],
  },
  {
    memberId: 'armin-panahi',
    packageCode: 'B',
    packageTitle: {
      fa: 'پکیج B · لیدر تیم، بخش اعضا، رزومه و مسیریابی',
      en: 'Package B · Team Lead, Team Directory, Resumes & Routing',
    },
    leadershipNote: {
      fa: 'سرپرست تیم و هماهنگ کننده یکپارچه سازی (PR #18)',
      en: 'Team Lead & Integration Coordinator (PR #18)',
    },
    studioSummary: {
      fa: 'لیدر تیم PRISM4 و مالک پکیج B؛ مسئول پیاده سازی بخش اعضا و پروفایل های رزومه، زیرساخت React Router، صفحه ۴۰۴ و یکپارچه سازی طراحی صفحه خانه با معماری مشترک برنامه.',
      en: 'Team Lead of PRISM4 and owner of Package B; responsible for the Team directory, individual member & PDF resume pages, React Router infrastructure, 404 error boundaries, and integrating the Home design into the shared application shell.',
    },
    focusAreas: [
      { fa: 'رهبری و هماهنگی تیم', en: 'Team Leadership' },
      { fa: 'زیرساخت React Router و ۴۰۴', en: 'React Router & 404' },
      { fa: 'صفحات اعضا و رزومه PDF', en: 'Team Profiles & Resumes' },
      { fa: 'یکپارچه سازی و کنترل کیفیت', en: 'Integration & Code Review' },
    ],
    confirmedResponsibilities: [
      {
        category: { fa: 'معماری مسیریابی و شل مشترک', en: 'Routing Infrastructure & Shared Shell' },
        items: [
          {
            fa: 'پیاده سازی درخت مسیر React Router Data Mode در src/app/router و مدیریت مسیرهای ناشناخته (NotFoundPage / RouteErrorPage).',
            en: 'Implemented the React Router Data Mode route tree in src/app/router along with unknown-route 404 and error boundary handling.',
          },
          {
            fa: 'یکپارچه سازی طراحی صفحه اصلی پکیج A روی شل مشترک SiteLayout و هماهنگ سازی تغییر عنوان صفحه، فوکوس هدایت و اسکرول (PR #18).',
            en: 'Integrated the Home visual design onto the shared SiteLayout shell and coordinated document titles, route heading focus, and hash scroll behavior (PR #18).',
          },
        ],
      },
      {
        category: {
          fa: 'بخش اعضا، قراردادهای داده و رزومه ها',
          en: 'Team Feature, Contracts & Resumes',
        },
        items: [
          {
            fa: 'طراحی و توسعه صفحات لیست اعضا (/team) و جزئیات هر عضو (/team/:slug) همراه با لینک دانلود رزومه PDF برای هر چهار نفر.',
            en: 'Built the Team directory (/team) and member profile routes (/team/:slug) with verified PDF resume downloads for all four members.',
          },
          {
            fa: 'تعریف و مستندسازی قراردادهای داده و کارت های مشترک در src/shared/types/content.ts، docs/CONTRACTS.md و کامپوننت MemberCard.',
            en: 'Authored and documented shared data and card contracts in src/shared/types/content.ts, docs/CONTRACTS.md, and the canonical MemberCard.',
          },
        ],
      },
      {
        category: {
          fa: 'تولید محتوای فنی و تست یکپارچه سازی',
          en: 'Technical Articles & Integration Tests',
        },
        items: [
          {
            fa: 'نگارش ۳ مقاله آموزشی در بلاگ PRISM4 درباره رشد برنامه نویس، اصول کوکی/نشست/توکن و یادگیری مهندسی فرانت اند فراتر از فریمورک.',
            en: 'Authored 3 educational articles on the PRISM4 Blog covering developer growth, cookies/sessions/tokens, and frontend engineering beyond frameworks.',
          },
          {
            fa: 'نوشتن تست های یکپارچه سازی مسیرها در SiteLayout.integration.test.tsx و تست های تاریخچه ناوبری.',
            en: 'Wrote route integration tests in SiteLayout.integration.test.tsx and browser history navigation coverage.',
          },
        ],
      },
    ],
    verifiedDeliverables: [
      {
        fa: 'مسیرهای تیم و پروفایل اعضا (src/features/team)',
        en: 'Team & Member routes (src/features/team)',
      },
      {
        fa: 'زیرساخت مسیریابی و خطا (src/app/router)',
        en: 'Router & 404 infrastructure (src/app/router)',
      },
      {
        fa: 'قراردادها و اسناد تصمیمات (docs/CONTRACTS.md, docs/DECISIONS.md)',
        en: 'Contracts & architecture docs (docs/)',
      },
      {
        fa: '۳ مقاله فنی و ۱۴ پروژه ثبت شده در کاتالوگ',
        en: '3 published articles & 14 cataloged projects',
      },
    ],
    unassignedOrUndocumented: [
      {
        fa: 'پیکربندی نهایی استقرار تولید، میزبانی و جریان Docker (واگذار شده به پکیج D).',
        en: 'Production hosting configuration and Docker deployment pipeline (assigned to Package D).',
      },
      {
        fa: 'طراحی اولیه در Figma و سیستم توکن های اولیه صفحه خانه (واگذار شده به پکیج A).',
        en: 'Initial Figma Home mockups and base design system tokens (assigned to Package A).',
      },
      {
        fa: 'موتور فیلتر چندبرچسبی URL در صفحه پروژه ها (واگذار شده به پکیج C).',
        en: 'URL-backed multi-tag/member project filtering engine (assigned to Package C).',
      },
    ],
  },
  {
    memberId: 'sam-ghorbani',
    packageCode: 'C',
    packageTitle: {
      fa: 'پکیج C · پروژه ها، جستجو، فیلتر URL و تست خودکار',
      en: 'Package C · Projects, URL Search/Filters & Vitest QA',
    },
    studioSummary: {
      fa: 'مالک پکیج C؛ مسئول بخش نمایش و جزئیات پروژه ها، موتور جستجو و فیلتر مبتنی بر URL، راه اندازی زیرساخت تست Vitest و بازبینی یکدستی رابط کاربری.',
      en: 'Owner of Package C; responsible for the Projects showcase and detail routes, URL-backed client search and multi-filter architecture, Vitest testing infrastructure, and cross-page UI consistency reviews.',
    },
    focusAreas: [
      { fa: 'کاتالوگ و جزئیات پروژه ها', en: 'Projects Showcase & Details' },
      { fa: 'جستجو و فیلترهای URL', en: 'URL-Backed Search & Filters' },
      { fa: 'زیرساخت تست Vitest', en: 'Vitest Test Infrastructure' },
      { fa: 'بازبینی کد و یکدستی UI', en: 'Code Review & UI Refinement' },
    ],
    confirmedResponsibilities: [
      {
        category: {
          fa: 'بخش پروژه ها و فیلترهای مبتنی بر آدرس',
          en: 'Projects Feature & URL Filtering',
        },
        items: [
          {
            fa: 'پیاده سازی صفحه فهرست پروژه ها (/projects) و صفحات جزئیات هر پروژه (/projects/:id) متصل به داده مشترک.',
            en: 'Implemented the Projects listing (/projects) and individual project detail pages (/projects/:id) backed by shared records.',
          },
          {
            fa: 'طراحی مکانیزم جستجوی سمت کلاینت و فیلتر ترکیبی عضو و برچسب در URL (?q=...&member=...&tag=...) با پشتیبانی از بازخوانی و دکمه بازگشت مرورگر.',
            en: 'Engineered client-side search and composable URL filter parameters (?q=...&member=...&tag=...) preserving reload and Back/Forward history.',
          },
        ],
      },
      {
        category: {
          fa: 'تضمین کیفیت، تست و بازبینی فنی',
          en: 'Quality Assurance, Vitest & Code Review',
        },
        items: [
          {
            fa: 'راه اندازی و هماهنگی ساختار تست Vitest و پوشش تست جستجو، فیلتر و داده پروژه های واقعی از جمله Sam Market.',
            en: 'Established Vitest test infrastructure and verified project catalog, filter, and search test coverage including Sam Market.',
          },
          {
            fa: 'ثبت بازبینی فنی روی PR #18 برای یکپارچه سازی کارت های مشترک پروژه و مقاله و بهبود یکدستی بصری بین صفحات.',
            en: 'Conducted technical code review on PR #18 guiding post-merge card consolidation and cross-page visual consistency.',
          },
        ],
      },
    ],
    verifiedDeliverables: [
      {
        fa: 'صفحات پروژه ها و جزئیات پروژه (src/features/projects)',
        en: 'Projects feature pages (src/features/projects)',
      },
      {
        fa: 'زیرساخت تست Vitest و تست های فیلتر/جستجو',
        en: 'Vitest testing setup & search/filter specs',
      },
      {
        fa: 'پیشنهاد مقاله مستندسازی شده در docs/ARTICLE-IDEAS.md',
        en: 'Documented article proposal in docs/ARTICLE-IDEAS.md',
      },
      { fa: '۱۲ پروژه ثبت شده در کاتالوگ مشترک', en: '12 attributed projects in shared catalog' },
    ],
    unassignedOrUndocumented: [
      {
        fa: 'مقاله منتشرشده در بلاگ: در حال حاضر مقاله منتشرشده ای به نام سام در articles.ts ثبت نشده و تنها پیشنهاد موضوع مقاله فیلتر اعضا در docs/ARTICLE-IDEAS.md مستند است.',
        en: 'Published blog articles: 0 published articles are currently attributed to Sam in articles.ts (a topic proposal on member filtering is documented in docs/ARTICLE-IDEAS.md).',
      },
      {
        fa: 'پالت دستورات اختیاری (Command Palette) در اسناد اولیه به عنوان قابلیت اختیاری ذکر شده اما وضعیت تکمیل مستقل آن تایید نشده است.',
        en: 'Optional Command Palette noted in repository scope docs; no independent published module is verified.',
      },
      {
        fa: 'استقرار تولید و پیکربندی Docker (واگذار شده به پکیج D) و زیرساخت مسیریابی اصلی (واگذار شده به پکیج B).',
        en: 'Production deployment & Docker setup (assigned to Package D) and core router architecture (assigned to Package B).',
      },
    ],
  },
  {
    memberId: 'amirhossein-feizi',
    packageCode: 'D',
    packageTitle: {
      fa: 'پکیج D · بلاگ، داکر، CI و استقرار تولید',
      en: 'Package D · Blog, Docker, CI & Deployment',
    },
    studioSummary: {
      fa: 'مالک پکیج D؛ مسئول پیاده سازی وبلاگ و نمای مطالعه مقالات، پیکربندی گردش کار CI و Docker، استقرار پیش نمایش پروژه و هماهنگی سنجش عملکرد Lighthouse.',
      en: 'Owner of Package D; responsible for the Blog listing and article reading experience, Docker and GitHub CI workflows, preview/production deployment, and Lighthouse performance coordination.',
    },
    focusAreas: [
      { fa: 'بخش وبلاگ و مطالعه مقالات', en: 'Blog & Reading View' },
      { fa: 'گردش کار CI و Docker', en: 'CI & Docker Workflows' },
      { fa: 'استقرار پیش نمایش و تولید', en: 'Deployment & Hosting' },
      { fa: 'هماهنگی سنجش Lighthouse', en: 'Lighthouse Coordination' },
    ],
    confirmedResponsibilities: [
      {
        category: { fa: 'طراحی و توسعه بخش وبلاگ', en: 'Blog Feature & Reading Surface' },
        items: [
          {
            fa: 'پیاده سازی صفحه فهرست مقالات (/blog)، صفحه مطالعه مقاله (/blog/:slug)، بخش پیشنهاد مطالعه مرتبط و پوسته BlogShell.',
            en: 'Built the Blog directory (/blog), article reading view (/blog/:slug), related-reading selection, and BlogShell reading surface.',
          },
          {
            fa: 'پشتیبانی از بارگذاری فونت Vazirmatn، تاریخ شمسی/میلادی دوزبانه و نمایش ایمن نمونه کدها در مقالات.',
            en: 'Integrated bilingual reading typography, Persian/English publication date formatting, and plain-text code examples in articles.',
          },
        ],
      },
      {
        category: { fa: 'استقرار، CI و کارایی', en: 'CI/CD, Deployment & Performance' },
        items: [
          {
            fa: 'پیکربندی و هماهنگی گردش کار CI در .github/workflows/ci.yml، اسکریپت اعتبارسنجی مقالات (validate-blog) و استقرار پیش نمایش PRISM4 روی Vercel.',
            en: 'Coordinated CI verification (.github/workflows/ci.yml), blog validation scripts (validate-blog), Docker readiness, and PRISM4 preview deployment on Vercel.',
          },
          {
            fa: 'هماهنگی سنجش کارایی و تهیه محتوای آموزشی درباره معیارهای واقعی Lighthouse و رفتار مسیرهای SPA هنگام رفرش.',
            en: 'Coordinated Lighthouse performance reviews and authored technical deep-dives on real performance vs. scores and SPA refresh routing.',
          },
        ],
      },
      {
        category: { fa: 'تولید محتوای فنی', en: 'Technical Writing' },
        items: [
          {
            fa: 'نگارش ۳ مقاله فنی در بلاگ PRISM4 پیرامون سنجش سرعت و امتیاز Lighthouse، خطای ۴۰۴ در رفرش مسیرهای SPA و منطق پیشنهاد مطالعه بعدی.',
            en: 'Authored 3 technical articles covering Lighthouse performance evaluation, SPA client-routing 404 behavior on refresh, and related-article selection.',
          },
        ],
      },
    ],
    verifiedDeliverables: [
      {
        fa: 'بخش وبلاگ و مطالعه مقاله (src/features/blog)',
        en: 'Blog feature & reading view (src/features/blog)',
      },
      {
        fa: 'اسکریپت های اعتبارسنجی و تست بلاگ (scripts/validate-blog.mjs, scripts/blog.test.mjs)',
        en: 'Blog validation & test scripts (scripts/)',
      },
      {
        fa: 'گردش کار CI و استقرار پیش نمایش (.github/workflows/ci.yml)',
        en: 'CI workflow & preview deployment (.github/workflows/ci.yml)',
      },
      {
        fa: '۳ مقاله منتشرشده و ۴ پروژه در کاتالوگ تیمی',
        en: '3 published articles & 4 cataloged projects',
      },
    ],
    unassignedOrUndocumented: [
      {
        fa: 'طراحی اولیه صفحه خانه و توکن های سیستم طراحی (واگذار شده به پکیج A).',
        en: 'Initial Home UI concept and base design token architecture (assigned to Package A).',
      },
      {
        fa: 'پیاده سازی صفحات اعضا، قالب رزومه و زیرساخت مرکزی React Router (واگذار شده به پکیج B).',
        en: 'Team member pages, PDF resume integration, and core React Router setup (assigned to Package B).',
      },
      {
        fa: 'لایه جستجو و فیلتر چندگانه پروژه ها (واگذار شده به پکیج C)؛ همچنین خروجی اجرای مستقیم Lighthouse در کانتینر بدون مرورگر فعلی ثبت نشده است.',
        en: 'Projects URL search/filter engine (assigned to Package C); live Lighthouse scores are not claimed from environments lacking Chromium.',
      },
    ],
  },
]

export function contributionForMember(memberId: string): MemberContributionRecord | undefined {
  return memberContributions.find((item) => item.memberId === memberId)
}
