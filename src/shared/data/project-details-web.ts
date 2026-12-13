import type { ProjectDossier } from './project-dossier-types'

export const webProjectDossiers: Readonly<Record<string, ProjectDossier>> = {
  'sam-market': {
    category: {
      fa: 'فروشگاه اینترنتی راست‌به‌چپ',
      en: 'RTL E-Commerce Storefront',
    },
    deliveryStatus: {
      fa: 'نسخه آنلاین فعال روی Vercel + مخزن GitHub',
      en: 'Live Vercel deployment & verified GitHub repository',
    },
    overview: {
      introduction: {
        fa: 'سام مارکت یک فروشگاه اینترنتی فارسی در حوزه مواد غذایی است که در هفته هفتم دوره مهندسی فرانت‌اند با تمرکز بر مرور سریع کاتالوگ، دسته‌بندی کالاها و مدیریت دقیق سبد خرید ساخته شده است.',
        en: 'Sam Market is a Persian RTL online grocery storefront built to deliver fast catalog browsing, category navigation, and responsive cart state management in React and TypeScript.',
      },
      purposeAndNeed: {
        fa: 'در فروشگاه‌های اینترنتی فارسی، یافتن سریع اقلام روزمره میان ده‌ها محصول، فیلتر دسته‌بندی‌ها و حفظ وضعیت سبد خرید در چیدمان راست‌به‌چپ بدون افت سرعت نیازمند ساختار داده‌ای و مسیریابی منظم است.',
        en: 'Shoppers navigating RTL grocery catalogs need instant search, clear category grouping, and reliable shopping cart persistence across routes without jarring layout shifts or stale state.',
      },
      audienceAndUseCase: {
        fa: 'طراحی‌شده برای کاربران فارسی‌زبان در خرید روزمره آنلاین و نمایش توانایی پیاده‌سازی معماری فروشگاهی ماژولار، جستجوی سمت کلاینت و استقرار کانتینری.',
        en: 'Built for everyday Persian grocery shoppers and as a verified engineering demonstration of modular React storefront state, client-side search, and containerized delivery.',
      },
      distinctiveHighlight: {
        fa: 'هم‌زمانی مدیریت متمرکز سبد خرید با Zustand، جستجوی تقریبی فوری Fuse.js، مسیریابی با TanStack Router و آماده بودن Dockerfile برای اجرای تکرارپذیر کانتینری.',
        en: 'Pairs centralized Zustand cart state, instant Fuse.js fuzzy product search, typed TanStack Router navigation, and Docker packaging for reproducible deployment.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'نمای واقعی صفحه فروشگاه سام مارکت در حالت راست‌به‌چپ با نمایش دسته‌بندی‌های مواد غذایی، نوار جستجو و کارت‌های محصول.',
        en: 'Captured storefront screenshot of Sam Market in RTL layout displaying grocery categories, search controls, and product cards.',
      },
      viewNote: {
        fa: 'تصویر ثبت‌شده از نسخه دسکتاپ وب‌سایت؛ امکان مشاهده تمام‌صفحه برای بررسی جزئیات رابط وجود دارد.',
        en: 'Repository desktop viewport capture; expand the lightbox preview to inspect layout hierarchy and typography.',
      },
    },
    contributorRoles: {
      'sam-ghorbani': {
        fa: 'طراحی و پیاده‌سازی کامل فرانت‌اند فروشگاه، معماری وضعیت سبد خرید، اتصال جستجوی کاتالوگ، تنظیم مسیرهای TanStack Router و استقرار کانتینری پروژه.',
        en: 'Sole developer responsible for React/TypeScript storefront architecture, Zustand cart logic, Fuse.js catalog search integration, TanStack Router configuration, and Docker/Vercel delivery.',
      },
    },
    technologiesExplained: {
      React: {
        fa: 'ساخت کامپوننت‌های کاتالوگ، کارت محصول، پیش‌نمایش دسته‌بندی‌ها و کشوی سبد خرید.',
        en: 'Powers reusable catalog cards, category shelves, and interactive shopping cart views.',
      },
      TypeScript: {
        fa: 'تعریف تایپ دقیق مدل محصولات، دسته‌بندی‌ها و اکشن‌های سبد خرید برای جلوگیری از خطای داده.',
        en: 'Enforces strict types across product models, category selectors, and cart store actions.',
      },
      Zustand: {
        fa: 'مدیریت سبک و واکنش‌پذیر اقلام سبد خرید، تغییر تعداد و محاسبه جمع سفارش در کل برنامه.',
        en: 'Manages reactive shopping cart items, quantity increments, and order totals across pages.',
      },
      'TanStack Router': {
        fa: 'مسیریابی ساختارمند میان صفحه خانه فروشگاه، بخش دسته‌بندی‌ها و نمای محصولات.',
        en: 'Provides structured client-side navigation between storefront home, category shelves, and product routes.',
      },
      'Fuse.js': {
        fa: 'جستجوی تقریبی آنی در نام و عنوان محصولات بدون وابستگی به درخواست‌های مکرر سرور.',
        en: 'Delivers instant client-side fuzzy matching on grocery item titles and keywords.',
      },
      Vite: {
        fa: 'توسعه سریع با بارگذاری فوری ماژول‌ها و باندل بهینه خروجی نهایی برای Vercel.',
        en: 'Fast dev bundling and optimized production asset compilation for Vercel hosting.',
      },
      Docker: {
        fa: 'تعریف کانتینر مستقل برای اجرای هم‌سان پروژه در محیط‌های لوکال و استقرار.',
        en: 'Packages the built application in a reproducible container image.',
      },
      HTML: {
        fa: 'شالوده معنایی راست‌به‌چپ (`dir="rtl"`) برای دسترسی‌پذیری فرم‌ها و بخش‌های فروشگاهی.',
        en: 'Semantic RTL document structure supporting accessible shopping navigation and lists.',
      },
      CSS: {
        fa: 'استایل‌دهی اختصاصی کارت‌های محصول، سلسله‌مراتب تایپوگرافی فارسی و چیدمان واکنش‌گرا.',
        en: 'Custom responsive styling tuned for Persian typography, pricing clarity, and product cards.',
      },
      JavaScript: {
        fa: 'زیربنای منطق تعاملی مرورگر و پردازش رویدادهای جستجو و فیلتر.',
        en: 'Core browser scripting supporting search interactions and store updates.',
      },
      Git: {
        fa: 'مدیریت تاریخچه توسعه تدریجی در مخزن `tdd-shop`.',
        en: 'Tracks incremental implementation commits inside the `tdd-shop` repository.',
      },
    },
    features: [
      {
        title: { fa: 'جستجوی تقریبی کاتالوگ مواد غذایی', en: 'Fuzzy Grocery Catalog Search' },
        detail: {
          fa: 'کاربران با تایپ بخشی از نام کالا به کمک Fuse.js نتایج مرتبط را به‌سرعت مشاهده و انتخاب می‌کنند.',
          en: 'Powered by Fuse.js so shoppers locate matching grocery items rapidly even on partial terms.',
        },
      },
      {
        title: { fa: 'مرور دسته‌بندی‌شده کالاها در چیدمان RTL', en: 'RTL Category Browsing' },
        detail: {
          fa: 'ساختار صفحه و ناوبری به‌صورت راست‌به‌چپ برای حرکت میان گروه‌های کالایی تنظیم شده است.',
          en: 'Storefront hierarchy and TanStack Router paths organize inventory cleanly for right-to-left reading.',
        },
      },
      {
        title: { fa: 'مدیریت پویا و متمرکز سبد خرید', en: 'Reactive Shopping Cart Management' },
        detail: {
          fa: 'افزودن محصول، تغییر تعداد، حذف کالا و مشاهده جمع کل در store مبتنی بر Zustand همگام می‌شود.',
          en: 'Zustand store tracks line items, quantity adjustments, removals, and live subtotal updates.',
        },
      },
      {
        title: { fa: 'بسته‌بندی و انتشار کانتینری', en: 'Containerized Deployment Workflow' },
        detail: {
          fa: 'پیکربندی Vite همراه با Dockerfile امکان اجرای یکسان روی کانتینر و سرویس Vercel را فراهم می‌کند.',
          en: 'Combines Vite production output with Docker packaging and live Vercel deployment.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'جداسازی واضح کامپوننت‌های نمایشی از store مدیریت وضعیت سبد خرید و داده‌های کاتالوگ، توسعه تدریجی قابلیت‌ها را در ساختار پروژه ساده کرده است.',
        en: 'Separates presentational catalog components from Zustand cart state and route configuration.',
      },
      dataAndRouting: {
        fa: 'استفاده از TanStack Router برای گذار بین مسیرها و همگام‌سازی نمای کاتالوگ با جستجوی Fuse.js در سمت کلاینت.',
        en: 'TanStack Router coordinates storefront navigation while Fuse.js handles instant in-memory search.',
      },
      interfaceAndConstraints: {
        fa: 'متمرکز بر تجربه فارسی راست‌به‌چپ؛ پیاده‌سازی سمت کلاینت است و درگاه پرداخت واقعی یا حساب کاربری سمت سرور در مخزن تعریف نشده است.',
        en: 'Focused on RTL Persian shopping UX; runs as a frontend application without external server checkout or payment gateways.',
      },
    },
  },
  prism4: {
    category: {
      fa: 'پلتفرم تیمی و سیستم طراحی مشترک',
      en: 'Collaborative Capstone & Design System',
    },
    deliveryStatus: {
      fa: 'مخزن فعال تیمی روی GitHub (چهار پکیج یکپارچه)',
      en: 'Active multi-package team repository on GitHub',
    },
    overview: {
      introduction: {
        fa: 'PRISM4 پورتفولیوی مشترک و پروژه پایانی چهار مهندس فرانت‌اند است که بخش‌های خانه، معرفی اعضا و رزومه‌ها، کاتالوگ پروژه‌ها و وبلاگ فنی را روی یک هسته مشترک تایپ‌شده گرد هم می‌آورد.',
        en: 'PRISM4 is our four-engineer frontend capstone uniting a cohesive Home experience, team & PDF resumes, 32-project catalog with URL filters, and technical blog atop one typed core.',
      },
      purposeAndNeed: {
        fa: 'توسعه هم‌زمان چهار بخش مستقل توسط چهار برنامه‌نویس بدون تداخل کد، نیازمند قراردادهای تایپ‌شده، تفکیک صریح مالکیت پکیج‌ها، شل مشترک و داده واحد برای رفرنس‌دهی بین اعضا، پروژه‌ها و مقالات است.',
        en: 'Coordinating four parallel feature teams required strict shared data contracts, zero cross-feature imports, one accessible layout shell, and consistent RTL/LTR dual-theme design tokens.',
      },
      audienceAndUseCase: {
        fa: 'مرجع اصلی ارزیابی فنی تیم PRISM4 توسط کارفرمایان و منتورها برای بررسی هم‌زمان نمونه کارهای فردی، مشارکت تیمی، رزومه PDF و نوشتار فنی.',
        en: 'Serves hiring teams, technical reviewers, and capstone mentors inspecting team collaboration, individual engineering artifacts, PDF resumes, and authored technical articles.',
      },
      distinctiveHighlight: {
        fa: 'معماری چهارپکیجی (A تا D) با دوزبانه‌سازی کامل فارسی/انگلیسی، تم روشن و تاریک، sandbox اجرای کد در بلاگ، فیلترهای ترکیبی URL در پروژه‌ها و پوشش آزمون خودکار.',
        en: 'Strict four-package ownership (Packages A–D), full Persian RTL / English LTR parity, dual themes, sandboxed blog playgrounds, URL-backed filters, and automated Vitest + CI verification.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'تصویر ثبت‌شده از صفحه اصلی پورتفولیوی PRISM4 در چیدمان دوزبانه و هویت بصری منشوری تیم.',
        en: 'Captured Home page screenshot showcasing PRISM4’s prismatic visual identity and team stage.',
      },
      viewNote: {
        fa: 'شما هم‌اکنون داخل نسخه جاری همین وب‌اپلیکیشن قرار دارید و می‌توانید همه صفحات را مستقیم کاوش کنید.',
        en: 'You are actively browsing this application; inspect the Home, Team, Projects, and Blog routes live.',
      },
    },
    contributorRoles: {
      'arman-gholamali': {
        fa: 'مالک پکیج A: طراحی اولیه در Figma، پیاده سازی صفحه خانه، سیستم طراحی (prism-design)، چیدمان مشترک و تم دوگانه.',
        en: 'Package A owner: initial Figma UI direction, Home page sections, prism-design token system, dual theme, and RTL/LTR craft.',
      },
      'armin-panahi': {
        fa: 'لیدر تیم و مالک پکیج B: بخش اعضا و رزومه‌های PDF، زیرساخت React Router Data Mode، مسیرهای ۴۰۴ و هماهنگی یکپارچه‌سازی (PR #18).',
        en: 'Team Lead & Package B owner: Team directory, member resume pages, React Router Data Mode infrastructure, 404 boundaries, and cross-package integration.',
      },
      'sam-ghorbani': {
        fa: 'مالک پکیج C: صفحه کاتالوگ و جزئیات پروژه‌ها، موتور جستجو و فیلترهای URL، راه‌اندازی Vitest و بازبینی یکپارچگی UI.',
        en: 'Package C owner: Projects directory & detail pages, URL-backed search/filter architecture, Vitest setup, and PR UI reviews.',
      },
      'amirhossein-feizi': {
        fa: 'مالک پکیج D: بخش وبلاگ و نمای مطالعه مقالات، پیکربندی Docker و گردش کار CI، استقرار پیش‌نمایش و هماهنگی سنجش Lighthouse.',
        en: 'Package D owner: Blog listing & article reading views, Docker & GitHub Actions CI workflows, preview hosting, and Lighthouse performance coordination.',
      },
    },
    technologiesExplained: {
      React: {
        fa: 'رندر کامپوننتی تمام فیچرها، کشوهای فیلتر، اسلایدر هیرو و ویجت‌های تعاملی.',
        en: 'Drives UI rendering across Home sections, interactive explorers, playgrounds, and shared layouts.',
      },
      TypeScript: {
        fa: 'تضمین صحت قراردادهای داده مشترک (`Member`, `Project`, `Article`) و جلوگیری از وضعیت‌های ناممکن با `strict: true`.',
        en: 'Strict TypeScript enforces shared domain contracts (`Member`, `Project`, `Article`) across packages.',
      },
      Vite: {
        fa: 'ساخت سریع برنامه با تقسیم‌بندی کد Rolldown برای چانک‌های React، Router، Motion و داده‌های بلاگ.',
        en: 'Builds production bundles with Rolldown vendor/content code-splitting and asset preloading.',
      },
      'React Router': {
        fa: 'مدیریت مسیرهای Data Mode شامل `/team/:slug`، `/projects/:id`، `/blog/:slug` و بازیابی وضعیت فیلتر در URL.',
        en: 'Manages Data Mode routing, history entries for URL filters, route focus management, and 404 boundaries.',
      },
      CSS: {
        fa: 'استفاده ترکیبی از CSS Modules برای ایزولاسیون فیچرها و متغیرهای معنایی در `tokens.css` و `prism.css`.',
        en: 'Scoped CSS Modules per feature paired with semantic CSS variables and logical RTL/LTR rules.',
      },
      Vitest: {
        fa: 'تست خودکار فیلتر پروژه‌ها، یکپارچگی مسیرهای SiteLayout، بلاگ و هویت‌های مشترک در محیط jsdom.',
        en: 'Runs automated unit, component, and real-route integration suites across packages.',
      },
      Playwright: {
        fa: 'تعریف‌شده در پشته کیفیت تیم برای پوشش مرورگری و بررسی جریان‌های تعاملی.',
        en: 'Included in the team’s verification stack for browser-level scenario checks.',
      },
      Docker: {
        fa: 'آماده‌سازی کانتینر استقرار تحت مالکیت پکیج D برای اجرای هماهنگ در محیط سرور.',
        en: 'Container runtime blueprint coordinated under Package D for consistent production hosting.',
      },
      'GitHub Actions': {
        fa: 'اجرای خودکار Prettier، ESLint، TypeScript، تست‌های Vitest/Blog و بیلد تولیدی روی PRها.',
        en: 'CI workflow validating formatting, zero-warning lint, typecheck, test suites, and builds.',
      },
    },
    features: [
      {
        title: {
          fa: 'سیستم طراحی دوزبانه با تم تاریک و روشن',
          en: 'Bilingual RTL/LTR & Dual-Theme Design System',
        },
        detail: {
          fa: 'تغییر فوری زبان (فارسی/انگلیسی) و تم با ماندگاری در `localStorage` و چیدمان منطقی CSS.',
          en: 'Seamless locale and dark/light theme toggling persisted safely with logical RTL/LTR styling.',
        },
      },
      {
        title: {
          fa: 'پرونده اعضا، مشارکت‌ها و رزومه PDF',
          en: 'Verified Team Dossiers & PDF Resumes',
        },
        detail: {
          fa: 'کاوشگر تعاملی مشارکت پکیج‌ها، پروفایل اختصاصی هر عضو و لینک دانلود مستقیم فایل PDF واقعی.',
          en: 'Interactive package-ownership explorer, member timelines, and verified downloadable PDF resumes.',
        },
      },
      {
        title: {
          fa: 'فیلترهای ترکیبی قابل اشتراک در URL',
          en: 'Composable Shareable URL Project Filters',
        },
        detail: {
          fa: 'جستجو، انتخاب عضو و چند برچسب فناوری هم‌زمان در query string ذخیره شده و با رفرش یا Back بازیابی می‌شوند.',
          en: 'Search query, delivery type, member, and multi-tag filters sync cleanly with browser history.',
        },
      },
      {
        title: {
          fa: 'وبلاگ فنی با زمین بازی ایزوله‌شده کد',
          en: 'Technical Blog with Sandboxed Code Playground',
        },
        detail: {
          fa: 'مقالات تخصصی اعضا همراه با فهرست مطالب چسبان و اجرای آزمایشی کد در iframe ایزوله.',
          en: 'Engineering articles with structured sections, sticky table of contents, and sandboxed runnable code blocks.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'قاعده مرزبندی سخت‌گیرانه: لایه `shared` هیچ‌گاه از `features` یا `app` ایمپورت نمی‌کند و فیچرها تنها از طریق داده و کامپوننت‌های مشترک با هم ارتباط دارند.',
        en: 'Strict dependency boundaries: `shared` stays independent of `features` and `app`, avoiding cross-feature imports.',
      },
      dataAndRouting: {
        fa: 'تمامی داده‌های اعضا، پروژه‌ها و مقالات از یک منبع تایپ‌شده واحد خوانده می‌شوند و در `SiteLayout` فوکوس هدایت و عنوان صفحه مدیریت می‌گردد.',
        en: 'Single typed shared data source drives selectors, related links, document titles, and route heading focus.',
      },
      interfaceAndConstraints: {
        fa: 'لینک نسخه آنلاین مستقل برای کل مخزن PRISM4 در رکورد `projects.ts` ثبت نشده و بخش جزئیات با رعایت مالکیت پکیج‌ها مستند شده است.',
        en: 'No external production host URL is recorded in `projects.ts` for PRISM4 itself; repository source link is provided.',
      },
    },
    sourceGapsNote: {
      fa: 'لینک دمو آنلاین خارجی در رکورد `prism4` ثبت نشده است؛ کد منبع کامل روی GitHub در دسترس قرار دارد.',
      en: 'No standalone external live URL is stored on the `prism4` entry because this application itself hosts the project.',
    },
  },
  shahrava: {
    category: {
      fa: 'کاوشگر جغرافیایی و مصورسازی داده (PWA)',
      en: 'Geospatial Explorer & Data Visualization (PWA)',
    },
    deliveryStatus: {
      fa: 'نسخه آنلاین فعال روی Vercel + مخزن GitHub',
      en: 'Live Vercel app & verified GitHub repository',
    },
    overview: {
      introduction: {
        fa: 'شهرآوا (Shahrava) یک اپلیکیشن وب دوزبانه برای کاوش شهرهای جهان است که نقشه تعاملی جغرافیایی را با داده‌های لحظه‌ای آب‌وهوا و نمودارهای تحلیلی در یک رابط مدرن ترکیب می‌کند.',
        en: 'Shahrava is a bilingual world city explorer pairing interactive geographical maps with live weather data and analytical charts in one responsive web interface.',
      },
      purposeAndNeed: {
        fa: 'بررسی هم‌زمان موقعیت مکانی شهرها، وضعیت جوی و روند داده‌های اقلیمی معمولا بین ابزارهای جداگانه پراکنده است؛ شهرآوا این اطلاعات را در یک صفحه منسجم و دوزبانه ارائه می‌دهد.',
        en: 'Geospatial location context and weather analytics often live in separate tools; Shahrava integrates interactive maps and data visualizations into a single bilingual interface.',
      },
      audienceAndUseCase: {
        fa: 'مناسب برای مسافران، پژوهشگران شهری و علاقه‌مندان به جغرافیا و مصورسازی داده برای مقایسه سریع شاخص‌های شهری و آب‌وهوا.',
        en: 'Designed for travelers, geography enthusiasts, and users inspecting city maps alongside environmental metrics.',
      },
      distinctiveHighlight: {
        fa: 'یکپارچه‌سازی هم‌زمان موتورهای نقشه Leaflet و MapLibre با نمودارهای D3.js و پشتیبانی از قابلیت PWA در دو زبان فارسی و انگلیسی.',
        en: 'Combines Leaflet and MapLibre mapping engines alongside custom D3.js visualizations and Progressive Web App support in Persian and English.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'نمای واقعی رابط شهرآوا با نمایش نقشه، پنل اطلاعات شهر و نمودارهای داده‌ای.',
        en: 'Captured screenshot of Shahrava showing the interactive map canvas, city information pane, and visual metrics.',
      },
      viewNote: {
        fa: 'تصویر ثبت‌شده از نسخه وب آنلاین؛ برای تجربه تعاملی نقشه می‌توانید وارد نسخه آنلاین شوید.',
        en: 'Desktop screenshot from repository records; open the live Vercel app to pan, zoom, and switch cities.',
      },
    },
    contributorRoles: {
      'arman-gholamali': {
        fa: 'طراح و توسعه‌دهنده کامل پروژه؛ پیاده‌سازی نقشه‌های Leaflet و MapLibre، نمودارهای D3.js، اتصال APIهای عمومی، چیدمان دوزبانه و پیکربندی PWA.',
        en: 'Creator responsible for interactive Leaflet/MapLibre integration, D3.js chart modules, public API data fetching, bilingual RTL/LTR layout, and PWA setup.',
      },
    },
    technologiesExplained: {
      TypeScript: {
        fa: 'مدل‌سازی ایمن پاسخ‌های API شهرها، مختصات جغرافیایی و پارامترهای نمودار.',
        en: 'Types geographic coordinates, weather API payloads, and chart series safely.',
      },
      JavaScript: {
        fa: 'منطق تعاملات نقشه، مدیریت رویدادهای جستجوی شهر و به‌روزرسانی لایه‌ها.',
        en: 'Handles interactive map events, city selection state, and layer updates.',
      },
      Vite: {
        fa: 'ابزار ساخت سریع ماژول‌های سنگین نقشه و مصورسازی با بهینه‌سازی خروجی.',
        en: 'Bundles mapping libraries and visualization modules cleanly for fast browser startup.',
      },
      'Tailwind CSS': {
        fa: 'طراحی واکنش‌گرا، فاصله‌گذاری منطقی برای دوزبانه‌سازی و پانل‌های اطلاعاتی شفاف.',
        en: 'Provides responsive panel grids, dark/light surfaces, and RTL/LTR spacing utilities.',
      },
      'D3.js': {
        fa: 'رسم نمودارهای تحلیلی سفارشی برای نمایش روند دما و داده‌های آماری شهرها.',
        en: 'Builds data-driven SVG charts visualizing city climate trends and numerical metrics.',
      },
      Leaflet: {
        fa: 'رندر نقشه تعاملی سبک با نشانگرها، زوم و جا‌به‌جایی سریع بین شهرها.',
        en: 'Delivers fast, interactive slippy maps with markers and viewport pan/zoom controls.',
      },
      MapLibre: {
        fa: 'ارائه نمای نقشه برداری مدرن با کیفیت بالای رندر برای لایه‌های جغرافیایی.',
        en: 'Supports smooth vector map rendering for high-clarity geographic views.',
      },
      PWA: {
        fa: 'امکان نصب اپلیکیشن روی دستگاه و تجربه کاربری پایدار در وب موبایل و دسکتاپ.',
        en: 'Enables app-like installability and resilient caching behavior.',
      },
    },
    features: [
      {
        title: {
          fa: 'نقشه تعاملی جغرافیایی با دو لایه Leaflet و MapLibre',
          en: 'Interactive Leaflet & MapLibre Map Views',
        },
        detail: {
          fa: 'کاوش موقعیت مکانی شهرهای جهان با زوم نرم و نمایش نشانگرهای جغرافیایی.',
          en: 'Explore world city coordinates with responsive map controls and clear spatial markers.',
        },
      },
      {
        title: { fa: 'نمودارهای تحلیلی مبتنی بر D3.js', en: 'Custom D3.js Data Visualizations' },
        detail: {
          fa: 'تبدیل داده‌های خام آب‌وهوا و شهری به گراف‌های خوانا و قابل مقایسه.',
          en: 'Transforms fetched weather and city indicators into clear visual charts.',
        },
      },
      {
        title: { fa: 'رابط کاربری دوزبانه فارسی و انگلیسی', en: 'Bilingual RTL & LTR Interface' },
        detail: {
          fa: 'امکان مشاهده اطلاعات شهرها در هر دو جهت راست‌به‌چپ و چپ‌به‌راست.',
          en: 'Adapts interface copy, layout alignment, and metrics across Persian and English.',
        },
      },
      {
        title: { fa: 'ساختار پیشرونده PWA', en: 'Progressive Web App Ready' },
        detail: {
          fa: 'بهینه‌سازی‌شده برای نمایش سریع و دسترسی روان در صفحه‌نمایش‌های مختلف.',
          en: 'Packaged as an installable PWA for seamless desktop and mobile sessions.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'تفکیک لایه دریافت داده از APIهای عمومی، ماژول‌های مصورسازی D3 و لایه نمایش نقشه جهت کنترل بهتر وابستگی‌ها.',
        en: 'Separates public API data fetching from mapping layers and D3 chart rendering.',
      },
      dataAndRouting: {
        fa: 'اتصال مستقیم فرانت‌اند به APIهای عمومی اطلاعات جغرافیایی و آب‌وهوا با مدیریت خطا و بارگذاری.',
        en: 'Queries public weather and geographic APIs client-side with structured loading and response handling.',
      },
      interfaceAndConstraints: {
        fa: 'تاییدشده به عنوان اپلیکیشن دوزبانه واکنش‌گرا؛ نمایش داده‌های لحظه‌ای به در دسترس بودن APIهای عمومی متصل وابسته است.',
        en: 'Live weather metrics rely on external public API availability at runtime.',
      },
    },
  },
  marto: {
    category: {
      fa: 'فروشگاه آنلاین متصل به API',
      en: 'API-Connected Online Supermarket',
    },
    deliveryStatus: {
      fa: 'نسخه آنلاین فعال روی Vercel + مخزن GitHub',
      en: 'Live Vercel deployment & verified GitHub repository',
    },
    overview: {
      introduction: {
        fa: 'سوپرمارکت MARTO یک فروشگاه وب راست‌به‌چپ است که با اتصال مستقیم کاتالوگ به API، امکانات جستجوی سریع، نشانه‌گذاری علاقه‌مندی‌ها و مدیریت سبد خرید را با استقرار خودکار ترکیب می‌کند.',
        en: 'MARTO Supermarket is a Persian RTL online store connecting live API product catalogs with search, favorites bookmarking, shopping cart state, and automated Docker/Vercel delivery.',
      },
      purposeAndNeed: {
        fa: 'فروشگاه‌های متصل به API باید ضمن واکشی کاتالوگ از سرور، وضعیت مسیر، سبد خرید و لیست علاقه‌مندی کاربر را پایدار نگه دارند و فرایند انتشار خودکار داشته باشند.',
        en: 'Stores consuming remote product APIs must coordinate asynchronous data fetching with persistent route transitions, user favorites, and reliable automated deployment.',
      },
      audienceAndUseCase: {
        fa: 'مشتریان فروشگاه‌های خواربار و محصولات خشک که به مرور سریع، ذخیره محصولات منتخب و افزودن آنی به سبد خرید نیاز دارند.',
        en: 'Online shoppers browsing dry goods and groceries who want fast search, quick favorite bookmarking, and smooth cart updates.',
      },
      distinctiveHighlight: {
        fa: 'همگرایی مدیریت علاقه‌مندی‌ها و سبد خرید در Zustand با جریان CI/CD خودکار از طریق GitHub Actions و کانتینر Docker.',
        en: 'Combines Zustand favorites and cart management with automated CI/CD via GitHub Actions and Docker packaging.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'نمای اصلی فروشگاه MARTO در چیدمان فارسی با نمایش کالاها و دسترسی سریع به سبد خرید و جستجو.',
        en: 'Screenshot of the MARTO storefront displaying RTL product listings, search, and cart access.',
      },
      viewNote: {
        fa: 'تصویر ثبت‌شده از محیط استقرار Vercel؛ نسخه زنده قابل بررسی است.',
        en: 'Captured from live deployment; interactive catalog and cart can be inspected via the live link.',
      },
    },
    contributorRoles: {
      'amirhossein-feizi': {
        fa: 'توسعه‌دهنده کامل پروژه؛ اتصال کاتالوگ به API، پیاده‌سازی Zustand و Fuse.js، تنظیم مسیرهای TanStack Router، Docker و جریان GitHub Actions.',
        en: 'Sole author implementing the React/TypeScript storefront, API integration, Zustand cart/favorites store, Fuse.js search, TanStack Router, and Docker/GitHub Actions deployment.',
      },
    },
    technologiesExplained: {
      React: {
        fa: 'پیاده‌سازی صفحه فروشگاه، کارت محصولات، بخش علاقه‌مندی‌ها و کنترل‌های سبد خرید.',
        en: 'Builds catalog grids, interactive product cards, favorites toggles, and cart drawers.',
      },
      TypeScript: {
        fa: 'کنترل تایپ داده‌های دریافتی از API محصولات و وضعیت store در کل رابط کاربری.',
        en: 'Types external API product shapes and storefront state actions reliably.',
      },
      Vite: {
        fa: 'باندلینگ سریع فرانت‌اند و بهینه‌سازی دارایی‌ها برای محیط Vercel.',
        en: 'Provides rapid local development and lean production builds.',
      },
      Zustand: {
        fa: 'نگهداری یکپارچه وضعیت سبد خرید و لیست کالاهای مورد علاقه کاربر.',
        en: 'Centralizes shopping cart and favorite products state across routes.',
      },
      'Fuse.js': {
        fa: 'فیلتر و جستجوی سریع محصولات دریافت‌شده بر اساس عنوان و کلیدواژه.',
        en: 'Powers fuzzy client-side filtering across fetched inventory titles.',
      },
      'TanStack Router': {
        fa: 'مدیریت گذار بین صفحات فروشگاه با حفظ وضعیت خرید و علاقه‌مندی‌ها.',
        en: 'Handles route navigation across storefront sections while preserving state.',
      },
      Docker: {
        fa: 'بسته‌بندی محیط اجرا برای ساخت یکپارچه و قابل انتقال.',
        en: 'Provides containerized build packaging for consistent deployments.',
      },
      'GitHub Actions': {
        fa: 'اتوماسیون بررسی و فرایند انتشار هنگام به‌روزرسانی مخزن `dry-shop`.',
        en: 'Automates build and deployment checks on repository updates.',
      },
    },
    features: [
      {
        title: { fa: 'کاتالوگ محصولات متصل به API', en: 'API-Backed Product Catalog' },
        detail: {
          fa: 'دریافت فهرست کالاها از سرویس وب و نمایش ساختارمند در صفحات دسته‌بندی.',
          en: 'Fetches real product inventory from API endpoints into structured storefront grids.',
        },
      },
      {
        title: {
          fa: 'مدیریت لیست علاقه‌مندی‌ها و سبد خرید',
          en: 'Favorites & Shopping Cart Store',
        },
        detail: {
          fa: 'کاربران می‌توانند محصولات را نشانه‌گذاری کرده و سبد خرید خود را با Zustand مدیریت کنند.',
          en: 'Allows bookmarking favorite products and modifying cart quantities via Zustand.',
        },
      },
      {
        title: { fa: 'جستجوی هوشمند محصولات', en: 'Client-Side Fuzzy Product Search' },
        detail: {
          fa: 'جستجوی تقریبی با Fuse.js برای یافتن سریع کالاها در کاتالوگ راست‌به‌چپ.',
          en: 'Instant fuzzy matching with Fuse.js tailored for RTL catalog browsing.',
        },
      },
      {
        title: { fa: 'جریان انتشار خودکار Docker و Vercel', en: 'Automated Docker & CI Delivery' },
        detail: {
          fa: 'پیکربندی GitHub Actions همراه با کانتینر Docker و انتشار مستقیم روی Vercel.',
          en: 'Includes Dockerfile, GitHub Actions workflow, and live Vercel deployment.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'ترکیب کامپوننت‌های React با store متمرکز Zustand برای تفکیک وضعیت سبد و علاقه‌مندی‌ها از لایه نمایش.',
        en: 'Combines React UI components with dedicated Zustand slices for cart and bookmarks.',
      },
      dataAndRouting: {
        fa: 'واکشی کاتالوگ از API همراه با ناوبری TanStack Router برای حفظ مداوم وضعیت خرید.',
        en: 'Coordinates API data hydration alongside TanStack Router view transitions.',
      },
      interfaceAndConstraints: {
        fa: 'پروژه با تمرکز بر نمایش راست‌به‌چپ طراحی شده و پرداخت یا ثبت سفارش واقعی سمت سرور ندارد.',
        en: 'Designed as an RTL frontend storefront without live server payment processing.',
      },
    },
  },
  'strategic-shop': {
    category: {
      fa: 'فروشگاه اینترنتی با اعتبارسنجی API',
      en: 'Validated-API RTL Storefront',
    },
    deliveryStatus: {
      fa: 'نسخه آنلاین فعال روی Vercel + مخزن GitHub',
      en: 'Live Vercel deployment & verified GitHub repository',
    },
    overview: {
      introduction: {
        fa: 'سوپرمارکت آرمین یک فروشگاه اینترنتی فارسی با تمرکز ویژه بر اعتبارسنجی دقیق داده‌های ورودی از REST API، دسترسی سریع به دسته‌بندی‌ها و کنترل تعداد اقلام در سبد خرید است.',
        en: 'Armin Supermarket is a Persian RTL e-commerce storefront emphasizing runtime validation of external REST API payloads, fast category switching, and strict cart quantity controls.',
      },
      purposeAndNeed: {
        fa: 'اتکا به داده‌های خام APIهای خارجی بدون اعتبارسنجی می‌تواند باعث خطاهای غیرمنتظره در رندر قیمت، موجودی یا تصاویر شود؛ این پروژه با راستی‌آزمایی داده و ساختار تایپ‌شده این ریسک را کنترل می‌کند.',
        en: 'Relying blindly on external REST endpoints risks runtime crashes when product fields drift; this storefront validates incoming payloads before rendering UI state.',
      },
      audienceAndUseCase: {
        fa: 'کاربران خرید آنلاین مواد غذایی و توسعه‌دهندگانی که الگوی ترکیب اعتبارسنجی API خارجی با Zustand و کانتینر Docker را بررسی می‌کنند.',
        en: 'Shoppers browsing categorized supermarket aisles and engineers reviewing safe REST API validation alongside Zustand state and Docker.',
      },
      distinctiveHighlight: {
        fa: 'افزودن لایه اعتبارسنجی داده‌های دریافتی از REST API پیش از ورود به وضعیت Zustand و پیاده‌سازی اجرای کانتینری Docker.',
        en: 'Introduces explicit external REST API payload validation ahead of Zustand cart state and containerized execution.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'تصویر واقعی نمای کاتالوگ محصولات در سوپرمارکت آرمین با فیلتر دسته‌ها و چیدمان راست‌به‌چپ.',
        en: 'Captured catalog view of Armin Supermarket displaying categories, RTL product cards, and storefront navigation.',
      },
      viewNote: {
        fa: 'تصویر نمای دسکتاپ ثبت‌شده در مخزن؛ نسخه آنلاین برای تست تعاملات سبد و دسته‌بندی فعال است.',
        en: 'Repository desktop screenshot; test live category browsing and cart controls on Vercel.',
      },
    },
    contributorRoles: {
      'armin-panahi': {
        fa: 'توسعه‌دهنده کامل پروژه؛ پیاده‌سازی رابط React و TypeScript، اعتبارسنجی پاسخ‌های REST API، سبد خرید با Zustand، TanStack Router و تنظیم Docker.',
        en: 'Sole author implementing React/TypeScript views, REST API validation, Zustand cart controls, TanStack Router routes, and Docker containerization.',
      },
    },
    technologiesExplained: {
      React: {
        fa: 'رندر دسته‌بندی‌های فروشگاهی، کارت کالا و بخش سبد خرید با به‌روزرسانی سریع تعداد.',
        en: 'Renders category shelves, inventory items, and instant cart quantity controls.',
      },
      TypeScript: {
        fa: 'تعریف قرارداد تایپ‌شده برای پاسخ‌های سرور و وضعیت سبد خرید.',
        en: 'Enforces strict type contracts across validated API responses and UI props.',
      },
      'REST API': {
        fa: 'منبع دریافت اطلاعات کالاها و دسته‌ها همراه با بررسی اعتبار داده‌های برگشتی.',
        en: 'Supplies remote product and category feeds checked by client validation rules.',
      },
      Zustand: {
        fa: 'نگهداری وضعیت سبد خرید و کنترل دقیق افزایش، کاهش و حذف کالا.',
        en: 'Handles shopping cart item addition, quantity clamping, and removal.',
      },
      'TanStack Router': {
        fa: 'هدایت ساختاریافته بین دسته‌بندی‌ها و صفحات فروشگاه.',
        en: 'Manages client routes across storefront views and category pages.',
      },
      Vite: {
        fa: 'محیط توسعه و باندلینگ بهینه پروژه برای استقرار روی Vercel.',
        en: 'Provides fast bundling and production optimization.',
      },
      Docker: {
        fa: 'ساخت تصویر کانتینری برای اجرای ایزوله و قابل تکرار در محیط سرور.',
        en: 'Containerizes the built application for predictable execution.',
      },
    },
    features: [
      {
        title: {
          fa: 'اعتبارسنجی داده‌های دریافتی از REST API',
          en: 'External REST API Validation',
        },
        detail: {
          fa: 'داده‌های دریافتی قبل از نمایش در کارت‌های محصول بررسی می‌شوند تا ساختار نامعتبر باعث خطا نشود.',
          en: 'Validates fetched API payloads prior to hydrating storefront UI components.',
        },
      },
      {
        title: {
          fa: 'دسترسی سریع به دسته‌بندی‌ها و جستجو',
          en: 'Quick Category & Product Filtering',
        },
        detail: {
          fa: 'ساختار منظم دسته‌بندی‌ها به کاربر اجازه می‌دهد مستقیم به گروه کالایی مورد نظر برسد.',
          en: 'Organized category navigation lets shoppers jump cleanly between inventory groups.',
        },
      },
      {
        title: { fa: 'کنترل دقیق تعداد کالا در سبد خرید', en: 'Precise Cart Quantity Management' },
        detail: {
          fa: 'امکان تغییر آنی تعداد اقلام و مشاهده جمع سفارش با مدیریت وضعیت Zustand.',
          en: 'Instant increment, decrement, and removal controls powered by Zustand.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'جریان داده از دریافت REST API آغاز شده و پس از اعتبارسنجی به کامپوننت‌های تایپ‌شده React و store Zustand منتقل می‌شود.',
        en: 'Data flows from REST API fetching through validation guards into React views and Zustand.',
      },
      dataAndRouting: {
        fa: 'ترکیب مسیریابی TanStack Router و ذخیره وضعیت سبد در کلاینت.',
        en: 'TanStack Router coordinates category views while Zustand maintains cart state.',
      },
      interfaceAndConstraints: {
        fa: 'رابط راست‌به‌چپ فارسی بدون درگاه پرداخت سرور؛ تمرکز اصلی بر کیفیت معماری کلاینت و Docker است.',
        en: 'RTL Persian frontend demonstration focused on API reliability and client state without backend payments.',
      },
    },
  },
  sabzkale: {
    category: {
      fa: 'فروشگاه آنلاین با معماری لایه‌ای',
      en: 'Layered-Architecture Storefront',
    },
    deliveryStatus: {
      fa: 'نسخه آنلاین فعال روی Vercel + مخزن GitHub',
      en: 'Live Vercel deployment & verified GitHub repository',
    },
    overview: {
      introduction: {
        fa: 'سبزکاله یک فروشگاه آنلاین فارسی است که با هدف بازآفرینی کد فروشگاه به یک معماری لایه‌ای عمیق و قابل نگهداری، با TypeScript سخت‌گیرانه و Type Guard ساخته شده است.',
        en: 'Sabzkale is an evolved Persian online store refactored into clean separated architectural layers using strict TypeScript and runtime Type Guards for resilient error handling.',
      },
      purposeAndNeed: {
        fa: 'کدهای اولیه فروشگاهی با رشد ویژگی‌ها به هم وابسته و شکننده می‌شوند؛ سبزکاله نشان می‌دهد چگونه با جداسازی لایه‌ها و تایپ‌گاردهای دقیق می‌توان پایداری و نگهداری‌پذیری را بالا برد.',
        en: 'Early storefront prototypes quickly accumulate tightly coupled logic; Sabzkale demonstrates modular deep-module separation, strict typing, and defensive error handling.',
      },
      audienceAndUseCase: {
        fa: 'کاربران خرید آنلاین محصولات غذایی در محیط RTL و مهندسان علاقه‌مند به بازطراحی کد (Refactoring) و معماری لایه‌ای فرانت‌اند.',
        en: 'RTL shoppers and developers studying deep-module frontend architecture and TypeScript runtime guards.',
      },
      distinctiveHighlight: {
        fa: 'پیاده‌سازی معماری لایه‌ای عمیق (Deep Module)، استفاده از Type Guard برای داده‌های REST API و اسلایدرهای تعاملی Swiper در کنار جستجوی Fuse.js.',
        en: 'Features deep-module layered separation, strict Type Guards over REST API responses, Swiper carousels, and Fuse.js search.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'نمای صفحه اصلی فروشگاه سبزکاله با اسلایدر معرفی، دسته‌بندی کالاها و کارت‌های فارسی محصول.',
        en: 'Captured screenshot of Sabzkale showing hero Swiper banners, categories, and RTL product cards.',
      },
      viewNote: {
        fa: 'تصویر ثبت‌شده از نسخه مستقرشده؛ نسخه زنده تعاملی از طریق لینک بالای صفحه در دسترس است.',
        en: 'Screenshot of the live Vercel storefront.',
      },
    },
    contributorRoles: {
      'arman-gholamali': {
        fa: 'طراحی و بازمعماری کامل پروژه (`shop-deep-module`)؛ پیاده‌سازی لایه‌های مجزا، Type Guardها، جستجوی Fuse.js، اسلایدر Swiper و اتصال REST API.',
        en: 'Sole developer refactoring the storefront into deep modules with strict TypeScript guards, Fuse.js search, Swiper sliders, and REST API integration.',
      },
    },
    technologiesExplained: {
      React: {
        fa: 'لایه نمایش رابط کاربری جدا از منطق دامنه و شبکه.',
        en: 'Presentation layer separated cleanly from domain and API service modules.',
      },
      TypeScript: {
        fa: 'پیکربندی سخت‌گیرانه همراه با Type Guardهای اختصاصی برای راستی‌آزمایی داده‌های بیرونی.',
        en: 'Strict TypeScript combined with custom Type Guards validating external payloads at runtime.',
      },
      'REST API': {
        fa: 'ارتباط داده‌ای با لایه سرور کاتالوگ از طریق سرویس‌های مجزا و مدیریت خطای کنترل‌شده.',
        en: 'Isolated API service module fetching product catalogs with structured error handling.',
      },
      'Fuse.js': {
        fa: 'جستجوی تقریبی سریع روی کالاها در سمت کلاینت.',
        en: 'Client-side fuzzy matching across catalog records.',
      },
      Swiper: {
        fa: 'پیاده‌سازی اسلایدرهای لمسی و روان برای بنرهای معرفی و بخش‌های پیشنهادی فروشگاه.',
        en: 'Responsive touch-friendly product and promotional carousels.',
      },
      Vite: {
        fa: 'ساخت و اجرای سریع پروژه با باندل بهینه تولیدی.',
        en: 'Fast bundling and production compilation.',
      },
      CSS: {
        fa: 'استایل‌دهی اختصاصی برای چیدمان راست‌به‌چپ و نمایش خوانای محصولات.',
        en: 'Custom RTL styling tailored for grocery cards and promotional banners.',
      },
    },
    features: [
      {
        title: { fa: 'معماری لایه‌ای عمیق (Deep Module)', en: 'Layered Deep-Module Architecture' },
        detail: {
          fa: 'تفکیک لایه دریافت داده، منطق اعتبارسنجی، مدیریت سبد خرید و کامپوننت‌های نمایشی.',
          en: 'Isolates network clients, validation guards, cart state, and UI components.',
        },
      },
      {
        title: {
          fa: 'اعتبارسنجی زمان اجرا با Type Guard',
          en: 'Runtime Type Guards & Error Handling',
        },
        detail: {
          fa: 'بررسی ایمن داده‌های REST API با Type Guard پیش از مصرف در رابط کاربری و نمایش خطای کنترل‌شده.',
          en: 'Prevents malformed REST API shapes from reaching UI views with controlled fallback states.',
        },
      },
      {
        title: {
          fa: 'فیلتر، جستجو و اسلایدرهای Swiper',
          en: 'Filtering, Fuse.js Search & Swiper Banners',
        },
        detail: {
          fa: 'ترکیب جستجوی کلاینت، فیلتر دسته‌بندی و اسلایدرهای لمسی برای مرور سریع محصولات.',
          en: 'Combines category filtering, Fuse.js search, and smooth Swiper promotional rails.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'طراحی بر اساس اصل Deep Modules برای پنهان‌کردن پیچیدگی اعتبارسنجی و شبکه پشت رابط‌های تایپ‌شده ساده.',
        en: 'Organized around deep modules hiding API and validation complexity behind clean typed interfaces.',
      },
      dataAndRouting: {
        fa: 'واکشی داده از REST API، فیلتر کلاینتی Fuse.js و مدیریت وضعیت سبد خرید با مدیریت خطای ساختارمند.',
        en: 'REST API service feeds pass through Type Guards before powering Fuse.js search and cart actions.',
      },
      interfaceAndConstraints: {
        fa: 'نسخه کامل رابط کاربری روی Vercel مستقر شده است؛ پرداخت واقعی بانکی در دامنه این پروژه آموزشی نیست.',
        en: 'Deployed as an educational RTL storefront showcase without live payment settlement.',
      },
    },
  },
  'atlas-workspace': {
    category: {
      fa: 'پرتال شرکتی و داشبورد دوزبانه',
      en: 'Bilingual Company Portal & Dashboard',
    },
    deliveryStatus: {
      fa: 'نسخه آنلاین فعال روی Vercel + مخزن GitHub',
      en: 'Live Vercel deployment & verified GitHub repository',
    },
    overview: {
      introduction: {
        fa: 'Atlas Workspace یک نمونه اولیه از پرتال شرکتی دوزبانه است که صفحات عمومی معرفی خدمات سازمان را با پنل داشبورد، گزارش‌ها، مدیریت کاربران و پیگیری وظایف در یک رابط واحد پیوند می‌دهد.',
        en: 'Atlas Workspace is a bilingual corporate portal prototype uniting public company pages with an interactive operational dashboard for reports, users, and tasks.',
      },
      purposeAndNeed: {
        fa: 'بسیاری از شرکت‌ها میان وب‌سایت معرفی عمومی و پنل مدیریت داخلی ناهماهنگی بصری دارند؛ این پروژه هر دو بخش را با تم مشترک و تغییر لحظه‌ای زبان یکپارچه می‌کند.',
        en: 'Public corporate sites and internal admin workspaces frequently drift in visual language; Atlas Workspace brings both under one bilingual, dual-theme system.',
      },
      audienceAndUseCase: {
        fa: 'تیم‌های سازمانی، مدیران پروژه و کاربرانی که به نمای واحد گزارش‌های تصویری، جدول وظایف و پنل مدیریت کاربر نیاز دارند.',
        en: 'Teams and managers exploring unified company portals combining marketing pages with internal task and metrics workspaces.',
      },
      distinctiveHighlight: {
        fa: 'یکپارچگی مصورسازی داده‌ها با Chart.js، ساختار Express در کنار فرانت‌اند React/TypeScript و پشتیبانی هم‌زمان از تغییر زبان و تم.',
        en: 'Integrates Chart.js analytics views, Express backend structure alongside React/TypeScript, and live theme/language toggling.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'نمای ثبت‌شده از پرتال شرکتی Atlas Workspace با داشبورد گزارش‌ها و چیدمان مدرن سازمانی.',
        en: 'Captured screenshot of the Atlas Workspace bilingual company portal and dashboard preview.',
      },
      viewNote: {
        fa: 'اسکرین‌شات نسخه دسکتاپ ثبت‌شده در مخزن؛ پیش‌نمایش آنلاین روی Vercel قابل مشاهده است.',
        en: 'Desktop screenshot from repository records; explore live interactions via Vercel.',
      },
    },
    contributorRoles: {
      'arman-gholamali': {
        fa: 'توسعه‌دهنده کامل پروژه؛ طراحی کامپوننت‌های داشبورد و صفحات عمومی، اتصال نمودارهای Chart.js، تغییر زبان و تم و لایه Express.',
        en: 'Sole author creating public/admin React components, Chart.js reporting views, theme/language switches, and Express backend wiring.',
      },
    },
    technologiesExplained: {
      React: {
        fa: 'پیاده‌سازی کامپوننت‌های صفحات عمومی شرکت، بخش گزارش‌ها، جدول وظایف و مدیریت کاربران.',
        en: 'Renders both public corporate showcase sections and internal workspace views.',
      },
      TypeScript: {
        fa: 'تایپ‌گذاری مدل‌های گزارش، کاربران، وظایف و تنظیمات تم و زبان.',
        en: 'Types user records, task entries, report payloads, and UI configuration cleanly.',
      },
      'Tailwind CSS': {
        fa: 'ساخت شبکه چیدمان داشبورد و پشتیبانی منعطف از تم تاریک و روشن و دو زبان.',
        en: 'Powers responsive dashboard grids, dark/light styling, and RTL/LTR alignment.',
      },
      'Chart.js': {
        fa: 'رسم نمودارهای تحلیلی گزارش‌ها و روند پیشرفت در پنل داشبورد.',
        en: 'Renders interactive analytical charts inside the workspace reporting views.',
      },
      Express: {
        fa: 'لایه سرور سبک در پشته پروژه برای پشتیبانی مسیرها و سروینگ ساختار بک‌اند.',
        en: 'Lightweight Node/Express server layer included in the portal architecture.',
      },
      Vite: {
        fa: 'کامپایل سریع رابط فرانت‌اند و بهینه‌سازی باندل.',
        en: 'Fast frontend tooling and asset compilation.',
      },
    },
    features: [
      {
        title: {
          fa: 'یکپارچگی صفحات عمومی و داشبورد مدیریتی',
          en: 'Unified Public Portal & Admin Workspace',
        },
        detail: {
          fa: 'معرفی خدمات شرکت در کنار بخش‌های عملیاتی گزارش، کاربران و وظایف در یک معماری واحد.',
          en: 'Combines external company service views with internal operations panels in one app.',
        },
      },
      {
        title: { fa: 'مصورسازی گزارش‌ها با Chart.js', en: 'Chart.js Data Visualization' },
        detail: {
          fa: 'نمایش بصری آمار و شاخص‌های کاری در داشبورد با نمودارهای واکنش‌گرا.',
          en: 'Transforms workspace metrics into responsive interactive charts.',
        },
      },
      {
        title: { fa: 'تغییر دوزبانه و دو تم روشن/تاریک', en: 'Live Language & Theme Switching' },
        detail: {
          fa: 'پشتیبانی از جابه‌جایی زبان و پوسته ظاهری در کامپوننت‌های رابط کاربری.',
          en: 'Supports toggling interface language and light/dark appearance dynamically.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'مدل‌سازی ماژولار کامپوننت‌های گزارش، وظایف و کاربران در React همراه با ساختار پروژه کلاینت و Express.',
        en: 'Modular React components for reports, users, and tasks paired with an Express layer.',
      },
      dataAndRouting: {
        fa: 'ارائه ساختار نمونه اولیه برای مدیریت داده‌های سازمانی و نمایش نمودارها در سطح کلاینت.',
        en: 'Prototype state and structured portal views presenting reporting and management flows.',
      },
      interfaceAndConstraints: {
        fa: 'به عنوان نمونه اولیه (Prototype) مستند شده است و احراز هویت واقعی سازمانی در این نسخه تجاری‌سازی نشده است.',
        en: 'Documented as an early company-portal prototype without production enterprise SSO.',
      },
    },
  },
  'startup-portal': {
    category: {
      fa: 'پلتفرم خدمات دیجیتال و داشبورد چندنقشی',
      en: 'Digital Services & Multi-Role Portal',
    },
    deliveryStatus: {
      fa: 'نسخه آنلاین فعال روی Vercel + مخزن GitHub',
      en: 'Live Vercel deployment & verified GitHub repository',
    },
    overview: {
      introduction: {
        fa: 'Startup Digital یک نمونه اولیه برای وب‌سایت خدمات دیجیتال است که ساختار دسترسی عمومی را از جریان ورود و داشبوردهای تفکیک‌شده کاربران و مدیران جدا می‌کند.',
        en: 'Startup Digital is a prototype digital-services web platform separating public showcase routes, authentication flows, and dedicated dashboards for users and administrators.',
      },
      purposeAndNeed: {
        fa: 'وب‌سایت‌های خدماتی که پنل کاربری و مدیریتی دارند نیازمند جداسازی تمیز مسیرهای عمومی از صفحات محافظت‌شده و بارگذاری بهینه هر بخش هستند.',
        en: 'Service platforms with public landing pages and role-based portals need clean route protection and lazy-loaded bundles so visitors do not download admin views upfront.',
      },
      audienceAndUseCase: {
        fa: 'مناسب برای کسب‌وکارهای دیجیتال نیازمند پرتال مشتری و پنل مدیریت داخلی همراه با پشتیبانی دوزبانه و تغییر تم.',
        en: 'Suited for digital agencies and service teams exploring protected React Router portals with i18next localization.',
      },
      distinctiveHighlight: {
        fa: 'به‌کارگیری مسیریابی تنبل (Lazy Loading) با React Router، پیاده‌سازی مسیرهای محافظت‌شده و یکپارچه‌سازی i18next برای مدیریت ترجمه.',
        en: 'Implements lazy-loaded route chunks, protected user/admin React Router boundaries, and i18next localization.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'نمای ثبت‌شده از Startup Digital شامل صفحه معرفی خدمات دیجیتال و پیوند به بخش‌های داشبورد.',
        en: 'Captured screenshot of Startup Digital showing the digital services front page and portal entry.',
      },
      viewNote: {
        fa: 'اسکرین‌شات نمای وب از مخزن `startMpv`؛ نسخه آنلاین روی Vercel فعال است.',
        en: 'Captured from the `startMpv` deployment on Vercel.',
      },
    },
    contributorRoles: {
      'arman-gholamali': {
        fa: 'توسعه‌دهنده کامل پروژه؛ طراحی ساختار مسیریابی تنبل، گاردهای مسیر محافظت‌شده، صفحات مدیریت، اتصال i18next و کنترل تم.',
        en: 'Sole author implementing lazy-loaded React Router routes, protected dashboard guards, i18next translations, and theme controls.',
      },
    },
    technologiesExplained: {
      React: {
        fa: 'پیاده‌سازی صفحات عمومی خدمات، فرم ورود و کامپوننت‌های داشبورد کاربری و مدیریتی.',
        en: 'Builds public service views, authentication forms, and role-specific dashboards.',
      },
      'React Router': {
        fa: 'تفکیک مسیرهای عمومی، ورود و مسیرهای محافظت‌شده همراه با بارگذاری تنبل (Code Splitting).',
        en: 'Manages public vs. protected route boundaries and lazy route loading.',
      },
      i18next: {
        fa: 'مدیریت ساختارمند فایل‌های ترجمه و تغییر پویا بین زبان‌های رابط کاربری.',
        en: 'Handles structured dictionary resolution and dynamic language switching.',
      },
      'Tailwind CSS': {
        fa: 'ساخت رابط واکنش‌گرا و پشتیبانی از تغییر تم روشن و تاریک.',
        en: 'Styles responsive portal layouts with light and dark mode support.',
      },
      JavaScript: {
        fa: 'منطق کلاینت، کنترل وضعیت جلسه ورود نمونه و مدیریت دسترسی مسیرها.',
        en: 'Client-side scripting for route guard logic and portal interactions.',
      },
      Vite: {
        fa: 'تولید باندل‌های جداگانه برای بخش‌های Lazy و توسعه سریع.',
        en: 'Enables split lazy bundles and rapid development builds.',
      },
    },
    features: [
      {
        title: { fa: 'مسیرهای محافظت‌شده کاربران و مدیران', en: 'Protected User & Admin Routes' },
        detail: {
          fa: 'جداسازی دقیق صفحات عمومی معرفی از داشبوردهای داخلی کاربران و مدیران.',
          en: 'Separates public landing routes from authenticated user and admin workspace paths.',
        },
      },
      {
        title: { fa: 'بارگذاری تنبل صفحات (Lazy Routing)', en: 'Lazy-Loaded Route Modules' },
        detail: {
          fa: 'بارگذاری کد داشبوردها تنها هنگام مراجعه کاربر به مسیرهای داخلی برای سبک ماندن صفحه نخست.',
          en: 'Defers loading heavy dashboard views until navigation enters protected routes.',
        },
      },
      {
        title: {
          fa: 'چندزبانه‌سازی با i18next و تغییر تم',
          en: 'i18next Localization & Theme Switching',
        },
        detail: {
          fa: 'تغییر زبان و پوسته ظاهری در کل صفحات عمومی و پنل‌ها.',
          en: 'Consistent language and light/dark theme persistence across views.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'ساختار ماژولار بر پایه React Router با گارد مسیرها و جداسازی پوشه‌ای بخش عمومی و داشبورد.',
        en: 'Modular route tree separating public pages, login flow, and role dashboards behind guards.',
      },
      dataAndRouting: {
        fa: 'استفاده از lazy route components و پیکربندی i18next برای بارگذاری ترجمه و نگهداری وضعیت زبان و تم.',
        en: 'Combines React Router lazy routes with i18next localization and client theme state.',
      },
      interfaceAndConstraints: {
        fa: 'به عنوان نمونه اولیه فرانت‌اند (`startMpv`) توسعه یافته و سیستم احراز هویت سمت کلاینت/نمونه است.',
        en: 'Developed as a frontend prototype (`startMpv`); production backend auth is outside this prototype scope.',
      },
    },
  },
  'beauty-clinic': {
    category: {
      fa: 'وب‌سایت معرفی خدمات کلینیک (RTL)',
      en: 'Responsive Medical & Aesthetic Clinic Site',
    },
    deliveryStatus: {
      fa: 'نسخه آنلاین فعال روی GitHub Pages + مخزن کد',
      en: 'Live GitHub Pages deployment & repository',
    },
    overview: {
      introduction: {
        fa: 'وب‌سایت کلینیک دکتر علی گل‌پور یک وب‌سایت فارسی واکنش‌گرا برای معرفی خدمات تخصصی کلینیک زیبایی، هویت بصری و اطلاعات دسترسی مراجعان است.',
        en: 'A responsive Persian RTL website crafted to present Dr. Ali Golpour’s aesthetic clinic services, visual identity, and visitor contact details.',
      },
      purposeAndNeed: {
        fa: 'مراجعان کلینیک‌های زیبایی عمدتا با موبایل خدمات و اطلاعات ارتباطی را بررسی می‌کنند؛ ارائه هویت حرفه‌ای، چیدمان تمیز RTL و خوانایی در تمام نمایشگرها ضروری است.',
        en: 'Clinic visitors mostly browse treatments and contact details on mobile devices; a structured, mobile-first RTL presentation builds clarity and trust.',
      },
      audienceAndUseCase: {
        fa: 'مراجعان کلینیک و مخاطبانی که خدمات درمانی، معرفی پزشک و راه‌های تماس کلینیک را در موبایل و دسکتاپ مشاهده می‌کنند.',
        en: 'Prospective clinic visitors reviewing available services, clinic background, and appointment/contact info across screens.',
      },
      distinctiveHighlight: {
        fa: 'پیاده‌سازی خالص با رویکرد Mobile-first RTL بدون وابستگی به فریمورک‌های سنگین برای بارگذاری سریع.',
        en: 'Lightweight framework-free mobile-first RTL web build optimized for clean presentation and speed.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'تصویر ثبت‌شده از بخش هیرو وب‌سایت کلینیک دکتر علی گل‌پور با چیدمان فارسی و معرفی خدمات.',
        en: 'Hero screenshot of Dr. Ali Golpour’s clinic website showcasing RTL layout and service framing.',
      },
      viewNote: {
        fa: 'نمای دسکتاپ ثبت‌شده در مخزن؛ نسخه مستقرشده روی GitHub Pages قابل مشاهده است.',
        en: 'Desktop capture from repository; live version hosted on GitHub Pages.',
      },
    },
    contributorRoles: {
      'armin-panahi': {
        fa: 'طراحی و پیاده‌سازی وب‌سایت با HTML معنایی، CSS واکنش‌گرا در حالت RTL و تعاملات JavaScript و انتشار روی GitHub Pages.',
        en: 'Sole developer crafting semantic HTML, mobile-first RTL CSS styling, JavaScript interactions, and GitHub Pages publishing.',
      },
    },
    technologiesExplained: {
      HTML: {
        fa: 'ساختاردهی بخش‌های معرفی کلینیک، فهرست خدمات و اطلاعات تماس در چیدمان استاندارد.',
        en: 'Semantic sections organizing clinic overview, treatment highlights, and contact blocks.',
      },
      CSS: {
        fa: 'استایل‌دهی Mobile-first، تنظیم شبکه‌های واکنش‌گرا و هویت بصری اختصاصی کلینیک.',
        en: 'Mobile-first responsive CSS grids and aesthetic brand palette styling.',
      },
      JavaScript: {
        fa: 'تعاملات رابط کاربری، کنترل منو و رفتار عناصر پویا در صفحه.',
        en: 'Adds interactive navigation behavior and page UI controls.',
      },
      RTL: {
        fa: 'معماری کامل راست‌به‌چپ متناسب با تایپوگرافی و الگوی مطالعه فارسی.',
        en: 'Dedicated right-to-left reading alignment and Persian layout spacing.',
      },
    },
    features: [
      {
        title: { fa: 'طراحی Mobile-First و واکنش‌گرا', en: 'Mobile-First Responsive Layout' },
        detail: {
          fa: 'تنظیم اندازه تصاویر، فونت‌ها و فاصله‌ها از موبایل تا دسکتاپ بدون شکست چیدمان.',
          en: 'Scales cleanly from compact smartphones to wide desktop screens.',
        },
      },
      {
        title: { fa: 'ساختار منسجم معرفی خدمات کلینیک', en: 'Structured Service Showcase' },
        detail: {
          fa: 'ارائه روشن خدمات کلینیک، معرفی مجموعه و اطلاعات تماس برای مراجعان.',
          en: 'Organizes medical/aesthetic treatments and clinic contact points cleanly.',
        },
      },
      {
        title: { fa: 'بارگذاری سبک بدون فریمورک اضافی', en: 'Zero-Overhead Static Delivery' },
        detail: {
          fa: 'استفاده مستقیم از HTML، CSS و JavaScript خالص برای استقرار سریع ایستا.',
          en: 'Pure HTML/CSS/JS bundle suited for fast static GitHub Pages serving.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'وب‌سایت ایستا با جداسازی ساختار HTML، برگه‌های استایل واکنش‌گرا و اسکریپت تعاملات.',
        en: 'Clean static architecture separating semantic HTML, responsive stylesheets, and client scripts.',
      },
      dataAndRouting: {
        fa: 'محتوای معرفی و خدمات به صورت ایستا ساختاردهی شده و از طریق ناوبری داخلی صفحه در دسترس است.',
        en: 'Static service content organized with smooth in-page section navigation.',
      },
      interfaceAndConstraints: {
        fa: 'وب‌سایت معرفی و اطلاع‌رسانی کلینیک است و سامانه رزرواسیون آنلاین با بک‌اند در مخزن ثبت نشده است.',
        en: 'Focused informational clinic website; live server appointment booking is not part of this repository.',
      },
    },
  },
  safirsazan: {
    category: {
      fa: 'وب‌سایت چندصفحه‌ای املاک',
      en: 'Multi-Page Real Estate Portal',
    },
    deliveryStatus: {
      fa: 'مخزن کد منبع در دسترس (بدون پیش‌نمایش آنلاین ثبت‌شده)',
      en: 'Source repository available (no live URL recorded)',
    },
    overview: {
      introduction: {
        fa: 'املاک سفیرسازان یک وب‌سایت چندصفحه‌ای برای معرفی خدمات مشاور املاک و مرور فهرست آگهی‌های ملکی همراه با قابلیت جستجو و فیلتر در سمت کلاینت است.',
        en: 'Safirsazan Real Estate is a multi-page website built to present agency services and let visitors browse, search, and filter property listings client-side.',
      },
      purposeAndNeed: {
        fa: 'مشتریان حوزه مسکن نیاز دارند بتوانند فایل‌های ملکی را بر اساس نیاز خود فیلتر کرده و هم‌زمان به صفحات معرفی خدمات مشاور املاک دسترسی داشته باشند.',
        en: 'Home seekers and property buyers need straightforward search and filtering across property listings alongside clear agency information.',
      },
      audienceAndUseCase: {
        fa: 'متقاضیان خرید یا اجاره ملک و مراجعان دفتر املاک سفیرسازان.',
        en: 'Property buyers, renters, and visitors exploring Safirsazan listings and agency services.',
      },
      distinctiveHighlight: {
        fa: 'پشتیبانی از چندین صفحه HTML مستقل متصل به داده‌های ساختارمند آگهی و منطق فیلتر در JavaScript خام.',
        en: 'Multi-page architecture combining standalone HTML pages with structured listing data and vanilla JavaScript filtering.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'تصویر ثبت‌شده از وب‌سایت املاک سفیرسازان شامل نمایش آگهی‌های ملکی و بخش معرفی خدمات.',
        en: 'Captured screenshot of Safirsazan Real Estate displaying property listings and agency layout.',
      },
      viewNote: {
        fa: 'نمای دسکتاپ ثبت‌شده در مخزن `safirsazan.ir`؛ لینک استقرار آنلاین در رکورد پروژه ثبت نشده است.',
        en: 'Repository screenshot from `safirsazan.ir`; no live preview link is recorded in project metadata.',
      },
    },
    contributorRoles: {
      'armin-panahi': {
        fa: 'طراح و پیاده‌ساز کامل صفحات چندگانه HTML/CSS، داده‌سازی آگهی‌های ملکی و پیاده‌سازی منطق جستجو و فیلتر با JavaScript.',
        en: 'Sole author creating multi-page HTML/CSS layouts, property dataset structure, and vanilla JavaScript search/filter logic.',
      },
    },
    technologiesExplained: {
      HTML: {
        fa: 'ساخت صفحات مستقل معرفی خدمات، فهرست آگهی‌ها و جزئیات ارتباطی.',
        en: 'Structures multiple standalone pages for agency info and property catalogs.',
      },
      CSS: {
        fa: 'چیدمان کارت‌های ملکی، کنترل‌های فیلتر و طراحی واکنش‌گرا برای نمایش در دسکتاپ و موبایل.',
        en: 'Styles property cards, filter controls, and responsive multi-page grids.',
      },
      JavaScript: {
        fa: 'مدیریت داده‌های آگهی ملکی و اعمال فیلترهای جستجو بدون نیاز به بازخوانی صفحه.',
        en: 'Implements interactive property filtering and listing search client-side.',
      },
    },
    features: [
      {
        title: { fa: 'فیلتر و جستجوی فایل‌های ملکی', en: 'Property Listing Search & Filtering' },
        detail: {
          fa: 'بررسی و پالایش آگهی‌های ملکی با منطق JavaScript برای دسترسی سریع به موارد مرتبط.',
          en: 'Filters structured property records smoothly via JavaScript logic.',
        },
      },
      {
        title: { fa: 'ساختار چندصفحه‌ای منظم', en: 'Dedicated Multi-Page Navigation' },
        detail: {
          fa: 'تفکیک صفحات خدمات مشاور املاک از صفحه مرور فایل‌ها و آگهی‌ها.',
          en: 'Separates agency service pages from property browsing sections cleanly.',
        },
      },
      {
        title: { fa: 'طراحی واکنش‌گرا', en: 'Responsive Property Grid' },
        detail: {
          fa: 'انطباق چیدمان کارت‌ها و فیلترها در اندازه‌های مختلف صفحه نمایش.',
          en: 'Adapts property cards cleanly across mobile and desktop viewports.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'چیدمان چندصفحه‌ای کلاسیک بدون نیاز به ابزار بیلد پیچیده، با جداسازی داده‌های ملکی و اسکریپت فیلتر.',
        en: 'Clean multi-page HTML/CSS structure paired with modular JavaScript listing data and filtering.',
      },
      dataAndRouting: {
        fa: 'مسیریابی میان فایل‌های HTML مجزا و نگهداری آرایه داده‌های آگهی برای رندر و فیلتر پویا.',
        en: 'Browser navigation across static HTML routes backed by client-side listing arrays.',
      },
      interfaceAndConstraints: {
        fa: 'آگهی‌ها از داده تعریف‌شده در پروژه خوانده می‌شوند و لینک میزبان آنلاین فعال در رکورد پروژه وجود ندارد.',
        en: 'Listings operate on client-side data; no hosted live URL is recorded.',
      },
    },
    sourceGapsNote: {
      fa: 'نشانی پیش‌نمایش آنلاین برای این پروژه در مخزن ثبت نشده است؛ کد منبع روی GitHub موجود است.',
      en: 'No hosted live URL is listed for this project; full source code is available on GitHub.',
    },
  },
  'b2b-azad': {
    category: {
      fa: 'پلتفرم ارتباط تجاری (B2B)',
      en: 'B2B Trade Platform Frontend',
    },
    deliveryStatus: {
      fa: 'مخزن کد منبع در دسترس (بدون پیش‌نمایش آنلاین ثبت‌شده)',
      en: 'Source repository available (no live URL recorded)',
    },
    overview: {
      introduction: {
        fa: 'B2B آزاد پیاده‌سازی فرانت‌اند یک پلتفرم تجاری برای معرفی خدمات و برقراری ارتباط میان واردکنندگان و توزیع‌کنندگان کالا است.',
        en: 'B2B Azad is a responsive frontend implementation for a commercial trade platform connecting importers and wholesale distributors.',
      },
      purposeAndNeed: {
        fa: 'کسب‌وکارهای عمده‌فروشی و واردات برای معرفی فرصت‌های همکاری و خدمات زنجیره تامین نیازمند رابطی شفاف و قابل اعتماد هستند.',
        en: 'Wholesale importers and distributors need a clear corporate interface presenting partnership opportunities and B2B services.',
      },
      audienceAndUseCase: {
        fa: 'شرکت‌های واردکننده، توزیع‌کنندگان عمده و شرکای تجاری B2B.',
        en: 'Importers, commercial distributors, and B2B trade partners reviewing cooperation workflows.',
      },
      distinctiveHighlight: {
        fa: 'ساختارمند کردن محتوای تخصصی کسب‌وکار به کسب‌وکار در قالب صفحه فرود واکنش‌گرا با تمرکز بر وضوح اطلاعات.',
        en: 'Structures commercial B2B value propositions and partnership touchpoints in a responsive landing interface.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'تصویر ثبت‌شده از صفحه فرود پلتفرم B2B آزاد با بخش‌های معرفی خدمات تجاری و ارتباط.',
        en: 'Captured screenshot of the B2B Azad marketplace landing page.',
      },
      viewNote: {
        fa: 'تصویر نمای دسکتاپ ثبت‌شده در مخزن؛ نسخه مستقر آنلاین در داده‌ها ثبت نشده است.',
        en: 'Desktop asset captured from repository; no external live host link recorded.',
      },
    },
    contributorRoles: {
      'armin-panahi': {
        fa: 'پیاده‌سازی کامل رابط فرانت‌اند، ساختار محتوای بخش‌های تجاری، چیدمان واکنش‌گرا و تعاملات صفحه.',
        en: 'Sole frontend author implementing page markup, responsive styling, B2B content layout, and client interactions.',
      },
    },
    technologiesExplained: {
      HTML: {
        fa: 'نشانه‌گذاری بخش‌های معرفی پلتفرم، خدمات تجاری و فرم/مسیر ارتباطی.',
        en: 'Semantic HTML markup framing business sections and communication CTAs.',
      },
      CSS: {
        fa: 'استایل‌دهی رسمی متناسب با فضای تجاری و تنظیم شبکه نمایش واکنش‌گرا.',
        en: 'Responsive layout rules and commercial color/typography hierarchy.',
      },
      JavaScript: {
        fa: 'کنترل تعاملات ناوبری و رفتار المان‌های صفحه.',
        en: 'Handles client-side UI behaviors and interactive section controls.',
      },
    },
    features: [
      {
        title: { fa: 'معرفی ساختارمند خدمات B2B', en: 'Structured B2B Service Overview' },
        detail: {
          fa: 'تقسیم شفاف اطلاعات همکاری برای واردکنندگان و شبکه‌های توزیع.',
          en: 'Presents trade services and onboarding paths clearly for commercial visitors.',
        },
      },
      {
        title: { fa: 'چیدمان واکنش‌گرا در دستگاه‌های مختلف', en: 'Cross-Device Responsive Layout' },
        detail: {
          fa: 'سازگاری ستون‌ها و تایپوگرافی روی صفحه‌نمایش موبایل و دسکتاپ.',
          en: 'Adapts multi-column trade sections cleanly across mobile and desktop.',
        },
      },
      {
        title: { fa: 'مسیر ارتباط تجاری شفاف', en: 'Clear Partnership Touchpoints' },
        detail: {
          fa: 'هدایت بازدیدکنندگان به بخش‌های تماس و همکاری در ساختار صفحه.',
          en: 'Guides distributors and importers directly toward contact and partnership sections.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'پیاده‌سازی صفحه فرود فرانت‌اند با HTML معنایی، CSS واکنش‌گرا و اسکریپت‌های سبک JavaScript.',
        en: 'Clean static frontend landing layout without heavy framework overhead.',
      },
      dataAndRouting: {
        fa: 'تک‌صفحه‌ای با بخش‌های ناوبری داخلی و محتوای معرفی تجاری.',
        en: 'Single-page structural layout with internal navigation anchors.',
      },
      interfaceAndConstraints: {
        fa: 'این رکورد صرفا شامل لایه فرانت‌اند معرفی پلتفرم است و شامل پنل معاملات یا سرور B2B نیست.',
        en: 'Frontend marketplace presentation layer only; server-side trading workflows are outside this repository.',
      },
    },
    sourceGapsNote: {
      fa: 'لینک پیش‌نمایش آنلاین برای این مخزن ثبت نشده است.',
      en: 'No hosted live URL is recorded for this project.',
    },
  },
  'armin-portfolio': {
    category: {
      fa: 'وب‌سایت پورتفولیوی شخصی دوزبانه',
      en: 'Bilingual Personal Portfolio',
    },
    deliveryStatus: {
      fa: 'نسخه آنلاین فعال روی دامنه شخصی + مخزن GitHub',
      en: 'Live personal domain (`arminpanahi.ir`) & GitHub repo',
    },
    overview: {
      introduction: {
        fa: 'وب‌سایت شخصی آرمین پناهی برای معرفی سوابق مهندسی نرم‌افزار، مهارت‌های فنی، فهرست پروژه‌ها و راه‌های ارتباطی در دو زبان فارسی و انگلیسی.',
        en: 'Personal portfolio website of Armin Panahi presenting engineering background, technical skills, project showcases, and contact links in Persian and English.',
      },
      purposeAndNeed: {
        fa: 'ایجاد یک پایگاه هویت حرفه‌ای مستقل روی دامنه شخصی جهت دسترسی سریع کارفرمایان و دانشجویان به سوابق و نمونه کارها.',
        en: 'Provides an authoritative personal hub on a custom domain where hiring teams and students can inspect work history and projects directly.',
      },
      audienceAndUseCase: {
        fa: 'مدیران استخدام، همکاران فنی و مخاطبان آموزشی که مایل به بررسی رزومه و نمونه کارهای آرمین پناهی هستند.',
        en: 'Technical recruiters, collaborators, and students browsing Armin’s portfolio and contact channels.',
      },
      distinctiveHighlight: {
        fa: 'استقرار روی دامنه شخصی `arminpanahi.ir` همراه با پشتیبانی کامل از محتوای فارسی (RTL) و انگلیسی.',
        en: 'Hosted on a custom personal domain (`arminpanahi.ir`) with bilingual Persian RTL and English content.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'اسکرین‌شات ثبت‌شده از صفحه پورتفولیوی آرمین پناهی با نمایش بخش معرفی و مهارت‌ها.',
        en: 'Screenshot of Armin Panahi’s personal portfolio displaying biography, skills, and project highlights.',
      },
      viewNote: {
        fa: 'تصویر نسخه آنلاین؛ قابل بازدید مستقیم از طریق لینک `arminpanahi.ir`.',
        en: 'Live deployment screenshot; visit `arminpanahi.ir` to inspect the published site.',
      },
    },
    contributorRoles: {
      'armin-panahi': {
        fa: 'مالک و توسعه‌دهنده کامل؛ طراحی هویت، نگارش محتوای حرفه‌ای دوزبانه و پیاده‌سازی وب‌سایت.',
        en: 'Author and developer designing layout, authoring bilingual professional copy, and deploying to personal domain.',
      },
    },
    technologiesExplained: {
      HTML: {
        fa: 'ساختار بخش‌های معرفی، سوابق، مهارت‌ها، پروژه‌ها و فرم/لینک‌های تماس.',
        en: 'Semantic document sections for bio, experience, skills, projects, and contact.',
      },
      CSS: {
        fa: 'طراحی چیدمان RTL/LTR، سلسله‌مراتب تایپوگرافی و نمایش واکنش‌گرا.',
        en: 'Responsive styling supporting RTL alignment and clean typographic contrast.',
      },
      JavaScript: {
        fa: 'پیاده‌سازی تعاملات تغییر بخش، ناوبری و پشتیبانی تغییر زبان.',
        en: 'Powers interactive portfolio controls and bilingual switching.',
      },
    },
    features: [
      {
        title: {
          fa: 'معرفی سوابق، مهارت‌ها و نمونه کارها',
          en: 'Experience, Skills & Project Directory',
        },
        detail: {
          fa: 'دسترسی سریع به تاریخچه حرفه‌ای، مهارت‌های کلیدی و پروژه‌های منتخب در یک صفحه منسجم.',
          en: 'Presents career history, technical stacks, and selected projects in one clear layout.',
        },
      },
      {
        title: { fa: 'پشتیبانی فارسی و انگلیسی', en: 'Bilingual Persian & English Presentation' },
        detail: {
          fa: 'محتوای حرفه‌ای آماده برای مخاطبان فارسی‌زبان و بین‌المللی.',
          en: 'Communicates engineering credentials across both RTL Persian and LTR English.',
        },
      },
      {
        title: { fa: 'انتشار روی دامنه اختصاصی', en: 'Custom Domain Publishing' },
        detail: {
          fa: 'در دسترس بودن مداوم روی نشانی شخصی `arminpanahi.ir`.',
          en: 'Continuously accessible at `arminpanahi.ir` alongside GitHub source code.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'وب‌سایت سبک و ایستا با تمرکز بر سرعت بارگذاری بالا و سادگی نگهداری محتوا.',
        en: 'Lightweight static portfolio focused on fast page loads and clean content presentation.',
      },
      dataAndRouting: {
        fa: 'ناوبری بین بخش‌های داخلی صفحه و لینک‌های مستقیم به مخازن و شبکه‌های حرفه‌ای.',
        en: 'In-page anchor navigation paired with external profile and repository links.',
      },
      interfaceAndConstraints: {
        fa: 'طراحی‌شده برای نمایش رزومه آنلاین شخصی با HTML/CSS/JS خالص.',
        en: 'Built purely with HTML, CSS, and JavaScript for broad compatibility.',
      },
    },
  },
  'resume-template': {
    category: {
      fa: 'قالب داده-محور رزومه و پورتفولیو',
      en: 'Data-Driven Resume Template',
    },
    deliveryStatus: {
      fa: 'نسخه آنلاین فعال روی GitHub Pages + مخزن کد',
      en: 'Live GitHub Pages demo & verified repository',
    },
    overview: {
      introduction: {
        fa: 'قالب رزومه شخصی یک پروژه متن‌باز فارسی و قابل تنظیم است که اجازه می‌دهد تمام بخش‌های رزومه و پورتفولیو تنها از طریق ویرایش یک فایل داده مرکزی رندر شوند.',
        en: 'Personal Resume Template is a customizable Persian RTL portfolio and resume starter that renders every resume section dynamically from one centralized data file.',
      },
      purposeAndNeed: {
        fa: 'بسیاری از برنامه‌نویسان هنگام ساخت رزومه HTML مجبور به ویرایش دستی تک‌تک تگ‌ها می‌شوند؛ این قالب با رندر مبتنی بر داده، سفارشی‌سازی را سریع و بدون خطا می‌کند.',
        en: 'Manually editing dozens of repetitive HTML tags makes maintaining resumes error-prone; a single centralized config decouples content updates from layout code.',
      },
      audienceAndUseCase: {
        fa: 'توسعه‌دهندگان و دانشجویانی که می‌خواهند در چند دقیقه رزومه فارسی آنلاین خود را بسازند و منتشر کنند.',
        en: 'Developers and students looking to configure and publish a clean RTL personal resume site quickly.',
      },
      distinctiveHighlight: {
        fa: 'جداسازی کامل محتوا در یک فایل داده مرکزی و تولید خودکار بخش‌های صفحه با Tailwind CSS و Vite.',
        en: 'Full separation of content via a single config module generating Tailwind CSS sections cleanly.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'تصویر ثبت‌شده از قالب رزومه شخصی فارسی با بخش‌های سوابق، مهارت‌ها و نمونه کارها.',
        en: 'Screenshot of the Persian personal resume template showing generated profile and skill sections.',
      },
      viewNote: {
        fa: 'تصویر نمای دسکتاپ ثبت‌شده در مخزن؛ نسخه نمایشی زنده روی GitHub Pages فعال است.',
        en: 'Desktop capture; live template demo is deployed on GitHub Pages.',
      },
    },
    contributorRoles: {
      'armin-panahi': {
        fa: 'طراح معماری قالب، پیاده‌سازی موتور رندر مبتنی بر داده مرکزی، پیکربندی Tailwind CSS و Vite و انتشار نمونه زنده.',
        en: 'Sole creator designing the data-driven template engine, Tailwind RTL layout, Vite config, and GitHub Pages release.',
      },
    },
    technologiesExplained: {
      JavaScript: {
        fa: 'خواندن داده‌های فایل پیکربندی مرکزی و تزریق پویا به بخش‌های مختلف رزومه در DOM.',
        en: 'Reads the central data module and renders resume sections dynamically into the DOM.',
      },
      Vite: {
        fa: 'بیلد سریع قالب و فراهم کردن پیش‌نمایش آنی هنگام ویرایش فایل داده.',
        en: 'Provides instant preview reloads when updating resume data and bundles cleanly for GitHub Pages.',
      },
      'Tailwind CSS': {
        fa: 'استایل‌دهی منسجم بخش‌های رزومه، ریسپانسیو بودن و پشتیبانی RTL.',
        en: 'Styles timeline, skills, and project cards with RTL-friendly utilities.',
      },
      HTML: {
        fa: 'اسکلت پایه معنایی که بخش‌های تولیدشده رزومه درون آن قرار می‌گیرند.',
        en: 'Base semantic container shell populated cleanly by the data renderer.',
      },
      CSS: {
        fa: 'تنظیمات تکمیلی فونت فارسی، فاصله‌گذاری و ظاهر چاپی/نمایشی.',
        en: 'Supplements Tailwind styling with Persian font metrics and fine layout spacing.',
      },
    },
    features: [
      {
        title: { fa: 'رندر خودکار از فایل داده مرکزی', en: 'Centralized Data-Driven Rendering' },
        detail: {
          fa: 'تغییر نام، مهارت‌ها، سوابق و لینک‌ها تنها در یک منبع داده بدون دست زدن به کد HTML.',
          en: 'Update personal info, work timeline, and links in one file without editing HTML templates.',
        },
      },
      {
        title: { fa: 'پشتیبانی کامل از زبان فارسی (RTL)', en: 'Native Persian RTL Craft' },
        detail: {
          fa: 'چیدمان و تایپوگرافی استاندارد راست‌به‌چپ برای نمایش حرفه‌ای رزومه‌های فارسی.',
          en: 'Typography and directional layout designed specifically for Persian resumes.',
        },
      },
      {
        title: { fa: 'قابلیت استفاده مجدد و انتشار سریع', en: 'Reusable Starter with Live Demo' },
        detail: {
          fa: 'آماده فورک کردن و انتشار مستقیم به کمک خروجی استاتیک Vite روی GitHub Pages.',
          en: 'Ready to fork and deploy immediately as a lightweight static build.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'جدا کردن داده (Data Layer) از رندرر بخش‌ها تا هر توسعه‌دهنده با حداقل تغییر نسخه شخصی خود را بسازد.',
        en: 'Decouples structured personal data from rendering logic for effortless template reuse.',
      },
      dataAndRouting: {
        fa: 'تک‌فایل داده مرکزی به صورت مستقیم ماژول‌های صفحه را در زمان اجرا تغذیه می‌کند.',
        en: 'A single centralized JavaScript data source populates every section dynamically.',
      },
      interfaceAndConstraints: {
        fa: 'قالب سمت کلاینت و استاتیک است و خروجی PDF خودکار یا ویرایشگر گرافیکی WYSIWYG در سرور ندارد.',
        en: 'Designed as a code-configured static template rather than an online database resume builder.',
      },
    },
  },
  'nova-calculator': {
    category: {
      fa: 'ابزار کاربردی محاسبه و تبدیل (PWA)',
      en: 'Responsive Web Calculator & Converter (PWA)',
    },
    deliveryStatus: {
      fa: 'نسخه آنلاین فعال روی GitHub Pages + مخزن کد',
      en: 'Live GitHub Pages PWA & verified repository',
    },
    overview: {
      introduction: {
        fa: 'NOVA Calculator یک وب‌اپلیکیشن ماشین‌حساب سبک و واکنش‌گرا است که علاوه بر محاسبات استاندارد، مبدل واحد، تاریخچه محاسبات، ذخیره‌سازی محلی و تغییر تم را با ساختار ماژولار ارائه می‌دهد.',
        en: 'NOVA Calculator is a lightweight, responsive web utility combining standard arithmetic, unit conversion, calculation history, local persistence, and theme switching.',
      },
      purposeAndNeed: {
        fa: 'دسترسی سریع در مرورگر به ابزار محاسبه همراه با مبدل واحد و نگهداری تاریخچه کارهای قبلی بدون نصب برنامه‌های سنگین یا تبلیغات مزاحم.',
        en: 'Provides instant browser access to calculation and unit conversion with persistent local history and theme choice without bloated native installs.',
      },
      audienceAndUseCase: {
        fa: 'دانشجویان، مهندسان و کاربران روزمره در دسکتاپ و موبایل که به ماشین‌حساب دقیق با سابقه محاسبات نیاز دارند.',
        en: 'Students, developers, and everyday users needing quick unit conversions alongside a clean calculation log.',
      },
      distinctiveHighlight: {
        fa: 'تفکیک ماژول‌های مستقل برای موتور محاسبه، تبدیل واحد، تاریخچه، ذخیره‌سازی محلی و مدیریت تم همراه با قابلیت نصب به عنوان PWA.',
        en: 'Clean separation into independent JS modules for calculation, unit conversion, history, local storage, and theme switching wrapped as a PWA.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'تصویر ثبت‌شده از رابط کاربری NOVA Calculator شامل صفحه کلید محاسبات، نمایشگر و کنترل‌های ابزار.',
        en: 'Screenshot of the NOVA Calculator web app showing keypad, display, and utility interface.',
      },
      viewNote: {
        fa: 'نمای اپلیکیشن ثبت‌شده در مخزن؛ نسخه آنلاین قابل نصب روی GitHub Pages فعال است.',
        en: 'App screenshot from repository; test live calculations on GitHub Pages.',
      },
    },
    contributorRoles: {
      'armin-panahi': {
        fa: 'طراحی و توسعه کامل ماژول‌های محاسبه، مبدل واحد، تاریخچه، ذخیره‌سازی محلی، تم دوگانه و پیکربندی PWA.',
        en: 'Sole author building the modular calculator engine, unit converter, persistent history, theme switcher, and PWA manifest.',
      },
    },
    technologiesExplained: {
      JavaScript: {
        fa: 'تفکیک منطق در ماژول‌های مستقل محاسبه، تبدیل واحد، مدیریت تاریخچه و ذخیره در مرورگر.',
        en: 'Implements decoupled modules for math parsing, unit conversion, history logs, and storage.',
      },
      HTML: {
        fa: 'ساختار دکمه‌های ماشین‌حساب، تب/بخش تبدیل واحد و لیست تاریخچه.',
        en: 'Semantic keypad controls, display output, converter inputs, and history panel.',
      },
      CSS: {
        fa: 'استایل‌دهی واکنش‌گرا با پشتیبانی تغییر تم و خوانایی دقیق اعداد و دکمه‌ها.',
        en: 'Responsive keypad grid and theme-aware surfaces with crisp numeric legibility.',
      },
      PWA: {
        fa: 'امکان افزودن به صفحه اصلی موبایل/دسکتاپ و دسترسی سریع‌تر به ابزار.',
        en: 'Progressive Web App metadata supporting home-screen installation and fast access.',
      },
    },
    features: [
      {
        title: {
          fa: 'ماشین‌حساب و مبدل واحد یکپارچه',
          en: 'Integrated Calculator & Unit Converter',
        },
        detail: {
          fa: 'انجام محاسبات روزمره در کنار تبدیل واحدهای کاربردی درون یک رابط سبک.',
          en: 'Combines arithmetic operations with built-in unit conversions in one interface.',
        },
      },
      {
        title: { fa: 'تاریخچه محاسبات با ذخیره‌سازی محلی', en: 'Persistent Calculation History' },
        detail: {
          fa: 'نگهداری فهرست محاسبات پیشین در حافظه محلی مرورگر برای مراجعه دوباره.',
          en: 'Stores past calculations locally in the browser so sessions remain accessible.',
        },
      },
      {
        title: { fa: 'تغییر تم و معماری ماژولار', en: 'Theme Switching & Modular Codebase' },
        detail: {
          fa: 'قابلیت تغییر تم ظاهری با جداسازی ماژول‌های حساب، تاریخچه، تم و ذخیره.',
          en: 'Independent JS modules manage themes, math logic, and storage cleanly.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'الگوی ماژولار بدون فریمورک که هر قابلیت (محاسبه، تبدیل، تاریخچه، ذخیره و تم) را در ماژول مستقل نگه می‌دارد.',
        en: 'Framework-free modular JavaScript architecture isolating calculation, conversion, history, storage, and theme.',
      },
      dataAndRouting: {
        fa: 'ذخیره تاریخچه و ترجیحات کاربری به‌طور مستقیم در ذخیره‌سازی محلی مرورگر (`localStorage`).',
        en: 'Persists history entries and theme preference directly via browser local storage.',
      },
      interfaceAndConstraints: {
        fa: 'ابزار تماما سمت کلاینت اجرا می‌شود و برای محاسبات روزمره و تبدیل واحد طراحی شده است.',
        en: 'Runs 100% client-side with zero backend dependencies.',
      },
    },
  },
  'life-flow': {
    category: {
      fa: 'داشبورد بهره‌وری و مدیریت وظایف شخصی',
      en: 'Personal Productivity & Task Dashboard',
    },
    deliveryStatus: {
      fa: 'مخزن کد منبع در دسترس (بدون پیش‌نمایش آنلاین ثبت‌شده)',
      en: 'Source repository available (no live URL recorded)',
    },
    overview: {
      introduction: {
        fa: 'LifeOS | Life Flow یک داشبورد مدیریت فعالیت‌های شخصی و پیگیری وظایف روزمره است که بر پایه معماری ماژولار همراه با گذرگاه رویداد (Event Bus) پیاده‌سازی شده است.',
        en: 'LifeOS | Life Flow is a personal productivity dashboard for tracking daily tasks and routines, architected around decoupled modules communicating via an internal Event Bus.',
      },
      purposeAndNeed: {
        fa: 'در اپلیکیشن‌های مدیریت کار شخصی، هماهنگ نگه داشتن هم‌زمان لیست وظایف، نمودارهای پیشرفت و ذخیره‌سازی بدون گره زدن مستقیم ماژول‌ها چالش اصلی است.',
        en: 'Keeping task lists, progress charts, and local persistence synchronized without tightly coupling UI widgets requires an explicit event coordination layer.',
      },
      audienceAndUseCase: {
        fa: 'کاربرانی که به یک داشبورد سبک و محلی برای سازمان‌دهی کارهای روزمره و پایش وضعیت پیشرفت نیاز دارند.',
        en: 'Individuals seeking a clean, browser-based daily task planner and progress dashboard.',
      },
      distinctiveHighlight: {
        fa: 'طراحی الگوی Event Bus در JavaScript خالص برای برقراری ارتباط غیرمستقیم بین ماژول‌های وظایف، داشبورد، نمودار و ذخیره‌سازی.',
        en: 'Implements a clean vanilla JavaScript Event Bus connecting tasks, dashboard overview, charts, and storage modules.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'تصویر ثبت‌شده از داشبورد LifeOS شامل نمای کلی فعالیت‌ها، نمودار وضعیت و بخش کارها.',
        en: 'Screenshot of the LifeOS | Life Flow productivity dashboard showing tasks and visual metrics.',
      },
      viewNote: {
        fa: 'تصویر نمای دسکتاپ ثبت‌شده در مخزن؛ مخزن کامل روی GitHub قابل بررسی است.',
        en: 'Captured desktop view from repository; source modules can be explored on GitHub.',
      },
    },
    contributorRoles: {
      'armin-panahi': {
        fa: 'معماری Event Bus و توسعه ماژول‌های داشبورد، مدیریت وظایف، رسم نمودار، ذخیره‌سازی و طراحی رابط.',
        en: 'Sole developer designing the Event Bus architecture and implementing tasks, dashboard, chart, and storage modules.',
      },
    },
    technologiesExplained: {
      JavaScript: {
        fa: 'پیاده‌سازی هسته Event Bus و ماژول‌های مستقل وظایف، نمودار، داشبورد و ذخیره‌سازی.',
        en: 'Drives the internal Event Bus pub/sub layer alongside task, chart, and persistence modules.',
      },
      HTML: {
        fa: 'ساختار بخش‌های داشبورد، پنل ایجاد وظیفه و ناحیه نمایش نمودارها.',
        en: 'Structures dashboard sections, task inputs, and chart containers.',
      },
      CSS: {
        fa: 'طراحی چیدمان کارت‌های داشبورد، وضعیت‌های پیشرفت و خوانایی بصری.',
        en: 'Styles modular dashboard cards, progress metrics, and responsive layout.',
      },
    },
    features: [
      {
        title: { fa: 'مدیریت وظایف روزمره و وضعیت انجام', en: 'Daily Task & Status Management' },
        detail: {
          fa: 'ثبت، پیگیری و به‌روزرسانی وضعیت وظایف در ماژول اختصاصی مدیریت کارها.',
          en: 'Create, track, and toggle daily activities through a dedicated task module.',
        },
      },
      {
        title: {
          fa: 'نمای داشبورد و نمودار وضعیت فعالیت‌ها',
          en: 'Overview Dashboard & Activity Charts',
        },
        detail: {
          fa: 'نمایش خلاصه پیشرفت کارها در کنار نمودار وضعیت بدون بارگذاری مجدد صفحه.',
          en: 'Visualizes task progress and activity ratios reactively inside dashboard widgets.',
        },
      },
      {
        title: { fa: 'همگام‌سازی ماژول‌ها با Event Bus', en: 'Event-Bus Module Coordination' },
        detail: {
          fa: 'تغییر یک وظیفه رویدادی منتشر می‌کند که نمودارها و ذخیره‌سازی را هم‌زمان به‌روز نگه می‌دارد.',
          en: 'Updates propagate through a pub/sub Event Bus to sync UI charts and persisted storage.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'معماری ماژولار مبتنی بر انتشار/اشتراک رویداد (Event Bus) بین لایه وظایف، داشبورد، نمودار و ذخیره‌سازی.',
        en: 'Modular publish/subscribe architecture separating state storage, task mutations, charts, and dashboard views.',
      },
      dataAndRouting: {
        fa: 'نگهداری داده‌های فعالیت‌ها در ذخیره‌سازی مرورگر و به‌روزرسانی آنی ویجت‌ها از طریق رویدادها.',
        en: 'Browser storage persists task lists while Event Bus messages trigger reactive chart/UI redraws.',
      },
      interfaceAndConstraints: {
        fa: 'پروژه سمت کلاینت است و لینک پیش‌نمایش آنلاین زنده در رکورد مخزن ثبت نشده است.',
        en: 'Client-side productivity app; no hosted live deployment URL is registered in `projects.ts`.',
      },
    },
    sourceGapsNote: {
      fa: 'نشانی نسخه آنلاین برای LifeOS در داده‌ها ثبت نشده و تصویر از خروجی مخزن ذخیره شده است.',
      en: 'No external live demo URL is recorded; full source code is available in the repository.',
    },
  },
  'sam-portfolio': {
    category: {
      fa: 'وب‌سایت پورتفولیوی شخصی',
      en: 'Responsive Personal Portfolio Website',
    },
    deliveryStatus: {
      fa: 'نسخه آنلاین فعال روی GitHub Pages + مخزن کد',
      en: 'Live GitHub Pages site & verified GitHub repo',
    },
    overview: {
      introduction: {
        fa: 'وب‌سایت شخصی سام قربانی برای ارائه یکپارچه سوابق کاری و دانشگاهی، معرفی پروژه‌ها و فراهم کردن امکان دانلود مستقیم رزومه در طراحی واکنش‌گرا.',
        en: 'Personal portfolio website of Sam Ghorbani showcasing career and academic credentials, engineering projects, and direct resume access in a responsive web layout.',
      },
      purposeAndNeed: {
        fa: 'گردآوری تجربه مهندسی فول‌استک، فعالیت‌های دانشگاهی و دسترسی تک‌کلیکی به فایل رزومه و مخازن در یک صفحه شخصی سریع.',
        en: 'Brings together academic background, full-stack software work, and one-click resume download in an accessible personal web hub.',
      },
      audienceAndUseCase: {
        fa: 'کارفرمایان، تیم‌های مهندسی و اساتید دانشگاهی جهت بررسی سوابق و ارتباط مستقیم.',
        en: 'Recruiters, engineering leads, and academic contacts exploring Sam’s background and repositories.',
      },
      distinctiveHighlight: {
        fa: 'چیدمان تمیز بدون وابستگی به فریمورک، ترکیب بخش‌های تحصیلات، سوابق و دانلود رزومه و انتشار مستقیم روی GitHub Pages.',
        en: 'Clean zero-dependency responsive layout connecting education, experience, projects, and downloadable resume on GitHub Pages.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'تصویر ثبت‌شده از صفحه نخست پورتفولیوی سام قربانی با بخش معرفی و دسترسی به سوابق.',
        en: 'Screenshot of Sam Ghorbani’s personal portfolio landing view.',
      },
      viewNote: {
        fa: 'تصویر نمای دسکتاپ ثبت‌شده در مخزن؛ سایت زنده روی GitHub Pages قابل مشاهده است.',
        en: 'Desktop capture from repository; live site accessible via GitHub Pages.',
      },
    },
    contributorRoles: {
      'sam-ghorbani': {
        fa: 'طراح و توسعه‌دهنده کامل پورتفولیو؛ پیاده‌سازی HTML/CSS واکنش‌گرا، تعاملات JavaScript، لینک‌های رزومه و انتشار در GitHub Pages.',
        en: 'Sole developer building semantic HTML, responsive CSS grids, interactive JS navigation, resume links, and GitHub Pages publishing.',
      },
    },
    technologiesExplained: {
      HTML: {
        fa: 'ساختار بخش‌های معرفی، تحصیلات، پروژه‌ها و دسترسی به دانلود رزومه.',
        en: 'Semantic page sections for biography, education, projects, and resume actions.',
      },
      CSS: {
        fa: 'تنظیم چیدمان واکنش‌گرا، تایپوگرافی و خوانایی کارت‌های معرفی در موبایل و دسکتاپ.',
        en: 'Responsive layout rules, typography balance, and mobile/desktop breakpoints.',
      },
      JavaScript: {
        fa: 'کنترل تعاملات صفحه، پیمایش نرم و رفتار منو و لینک‌های پروژه.',
        en: 'Interactive menu navigation, smooth UI transitions, and project link controls.',
      },
    },
    features: [
      {
        title: {
          fa: 'معرفی سوابق، تحصیلات و نمونه کارها',
          en: 'Biography, Education & Work Showcase',
        },
        detail: {
          fa: 'ارائه منظم مسیر علمی و حرفه‌ای در کنار فهرست پروژه‌های کلیدی.',
          en: 'Presents academic milestones alongside practical software projects clearly.',
        },
      },
      {
        title: { fa: 'دسترسی مستقیم به دانلود رزومه', en: 'Direct Resume Download' },
        detail: {
          fa: 'فراهم کردن لینک مستقیم دریافت رزومه در کنار پیوندهای ارتباطی.',
          en: 'Includes one-click resume file download alongside GitHub and social links.',
        },
      },
      {
        title: {
          fa: 'طراحی واکنش‌گرا و میزبانی GitHub Pages',
          en: 'Responsive Layout & GitHub Pages',
        },
        detail: {
          fa: 'نمایش متوازن در ابعاد موبایل تا دسکتاپ با استقرار مداوم.',
          en: 'Responsive breakpoints paired with static hosting on GitHub Pages.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'ساختار ایستا با HTML، CSS و JavaScript خالص بدون پیچیدگی بیلد برای دسترسی فوری.',
        en: 'Lightweight static HTML/CSS/JS build deployed cleanly via GitHub Pages.',
      },
      dataAndRouting: {
        fa: 'ناوبری بین بخش‌های صفحه و هدایت به فایل رزومه و مخازن خارجی پروژه‌ها.',
        en: 'In-page anchor sections linking externally to project demos and downloadable resume.',
      },
      interfaceAndConstraints: {
        fa: 'پورتفولیوی استاتیک تک‌صفحه‌ای با داده‌های معرفی شخصی.',
        en: 'Static personal showcase without dynamic CMS or server persistence.',
      },
    },
  },
}
