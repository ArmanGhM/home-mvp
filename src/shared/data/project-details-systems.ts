import type { ProjectDossier } from './project-dossier-types'

export const extraWebAndInteractiveDossiers: Readonly<Record<string, ProjectDossier>> = {
  'molecular-planet': {
    category: {
      fa: 'تجسم سه‌بعدی WebGL و بینایی ماشین',
      en: '3D WebGL & Hand-Gesture Visualization',
    },
    deliveryStatus: {
      fa: 'نسخه آنلاین فعال روی GitHub Pages + مخزن کد',
      en: 'Live GitHub Pages demo & verified repository',
    },
    overview: {
      introduction: {
        fa: 'سیاره مولکولی یک تجربه کاوش سه‌بعدی مولکول‌ها در مرورگر است که به جای اتکا به ماوس و کیبورد، از تشخیص ژست دست با وب‌کم برای چرخش و بزرگ‌نمایی مدل‌های Three.js استفاده می‌کند.',
        en: 'Molecular Planet is an interactive browser-based 3D molecule explorer combining Three.js WebGL rendering with real-time MediaPipe webcam hand-gesture detection for touchless rotation and zoom.',
      },
      purposeAndNeed: {
        fa: 'آزمودن و نمایش تعامل طبیعی بدون ماوس و صفحه‌کلید با اشیای سه‌بعدی علمی در محیط مرورگر وب استاندارد.',
        en: 'Explores touchless, intuitive spatial manipulation of 3D molecular models inside standard browsers without physical mouse or keyboard input.',
      },
      audienceAndUseCase: {
        fa: 'علاقه‌مندان به گرافیک سه‌بعدی وب، دانشجویان علوم و توسعه‌دهندگان تعامل انسان و کامپیوتر (HCI).',
        en: 'WebGL learners, educators, and developers exploring webcam-based spatial interaction patterns.',
      },
      distinctiveHighlight: {
        fa: 'ترکیب موتور رندر Three.js با پردازش بلادرنگ نقاط کلیدی دست توسط MediaPipe مستقیما در مرورگر.',
        en: 'Pairs Three.js WebGL scene rendering directly with real-time MediaPipe hand-landmark tracking inside the browser.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'تصویر ثبت‌شده از صحنه سه‌بعدی WebGL در سیاره مولکولی با رندر مولکول‌ها.',
        en: 'Captured WebGL scene screenshot of Molecular Planet showing rendered 3D molecular structures.',
      },
      viewNote: {
        fa: 'تصویر خروجی رندر Three.js از مخزن؛ برای کنترل با ژست دست در نسخه آنلاین اجازه دسترسی دوربین نیاز است.',
        en: 'WebGL capture from repository; live version uses webcam permission for MediaPipe gesture tracking.',
      },
    },
    contributorRoles: {
      'armin-panahi': {
        fa: 'طراحی تعامل سه‌بعدی، پیاده‌سازی صحنه Three.js و یکپارچه‌سازی تشخیص ژست دست MediaPipe در JavaScript.',
        en: 'Sole creator implementing Three.js molecular rendering, MediaPipe gesture mapping, and browser controls.',
      },
    },
    technologiesExplained: {
      'Three.js': {
        fa: 'ساخت صحنه سه‌بعدی، هندسه مولکول‌ها، نورپردازی و اعمال چرخش و بزرگ‌نمایی دوربین.',
        en: 'Manages 3D scene graph, molecular sphere/bond geometry, lighting, and camera zoom/orbit.',
      },
      MediaPipe: {
        fa: 'تشخیص لحظه‌ای دست و استخراج مختصات ژست از تصویر دوربین مرورگر.',
        en: 'Performs real-time browser hand-landmark detection from webcam frames.',
      },
      WebGL: {
        fa: 'موتور رندر سخت‌افزاری مرورگر برای اجرای نرم انیمیشن سه‌بعدی بدون افزونه.',
        en: 'Hardware-accelerated browser rendering pipeline powering smooth 60fps 3D interaction.',
      },
      JavaScript: {
        fa: 'نگاشت بردار حرکت دست به چرخش و مقیاس سه‌بعدی در حلقه رندر.',
        en: 'Maps detected hand-gesture deltas to 3D rotation and scale transforms.',
      },
      HTML: {
        fa: 'عنصر Canvas نمایش صحنه سه‌بعدی و کنترل‌های راهنمای کاربر.',
        en: 'Provides the WebGL viewport canvas, webcam video stream container, and UI overlays.',
      },
      CSS: {
        fa: 'چیدمان تمام‌صفحه محیط کاوش سه‌بعدی و نشانگرهای راهنما.',
        en: 'Full-viewport spatial framing and crisp instructional overlay styling.',
      },
    },
    features: [
      {
        title: {
          fa: 'رندر سه‌بعدی مولکول‌ها با Three.js',
          en: '3D Molecular Rendering in Three.js',
        },
        detail: {
          fa: 'نمایش مدل‌های مولکولی در فضای سه‌بعدی WebGL با عمق، سایه‌پردازی و حرکت پیوسته.',
          en: 'Renders spatial 3D molecular geometry with lighting and smooth frame updates.',
        },
      },
      {
        title: { fa: 'کنترل چرخش و بزرگ‌نمایی با ژست دست', en: 'Touchless Hand-Gesture Controls' },
        detail: {
          fa: 'تحلیل حرکت دست توسط MediaPipe برای چرخاندن یا نزدیک/دور کردن مولکول بدون ماوس.',
          en: 'Tracks hand movements via MediaPipe to rotate and zoom objects without mouse input.',
        },
      },
      {
        title: { fa: 'اجرای مستقیم در مرورگر وب', en: 'Zero-Install Browser Execution' },
        detail: {
          fa: 'نیازی به نصب نرم‌افزار جانبی ندارد و مستقیما روی GitHub Pages اجرا می‌شود.',
          en: 'Runs directly in modern browsers on GitHub Pages with no external plugins.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'حلقه‌ای هم‌زمان فریم‌های دوربین را از طریق MediaPipe پردازش کرده و مختصات تبدیل را به شیء سه‌بعدی در Three.js اعمال می‌کند.',
        en: 'A real-time loop feeds webcam frames to MediaPipe and applies smoothed transform deltas to Three.js objects.',
      },
      dataAndRouting: {
        fa: 'مدل‌های مولکولی و پیکربندی صحنه به صورت محلی در جاوااسکریپت تعریف شده‌اند.',
        en: 'Scene models and molecular coordinates live locally within client-side JavaScript.',
      },
      interfaceAndConstraints: {
        fa: 'عملکرد کنترل ژست نیازمند دوربین فعال و مرورگر دارای پشتیبانی WebGL است.',
        en: 'Gesture control requires an active camera feed and a WebGL-capable browser.',
      },
    },
  },
  'neon-air-hockey': {
    category: {
      fa: 'بازی مرورگری Canvas 2D',
      en: '2D Canvas Browser Game',
    },
    deliveryStatus: {
      fa: 'نسخه آنلاین فعال روی GitHub Pages + مخزن کد',
      en: 'Live GitHub Pages playable demo & repo',
    },
    overview: {
      introduction: {
        fa: 'Neon Air Hockey یک بازی مرورگری هاکی هوایی دوبعدی با گرافیک نئونی است که بدون تکیه بر موتورهای بازی، دو حالت تک‌نفره مقابل هوش مصنوعی CPU و دو نفره محلی را پیاده‌سازی می‌کند.',
        en: 'Neon Air Hockey is a framework-free HTML5 Canvas 2D arcade game featuring single-player matches against a CPU opponent and local two-player mode.',
      },
      purposeAndNeed: {
        fa: 'پیاده‌سازی واقعی حلقه بازی (`requestAnimationFrame`)، فیزیک برخورد دایره‌ای دیسک و راکت، و منطق حرکت حریف رایانه‌ای صرفا با فناوری‌های پایه وب.',
        en: 'Demonstrates implementing a deterministic 60fps game loop, circular collision physics, and AI paddle tracking using vanilla Canvas 2D without external game engines.',
      },
      audienceAndUseCase: {
        fa: 'بازیکنان تفریحی در مرورگر (تک‌نفره یا دو نفره روی یک دستگاه) و توسعه‌دهندگان علاقه‌مند به فیزیک بازی‌های HTML5.',
        en: 'Casual players enjoying solo CPU or local 2-player matches, plus developers studying Canvas 2D collision math.',
      },
      distinctiveHighlight: {
        fa: 'محاسبه دقیق بردار سرعت و بازتاب برخورد دیسک در Canvas 2D همراه با هر دو حالت بازی تک‌نفره و دو نفره محلی.',
        en: 'Custom 2D collision physics engine and dual-mode gameplay built purely on HTML5 Canvas without third-party libraries.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'تصویر ثبت‌شده از منوی بازی Neon Air Hockey با طراحی زمین بازی و انتخاب حالت.',
        en: 'Screenshot of the Neon Air Hockey game menu and arena styling.',
      },
      viewNote: {
        fa: 'تصویر منوی بازی از مخزن `hockey-game`؛ بازی بلافاصله در نسخه آنلاین GitHub Pages قابل اجراست.',
        en: 'Captured menu view from `hockey-game`; playable directly on GitHub Pages.',
      },
    },
    contributorRoles: {
      'armin-panahi': {
        fa: 'طراحی و برنامه‌نویسی کامل موتور بازی، فیزیک برخورد، منطق حریف CPU، کنترل دو بازیکن و رابط گرافیکی Canvas.',
        en: 'Sole game programmer crafting the Canvas 2D renderer, collision physics, CPU AI paddle logic, and menu controls.',
      },
    },
    technologiesExplained: {
      Canvas: {
        fa: 'رسم ۶۰ فریم بر ثانیه میز بازی، دیسک، ضربه‌گیرها، خط‌ها و افکت‌های نئونی.',
        en: 'Draws the air hockey rink, glowing pucks, paddles, trails, and scoreboards frame by frame.',
      },
      JavaScript: {
        fa: 'مدیریت حلقه اجرای بازی، فیزیک برخورد، بردار سرعت، امتیازدهی و کنترل CPU.',
        en: 'Implements the game loop, velocity/bounce physics, collision checks, and CPU opponent AI.',
      },
      HTML: {
        fa: 'ساختار صفحه میزبانی بوم Canvas، منوی انتخاب حالت بازی و نمایش امتیاز.',
        en: 'Hosts the game canvas element, mode selection controls, and match overlays.',
      },
      CSS: {
        fa: 'استایل‌دهی منوی شروع، پالت نئونی با کنتراست بالا و تنظیم صفحه بازی.',
        en: 'Styles game start menus, typography, and viewport centering.',
      },
    },
    features: [
      {
        title: {
          fa: 'حالت تک‌نفره مقابل CPU و دو نفره محلی',
          en: 'Single-Player vs CPU & Local 2-Player',
        },
        detail: {
          fa: 'امکان رقابت مقابل ربات رایانه‌ای یا بازی دو نفره هم‌زمان روی یک سیستم.',
          en: 'Supports solo play against an automated CPU paddle as well as shared local multiplayer.',
        },
      },
      {
        title: {
          fa: 'فیزیک برخورد و بازتاب در Canvas 2D',
          en: 'Custom 2D Collision & Bounce Physics',
        },
        detail: {
          fa: 'تشخیص دقیق برخورد دیسک با دیواره‌های میز و ضربه‌گیرها همراه با تغییر سرعت و زاویه.',
          en: 'Calculates accurate circle-to-circle and wall rebound vectors in real time.',
        },
      },
      {
        title: { fa: 'بازخورد تصویری و امتیازدهی آنی', en: 'Visual Hit Feedback & Live Scoring' },
        detail: {
          fa: 'ثبت گل‌ها، ریست دور و بازخورد گرافیکی در لحظه برخورد.',
          en: 'Provides responsive visual hit cues and real-time match score updates.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'حلقه استاندارد Update/Render در جاوااسکریپت برای تفکیک محاسبات فیزیکی هر فریم از ترسیم Canvas.',
        en: 'Clean update-then-render frame loop separating physics integration from Canvas 2D drawing.',
      },
      dataAndRouting: {
        fa: 'وضعیت بازی (امتیاز، موقعیت دیسک، سرعت و حالت انتخاب‌شده) به صورت متمرکز در حافظه اجرای بازی نگهداری می‌شود.',
        en: 'All match state—scores, velocities, positions, and active mode—updates in-memory per frame.',
      },
      interfaceAndConstraints: {
        fa: 'بازی تماما محلی و در مرورگر اجرا می‌شود (بخش آنلاین چندنفره تحت شبکه در دامنه پروژه نیست).',
        en: 'Runs locally in-browser with CPU or shared-device 2-player modes (no networked multiplayer server).',
      },
    },
  },
  'gleam-game': {
    category: {
      fa: 'بازی پازل مرورگری',
      en: 'Browser Jewel Puzzle Game',
    },
    deliveryStatus: {
      fa: 'نسخه آنلاین فعال روی GitHub Pages + مخزن کد',
      en: 'Live GitHub Pages playable demo & repo',
    },
    overview: {
      introduction: {
        fa: 'GLEAM یک بازی پازل تطبیقی در مرورگر با محوریت جواهرها است که شامل مدیریت نوبت و حرکات، محاسبه امتیاز و امکان شروع مجدد سریع بازی است.',
        en: 'GLEAM is a browser-based jewel puzzle game featuring interactive tile matching, live score calculation, and instant game restart.',
      },
      purposeAndNeed: {
        fa: 'ساخت یک بازی پازل تعاملی و سبک که بلافاصله در مرورگر اجرا شود و وضعیت صفحه جواهرها و امتیازات را تمیز مدیریت کند.',
        en: 'Delivers an instant-play browser puzzle board managing match detection, score updates, and board resets purely with web standards.',
      },
      audienceAndUseCase: {
        fa: 'بازیکنان بازی‌های فکری و توسعه‌دهندگانی که مدیریت وضعیت شبکه‌ای بازی‌ها با HTML/CSS/JS را بررسی می‌کنند.',
        en: 'Casual puzzle players and developers exploring browser grid game state management.',
      },
      distinctiveHighlight: {
        fa: 'منطق بازی پازل با بازخورد فوری انتخاب و امتیازدهی تنها با HTML، CSS و JavaScript خالص.',
        en: 'Clean puzzle state loop and visual match feedback implemented directly with standard HTML, CSS, and JavaScript.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'تصویر ثبت‌شده از منوی بازی پازل GLEAM با نمایش عنوان و دکمه‌های شروع.',
        en: 'Screenshot of the GLEAM jewel puzzle game menu interface.',
      },
      viewNote: {
        fa: 'تصویر منوی بازی از مخزن `gleam-game`؛ بازی زنده در GitHub Pages در دسترس است.',
        en: 'Captured menu screen; playable directly via the GitHub Pages live link.',
      },
    },
    contributorRoles: {
      'armin-panahi': {
        fa: 'طراحی و پیاده‌سازی منطق بازی، صفحه جواهرها، سیستم امتیازدهی و انتشار نسخه آنلاین.',
        en: 'Sole creator implementing puzzle mechanics, interactive board rendering, score logic, and live hosting.',
      },
    },
    technologiesExplained: {
      HTML: {
        fa: 'ایجاد ساختار صفحه بازی، پنل امتیازات، منوی شروع و دکمه‌های کنترل.',
        en: 'Structures game menus, board containers, score HUD, and restart controls.',
      },
      CSS: {
        fa: 'طراحی بصری جواهرها، جلوه‌های رنگی و حالت‌های انتخاب و حرکت.',
        en: 'Styles jewel pieces, selection states, grid board layout, and game menus.',
      },
      JavaScript: {
        fa: 'مدیریت وضعیت جدول بازی، بررسی تطبیق جواهرها، محاسبه امتیاز و ریست بازی.',
        en: 'Handles board state arrays, match evaluation, score increments, and restart flow.',
      },
    },
    features: [
      {
        title: { fa: 'منطق بازی پازل و امتیازدهی', en: 'Jewel Puzzle Mechanics & Scoring' },
        detail: {
          fa: 'تشخیص تطبیق عناصر و افزایش امتیاز بازیکن در طول هر دست بازی.',
          en: 'Evaluates matching jewel sequences and updates scores live during play.',
        },
      },
      {
        title: { fa: 'بازخورد تعاملی و منوی بازی', en: 'Interactive Visual Feedback & Game Menu' },
        detail: {
          fa: 'نمایش منوی آغاز، وضعیت جاری بازی و دکمه شروع مجدد سریع.',
          en: 'Provides clear start menu framing, selection cues, and one-click replay.',
        },
      },
      {
        title: { fa: 'اجرای سبک بدون نصب', en: 'Lightweight Instant Browser Play' },
        detail: {
          fa: 'قابل اجرا در مرورگر بدون نیاز به موتور سنگین یا دانلود فایل اجرایی.',
          en: 'Runs directly in the browser on GitHub Pages without external dependencies.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'ساختار سه‌بخشی استاندارد وب برای همگام‌سازی مدل آرایه‌ای جدول بازی با رندر عناصر در صفحه.',
        en: 'Keeps internal grid state arrays synchronized with DOM/visual tile states.',
      },
      dataAndRouting: {
        fa: 'مدیریت چرخه منو تا صفحه بازی و بازنشانی وضعیت امتیاز و شبکه در یک صفحه واحد.',
        en: 'Transitions between start screen, active puzzle board, and reset state seamlessly.',
      },
      interfaceAndConstraints: {
        fa: 'پازل تک‌نفره محلی در مرورگر؛ جدول رده‌بندی ابری سمت سرور ندارد.',
        en: 'Single-player local browser puzzle without backend leaderboards.',
      },
    },
  },
  'arisa-shop': {
    category: {
      fa: 'نمونه رابط فروشگاه آنلاین',
      en: 'Storefront Frontend Design Reference',
    },
    deliveryStatus: {
      fa: 'مخزن کد منبع در دسترس (بدون پیش‌نمایش آنلاین ثبت‌شده)',
      en: 'Source repository available (no live URL recorded)',
    },
    overview: {
      introduction: {
        fa: 'فروشگاه آریسا یک نمونه پیاده‌سازی فرانت‌اند برای نمایش صفحه فروشگاه اینترنتی با استفاده از HTML، استایل‌های CSS و اسکریپت‌های تعاملی JavaScript است.',
        en: 'Arisa Shop is a storefront frontend prototype crafted with structured HTML markup, CSS styling, and interactive JavaScript page behaviors.',
      },
      purposeAndNeed: {
        fa: 'طراحی و تمرین چیدمان بصری یک فروشگاه وب، ساختاردهی بخش‌های محصول و پیاده‌سازی رفتارهای تعاملی عناصر صفحه با وب پایه.',
        en: 'Practices e-commerce layout composition, product card hierarchy, and client-side UI interaction using core web technologies.',
      },
      audienceAndUseCase: {
        fa: 'کارفرمایان و همکاران برای مشاهده مهارت پایه‌ای پیاده‌سازی رابط فروشگاهی بدون فریمورک.',
        en: 'Reviewers inspecting foundational HTML/CSS storefront design and JavaScript DOM scripting.',
      },
      distinctiveHighlight: {
        fa: 'پیاده‌سازی خالص چیدمان و ظاهر فروشگاه با تکیه بر HTML، CSS و JavaScript بدون اتکا به ابزارهای بیلد یا فریمورک.',
        en: 'Pure HTML/CSS/JS storefront layout showcasing foundational styling and interactive scripting.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'تصویر مرجع طراحی فروشگاه آریسا ثبت‌شده در مخزن پروژه.',
        en: 'Storefront design reference screenshot captured from the `arisa-shop` repository.',
      },
      viewNote: {
        fa: 'مرجع تصویری ثبت‌شده در مخزن؛ مخزن کد شامل فایل‌های صفحه و اسکریپت است.',
        en: 'Design capture stored in repository assets; no external live deployment URL is recorded.',
      },
    },
    contributorRoles: {
      'armin-panahi': {
        fa: 'پیاده‌سازی ساختار صفحه فروشگاه، استایل‌دهی با CSS و رفتارهای تعاملی در JavaScript.',
        en: 'Author implementing the storefront HTML structure, CSS styling, and JavaScript page behaviors.',
      },
    },
    technologiesExplained: {
      HTML: {
        fa: 'چینش بخش‌های هدر فروشگاه، بنرهای معرفی و کارت‌های نمایش کالا.',
        en: 'Structures storefront header, promotional sections, and product display blocks.',
      },
      CSS: {
        fa: 'طراحی ظاهری فروشگاه، فاصله‌گذاری بخش‌ها و استایل کارت‌های محصول.',
        en: 'Handles storefront visual hierarchy, colors, and product layout spacing.',
      },
      JavaScript: {
        fa: 'افزودن تعاملات پویا به اجزای صفحه و کنترل رفتارهای رابط.',
        en: 'Drives interactive page elements and client DOM behavior.',
      },
    },
    features: [
      {
        title: { fa: 'چیدمان صفحه فروشگاه', en: 'Storefront Page Composition' },
        detail: {
          fa: 'ساختاردهی بخش‌های نمایش محصولات و ویترین صفحه نخست.',
          en: 'Organizes featured storefront bands and product showcase grids cleanly.',
        },
      },
      {
        title: { fa: 'تعاملات صفحه با JavaScript', en: 'Client-Side UI Interactions' },
        detail: {
          fa: 'کنترل رفتار عناصر صفحه بدون نیاز به کتابخانه‌های خارجی.',
          en: 'Adds interactive storefront element handling using vanilla JavaScript.',
        },
      },
      {
        title: { fa: 'کدنویسی ساده و مستقیم', en: 'Zero-Build Static Structure' },
        detail: {
          fa: 'ساختار قابل اجرای فوری با فایل‌های پایه وب.',
          en: 'Clean static files runnable directly in any web browser.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'ساختار ساده فایل‌های وب متشکل از HTML، برگه‌های استایل CSS و اسکریپت جاوااسکریپت.',
        en: 'Clean vanilla HTML, CSS, and JavaScript frontend files.',
      },
      dataAndRouting: {
        fa: 'ساختار ایستا بدون اتصال به پایگاه داده یا API سمت سرور.',
        en: 'Static frontend markup with no server API or database layer.',
      },
      interfaceAndConstraints: {
        fa: 'نمونه فرانت‌اند است؛ سبد خرید متصل به سرور یا استقرار آنلاین فعال در رکورد ثبت نشده است.',
        en: 'Frontend layout sample only; live hosting and backend checkout are not part of this entry.',
      },
    },
    sourceGapsNote: {
      fa: 'لینک دمو آنلاین در رکورد این پروژه ثبت نشده است.',
      en: 'No hosted live URL is recorded for `arisa-shop`.',
    },
  },
  kargah: {
    category: {
      fa: 'بازارگاه دوطرفه خدمات (نمونه آموزشی)',
      en: 'Two-Sided Craft Marketplace (Educational)',
    },
    deliveryStatus: {
      fa: 'نمونه آموزشی متوقف‌شده پیش از تکمیل نهایی (مخزن GitHub)',
      en: 'Paused educational full-stack prototype (source on GitHub)',
    },
    overview: {
      introduction: {
        fa: 'کارگاه (Kargah) یک نمونه آموزشی برای بازارگاه آنلاین ارتباط میان استادان صنایع دستی و هنرجویان است که با بک‌اند FastAPI و فرانت‌اند HTML/JS پیاده‌سازی شده است.',
        en: 'Kargah is an educational two-sided marketplace prototype designed to connect handicraft masters and students using a FastAPI/Pydantic backend and HTML/JS frontend.',
      },
      purposeAndNeed: {
        fa: 'فراهم کردن بستری برای معرفی استادان صنایع دستی، جستجوی تخصصی، مشاهده پروفایل‌ها و مدیریت دسته‌بندی‌ها در یک سامانه دوطرفه.',
        en: 'Addresses connecting artisan instructors with learners through searchable profiles, craft categories, and administrative management views.',
      },
      audienceAndUseCase: {
        fa: 'اساتید صنایع دستی، هنرجویان علاقه‌مند و بررسی معماری اولیه سرویس REST با FastAPI و Pydantic.',
        en: 'Handicraft instructors, learners, and reviewers inspecting FastAPI + Pydantic backend data modeling.',
      },
      distinctiveHighlight: {
        fa: 'ترکیب مدل‌های اعتبارسنجی Pydantic و اندپوینت‌های FastAPI با فرانت‌اند سبک HTML/JS و صفحات مدیریت.',
        en: 'Pairs Pydantic-validated FastAPI API schemas with lightweight HTML/JavaScript client views and admin routes.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'نمای ساختار معماری PRISM4 برای پروژه کارگاه (اسکرین‌شات محیط اجرا در مخزن ثبت نشده است).',
        en: 'PRISM4 architectural specimen for Kargah (no live UI screenshot is stored in repository assets).',
      },
      viewNote: {
        fa: 'از آنجا که این پروژه یک نمونه آموزشی متوقف‌شده پیش از تکمیل است، تصویری در دارایی‌ها ثبت نشده و لینک مخزن کد برای بررسی در دسترس قرار دارد.',
        en: 'As recorded in member bios, Kargah was paused before full completion; no screenshot or live deployment exists.',
      },
    },
    contributorRoles: {
      'amirhossein-feizi': {
        fa: 'طراح و توسعه‌دهنده نمونه فول‌استک؛ مدل‌سازی داده‌ها در FastAPI/Pydantic، طراحی دسته‌بندی‌ها، صفحات مدیریت و اتصال رابط HTML/JavaScript به سرور.',
        en: 'Creator implementing the FastAPI API routes, Pydantic data models, craft categories, management views, and HTML/JS frontend integration.',
      },
    },
    technologiesExplained: {
      Python: {
        fa: 'زبان پیاده‌سازی منطق سمت سرور، مدل‌سازی دسته‌ها و مدیریت درخواست‌های بازارگاه.',
        en: 'Backend language powering marketplace endpoints and domain entities.',
      },
      FastAPI: {
        fa: 'طراحی مسیرهای API برای معرفی استادان، جستجو، ثبت و صفحات مدیریت.',
        en: 'Builds typed REST endpoints for instructor profiles, search queries, and admin actions.',
      },
      Pydantic: {
        fa: 'تعریف اسکیما و اعتبارسنجی دقیق داده‌های استادان، هنرجویان و دسته‌های صنایع دستی.',
        en: 'Enforces strict request/response schema validation across instructor and category models.',
      },
      HTML: {
        fa: 'ساختار صفحات معرفی استادان، نمایش پروفایل و فرم‌های بخش مدیریت.',
        en: 'Page templates for craftsperson profiles, search views, and management pages.',
      },
      CSS: {
        fa: 'استایل‌دهی صفحات بازارگاه و کارت‌های معرفی استادان.',
        en: 'Visual styling for marketplace listings and instructor cards.',
      },
      JavaScript: {
        fa: 'ارسال درخواست‌های ارتباط با FastAPI و به‌روزرسانی پویا در سمت مرورگر.',
        en: 'Connects browser search/profile views to FastAPI endpoints asynchronously.',
      },
    },
    features: [
      {
        title: { fa: 'معرفی استادان و مشاهده پروفایل', en: 'Master Profiles & Showcase' },
        detail: {
          fa: 'ساختار صفحه پروفایل برای نمایش معرفی و مهارت‌های استادان صنایع دستی.',
          en: 'Dedicated profile structure displaying handicraft masters and specialties.',
        },
      },
      {
        title: { fa: 'جستجو و مدل‌سازی دسته‌بندی‌ها', en: 'Search & Craft Category Modeling' },
        detail: {
          fa: 'طبقه‌بندی رشته‌های صنایع دستی و امکان جستجو میان استادان ثبت‌شده.',
          en: 'Structured craft taxonomy paired with instructor lookup endpoints.',
        },
      },
      {
        title: {
          fa: 'API تایپ‌شده با FastAPI و صفحات مدیریت',
          en: 'FastAPI Endpoints & Management Views',
        },
        detail: {
          fa: 'اعتبارسنجی مدل‌های داده با Pydantic و تفکیک صفحات مدیریتی.',
          en: 'Pydantic-validated server models alongside dedicated administration interfaces.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'جداسازی کامل سرور Python/FastAPI از فرانت‌اند سبک HTML/CSS/JS با تکیه بر اسکیماهای Pydantic.',
        en: 'Client-server split pairing a Pydantic-typed FastAPI backend with vanilla HTML/JS pages.',
      },
      dataAndRouting: {
        fa: 'تبادل داده‌های ساختارمند از طریق APIهای FastAPI و دسته‌بندی موجودیت‌های سامانه دوطرفه.',
        en: 'REST API endpoints expose structured marketplace entities to client pages.',
      },
      interfaceAndConstraints: {
        fa: 'مطابق سابقه عضو تیم (امیرحسین فیضی)، این پروژه آموزشی پیش از تکمیل نهایی متوقف شده و نسخه آنلاین یا تصویر محیط ندارد.',
        en: 'Per member records, development paused prior to full production completion; source repo remains inspectable.',
      },
    },
    sourceGapsNote: {
      fa: 'تصویر اسکرین‌شات و لینک دمو آنلاین برای این پروژه آموزشی در مخزن موجود نیست.',
      en: 'No repository screenshot or live deployment URL exists because this educational project was paused prior to completion.',
    },
  },
  'business-card': {
    category: {
      fa: 'تمرین چیدمان و تایپوگرافی وب',
      en: 'HTML/CSS Layout Exercise',
    },
    deliveryStatus: {
      fa: 'مخزن کد منبع در دسترس (تمرین آموزشی)',
      en: 'Educational repository on GitHub (no live URL)',
    },
    overview: {
      introduction: {
        fa: 'Business Card یک تمرین آموزشی متمرکز برای طراحی و پیاده‌سازی کارت معرفی شخصی روی وب با HTML معنایی، CSS اختصاصی و فونت محلی در محیط Vite است.',
        en: 'Business Card is a focused educational exercise building a digital personal introduction card with semantic HTML, custom CSS layout, local fonts, and Vite.',
      },
      purposeAndNeed: {
        fa: 'تسلط بر اصول چیدمان CSS، ترکیب تصویر با متن معرفی و بارگذاری بهینه فونت محلی در یک واحد رابط کاربری جمع‌وجور.',
        en: 'Practices precision CSS layout alignment, profile imagery framing, and self-hosted font loading inside a clean compact card.',
      },
      audienceAndUseCase: {
        fa: 'مناسب به عنوان نمونه کار پایه برای نمایش دقت در استایل‌دهی CSS و پیکربندی فونت محلی.',
        en: 'Demonstrates foundational HTML/CSS precision and local typography bundling.',
      },
      distinctiveHighlight: {
        fa: 'استفاده از فونت محلی و دارایی‌های باندل‌شده با Vite برای اطمینان از ثبات نمایش بدون اتکا به CDN خارجی.',
        en: 'Self-hosted font integration bundled cleanly with Vite alongside bespoke CSS layout rules.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'نمای معماری PRISM4 برای تمرین Business Card (تصویر اسکرین‌شات در مخزن ثبت نشده است).',
        en: 'PRISM4 architectural specimen representing Business Card (no screenshot file stored in repository).',
      },
      viewNote: {
        fa: 'پروژه تمرین تک‌کارتی بوده و تصویر پیش‌نمایش جداگانه در دارایی‌ها ندارد.',
        en: 'Lightweight exercise repository without stored screenshot assets or live preview link.',
      },
    },
    contributorRoles: {
      'amirhossein-feizi': {
        fa: 'پیاده‌سازی کامل تمرین با HTML، CSS اختصاصی، اتصال فونت محلی و راه‌اندازی Vite.',
        en: 'Sole creator crafting semantic HTML, bespoke CSS layout, local font loading, and Vite setup.',
      },
    },
    technologiesExplained: {
      HTML: {
        fa: 'ساختار کارت معرفی، اطلاعات تماس و تصویر پروفایل.',
        en: 'Semantic markup structuring card identity, photo, and contact details.',
      },
      CSS: {
        fa: 'چیدمان دقیق عناصر داخل کارت، فاصله‌گذاری، حاشیه‌ها و بارگذاری `@font-face` محلی.',
        en: 'Controls internal card alignment, visual hierarchy, and local font-face styling.',
      },
      Vite: {
        fa: 'باندلینگ فونت، تصویر و فایل‌های صفحه برای اجرای سریع محیط توسعه و بیلد.',
        en: 'Bundles local image and font assets cleanly for development and build previews.',
      },
    },
    features: [
      {
        title: { fa: 'چیدمان دقیق کارت معرفی شخصی', en: 'Balanced Personal Card Layout' },
        detail: {
          fa: 'قرارگیری متوازن تصویر، نام، عنوان شغلی و راه‌های ارتباطی در یک قاب منسجم.',
          en: 'Aligns portrait, name, role title, and contact cues within one compact surface.',
        },
      },
      {
        title: { fa: 'استفاده از فونت محلی', en: 'Self-Hosted Local Typography' },
        detail: {
          fa: 'لود شدن فونت از دارایی‌های پروژه برای نمایش یکسان در مرورگرهای مختلف.',
          en: 'Loads local font files bundled directly inside project assets.',
        },
      },
      {
        title: { fa: 'ساخت سریع با Vite', en: 'Vite Asset Bundling' },
        detail: {
          fa: 'مدیریت ساده دارایی‌های تصویری و استایل بدون تنظیمات پیچیده.',
          en: 'Clean development experience and optimized static asset paths.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'پروژه تک‌صفحه‌ای سبک با تمرکز کامل بر اصول چیدمان CSS و تایپوگرافی.',
        en: 'Minimal single-card Vite project focused on clean CSS positioning and styling.',
      },
      dataAndRouting: {
        fa: 'اطلاعات معرفی مستقیما در ساختار HTML قرار گرفته و نیازی به روتر یا API ندارد.',
        en: 'Static introduction markup with zero routing or external API requirements.',
      },
      interfaceAndConstraints: {
        fa: 'تمرین آموزشی تک‌صفحه‌ای بدون نسخه مستقر آنلاین در رکوردهای پروژه.',
        en: 'Introductory learning project; no live demo URL or screenshot is recorded.',
      },
    },
    sourceGapsNote: {
      fa: 'اسکرین‌شات و نشانی پیش‌نمایش آنلاین برای این تمرین آموزشی ثبت نشده است.',
      en: 'No repository screenshot or live demo link exists for this educational exercise.',
    },
  },
  nasbyar: {
    category: {
      fa: 'نرم‌افزار دسکتاپ مدیریت بسته ویندوز (Electron)',
      en: 'Windows Desktop Package Manager (Electron)',
    },
    deliveryStatus: {
      fa: 'نسخه اولیه در حال توسعه و آزمون (مخزن GitHub)',
      en: 'Early development & testing prototype (GitHub repo)',
    },
    overview: {
      introduction: {
        fa: 'نصب‌یار (NasbYar) نسخه اولیه یک نرم‌افزار دسکتاپ فارسی با Electron و React است که به منظور ساده‌سازی جستجو، نصب و به‌روزرسانی نرم‌افزارهای ویندوز از طریق WinGet ساخته شده است.',
        en: 'NasbYar is an early-stage Persian desktop application built with Electron, React, and TypeScript to simplify discovering, installing, and updating Windows apps via WinGet.',
      },
      purposeAndNeed: {
        fa: 'کار با دستورات خط فرمان `winget` برای بسیاری از کاربران ویندوز دشوار است؛ نصب‌یار یک رابط گرافیکی فارسی برای مدیریت یکپارچه این بسته‌ها فراهم می‌کند.',
        en: 'Using CLI tools like `winget` creates friction for everyday Windows users; NasbYar provides an accessible Persian graphical interface over package discovery and updates.',
      },
      audienceAndUseCase: {
        fa: 'کاربران ویندوز فارسی‌زبان، تکنسین‌های پشتیبانی و توسعه‌دهندگانی که نصب سریع مجموعه‌ای از نرم‌افزارها را انجام می‌دهند.',
        en: 'Persian-speaking Windows users and system builders setting up or updating software bundles quickly.',
      },
      distinctiveHighlight: {
        fa: 'ترکیب رابط کاربری مدرن React + TypeScript در پوسته Electron همراه با لایه ارتباط تعریف‌شده به مدیر بسته بومی WinGet.',
        en: 'Bridges a modern React/TypeScript desktop UI in Electron with Windows native WinGet package orchestration.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'نمای معماری PRISM4 برای برنامه دسکتاپ نصب‌یار (تصویر رابط دسکتاپ در مخزن وب ثبت نشده است).',
        en: 'PRISM4 installer architectural specimen for NasbYar (no desktop screenshot asset is stored in this repository).',
      },
      viewNote: {
        fa: 'نصب‌یار یک برنامه دسکتاپ تحت Electron/WinGet و در مرحله توسعه و آزمون است؛ نسخه وب آنلاین برای آن وجود ندارد.',
        en: 'Desktop Electron prototype targeting Windows WinGet; not a browser-hosted web app and no screenshot is included.',
      },
    },
    contributorRoles: {
      'armin-panahi': {
        fa: 'معمار و توسعه‌دهنده پروژه؛ پیاده‌سازی پوسته Electron، رابط React و TypeScript و اتصال تعریف‌شده به دستورات WinGet.',
        en: 'Sole developer architecting the Electron shell, React/TypeScript UI, operation status flows, and WinGet integration layer.',
      },
    },
    technologiesExplained: {
      Electron: {
        fa: 'فراهم کردن پنجره دسکتاپ و پل ارتباطی امن میان رابط وب و سیستم‌عامل ویندوز برای اجرای فرآیندها.',
        en: 'Provides the native desktop container and IPC bridge executing Windows package processes.',
      },
      React: {
        fa: 'ساخت نمای کاتالوگ نرم‌افزارها، صف نصب و نمایش وضعیت عملیات به‌صورت واکنش‌گرا.',
        en: 'Powers the app catalog interface, install queues, and operation status indicators.',
      },
      TypeScript: {
        fa: 'تایپ‌گذاری وضعیت نصب، پیام‌های IPC بین فرآیند اصلی و رندرر و داده‌های بسته‌ها.',
        en: 'Enforces strict types across Electron IPC channels, package descriptors, and operation states.',
      },
      Vite: {
        fa: 'بیلد سریع لایه رندرر React درون پروژه دسکتاپ.',
        en: 'Compiles the React renderer bundle rapidly for the Electron desktop shell.',
      },
      WinGet: {
        fa: 'مدیر بسته رسمی مایکروسافت در ویندوز به عنوان موتور جستجو، نصب و ارتقای برنامه‌ها.',
        en: 'Official Windows Package Manager backend targeted for package discovery, installation, and upgrades.',
      },
    },
    features: [
      {
        title: { fa: 'رابط گرافیکی فارسی برای WinGet', en: 'Persian Graphical Layer for WinGet' },
        detail: {
          fa: 'تبدیل جستجو و انتخاب نرم‌افزارهای ویندوز از خط فرمان به رابط بصری خوانا.',
          en: 'Turns WinGet CLI package discovery into a navigable graphical app interface.',
        },
      },
      {
        title: { fa: 'مدیریت وضعیت عملیات نصب و به‌روزرسانی', en: 'Operation Status Tracking' },
        detail: {
          fa: 'نمایش مرحله و وضعیت عملیات‌های در جریان برای نصب یا بروزرسانی بسته‌ها.',
          en: 'Tracks ongoing install and update status feedback cleanly inside the React UI.',
        },
      },
      {
        title: {
          fa: 'معماری دسکتاپ Electron + TypeScript',
          en: 'Electron + TypeScript Desktop Architecture',
        },
        detail: {
          fa: 'ساختار چندفرآیندی برای تعامل کنترل‌شده رابط کاربری با دستورات سیستمی ویندوز.',
          en: 'Structured Electron main/renderer split connecting desktop UI safely with system tools.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'معماری دوفرآیندی Electron شامل لایه Main برای تعامل سیستمی با WinGet و لایه Renderer با React و TypeScript.',
        en: 'Two-process Electron architecture pairing system WinGet invocations in main with React/TS in renderer.',
      },
      dataAndRouting: {
        fa: 'داده‌های فهرست و وضعیت عملیات از طریق رابط ارتباطی تعریف‌شده بین لایه رابط و مدیر بسته ردوبدل می‌شوند.',
        en: 'Package metadata and installation progress flow across structured Electron IPC boundaries.',
      },
      interfaceAndConstraints: {
        fa: 'مطابق توضیح ثبت‌شده در `projects.ts`، این پروژه نسخه اولیه و در حال توسعه و آزمون است و روی ویندوز با WinGet اجرا می‌شود.',
        en: 'Explicitly recorded as an early-stage desktop prototype under active development/testing for Windows + WinGet.',
      },
    },
    sourceGapsNote: {
      fa: 'فایل نصاب باینری یا اسکرین‌شات محیط ویندوز در مخزن پورتفولیو ذخیره نشده و وضعیت پروژه در مرحله توسعه اولیه است.',
      en: 'No desktop screenshot or live web demo is present; inspect the source code and architecture in the GitHub repo.',
    },
  },
  'data-mining': {
    category: {
      fa: 'تحلیل داده و یادگیری ماشین (Jupyter)',
      en: 'Data Mining & ML Classification Notebooks',
    },
    deliveryStatus: {
      fa: 'مخزن نوت‌بوک‌های تحلیلی و کد Python روی GitHub',
      en: 'Analytical notebooks & Python repo on GitHub',
    },
    overview: {
      introduction: {
        fa: 'مجموعه پروژه‌های داده‌کاوی شامل دو پروژه کامل و مستند دانشگاهی است: تحلیل اکتشافی داده‌های اجاره مسکن و مقایسه دقیق شش مدل طبقه‌بندی برای پیش‌بینی تایید وام.',
        en: 'Two structured university data mining projects covering Exploratory Data Analysis (EDA) on housing rental data and benchmarking six machine learning classifiers for loan approval prediction.',
      },
      purposeAndNeed: {
        fa: 'داده‌های خام واقعی دارای مقادیر گمشده، ناهنجاری و عدم توازن هستند؛ تبدیل این داده‌ها به پیش‌بینی قابل اتکا نیازمند پیش‌پردازش، مقایسه مدل‌ها و اعتبارسنجی متقابل است.',
        en: 'Raw tabular datasets suffer from missing fields, skew, and outliers; reliable ML modeling requires rigorous cleaning, feature analysis, hyperparameter tuning, and cross-validation.',
      },
      audienceAndUseCase: {
        fa: 'اساتید، تیم‌های تحلیل داده و مهندسان یادگیری ماشین جهت بررسی خط لوله (Pipeline) کامل از EDA تا منحنی‌های ROC.',
        en: 'Data scientists, faculty reviewers, and ML engineers examining end-to-end tabular ML workflows.',
      },
      distinctiveHighlight: {
        fa: 'مقایسه سیستماتیک شش الگوریتم طبقه‌بندی همراه با تنظیم ابرپارامترها، Cross-Validation و تولید نقشه حرارتی همبستگی و منحنی‌های ROC.',
        en: 'Benchmarks six distinct classifiers with cross-validated hyperparameter tuning, correlation heatmaps, and ROC evaluation curves.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'تصویر خروجی واقعی نوت‌بوک‌ها شامل ماتریس همبستگی ویژگی‌ها و منحنی‌های ROC برای ارزیابی مدل‌های طبقه‌بندی.',
        en: 'Actual rendered correlation heatmap and ROC comparison curves extracted directly from the data mining notebooks.',
      },
      viewNote: {
        fa: 'خروجی نمودارهای واقعی نوت‌بوک؛ کد کامل تحلیل در فایل‌های Jupyter Notebook مخزن قرار دارد.',
        en: 'Real diagnostic plots from the Jupyter notebooks; explore full notebook cells on GitHub.',
      },
    },
    contributorRoles: {
      'sam-ghorbani': {
        fa: 'پژوهش و پیاده‌سازی کامل دو نوت‌بوک داده‌کاوی؛ پاک‌سازی داده، تحلیل EDA، مصورسازی، آموزش شش مدل و تنظیم ابرپارامترها.',
        en: 'Sole author conducting data cleaning, exploratory visualization, multi-model training, cross-validation, and ROC evaluation.',
      },
    },
    technologiesExplained: {
      Python: {
        fa: 'زبان اصلی نگارش گام‌های تحلیل اکتشافی، پیش‌پردازش و ارزیابی مدل‌های یادگیری ماشین.',
        en: 'Primary scripting language powering preprocessing, pipelines, and model evaluation.',
      },
      'Jupyter Notebook': {
        fa: 'ارائه گام‌به‌گام کد، توضیحات تحلیلی، جداول خلاصه و خروجی نمودارها در محیط تعاملی.',
        en: 'Documents reproducible code blocks, markdown insights, summary tables, and inline charts.',
      },
      Pandas: {
        fa: 'بارگذاری جداول داده، مدیریت مقادیر گمشده، مهندسی ویژگی و تحلیل آماری ستون‌ها.',
        en: 'DataFrame manipulation for missing value imputation, encoding, and statistical summaries.',
      },
      NumPy: {
        fa: 'محاسبات آرایه‌ای و عددی سریع برای نرمال‌سازی و تبدیل ماتریس‌های ویژگی.',
        en: 'High-speed vectorized numerical operations supporting feature scaling and matrix math.',
      },
      'scikit-learn': {
        fa: 'آموزش شش مدل طبقه‌بندی مختلف، اعتبارسنجی متقابل (Cross-Validation)، تنظیم ابرپارامتر و محاسبه معیارهای ROC.',
        en: 'Provides the six classifier implementations, cross-validation splits, hyperparameter search, and ROC scoring.',
      },
      'Data Mining': {
        fa: 'چارچوب متدولوژیک از شناخت داده خام و کشف الگو تا ارزیابی عینی دقت مدل.',
        en: 'End-to-end knowledge discovery process from raw dataset inspection to verified model selection.',
      },
    },
    features: [
      {
        title: {
          fa: 'تحلیل اکتشافی (EDA) و پاک‌سازی داده مسکن',
          en: 'Housing Rent EDA & Data Cleaning',
        },
        detail: {
          fa: 'بررسی توزیع ویژگی‌های اجاره مسکن، شناسایی همبستگی‌ها و آماده‌سازی داده تمیز.',
          en: 'Inspects rental distributions, handles anomalies, and maps variable correlations cleanly.',
        },
      },
      {
        title: { fa: 'مقایسه شش مدل طبقه‌بندی تایید وام', en: 'Benchmarking Six Loan Classifiers' },
        detail: {
          fa: 'آموزش و مقایسه عملکرد شش الگوریتم مختلف برای پیش‌بینی تایید وام روی داده جدولی.',
          en: 'Evaluates six distinct machine learning classifiers side by side on structured loan features.',
        },
      },
      {
        title: {
          fa: 'تنظیم ابرپارامتر با Cross-Validation و منحنی ROC',
          en: 'Cross-Validated Tuning & ROC Curves',
        },
        detail: {
          fa: 'جلوگیری از بیش‌برازش با اعتبارسنجی متقابل و تحلیل بصری قدرت تفکیک مدل‌ها.',
          en: 'Uses cross-validation tuning and ROC plotting to measure genuine generalization performance.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'دو خط لوله تحلیلی مستقل در Jupyter شامل مراحل خواندن داده، پاک‌سازی، کاوش تصویری، مدل‌سازی و ارزیابی معیارها.',
        en: 'Two reproducible Jupyter pipelines progressing linearly from ingestion and cleaning through cross-validated evaluation.',
      },
      dataAndRouting: {
        fa: 'پردازش مجموعه‌داده‌های جدولی با Pandas و NumPy و تغذیه مستقیم به مدل‌های `scikit-learn`.',
        en: 'Tabular datasets flow through Pandas preprocessing pipelines into scikit-learn estimators.',
      },
      interfaceAndConstraints: {
        fa: 'پروژه پژوهشی/نوت‌بوکی آفلاین است و شامل سرویس وب آنلاین یا API پیش‌بینی زنده نیست.',
        en: 'Offline analytical notebook repository without a live web inference API.',
      },
    },
    sourceGapsNote: {
      fa: 'به دلیل ماهیت نوت‌بوکی پروژه، لینک پیش‌نمایش آنلاین وب ندارد؛ نمودارهای خروجی واقعی و نوت‌بوک‌ها در مخزن موجودند.',
      en: 'Not a hosted web app; real diagnostic charts are shown above and full `.ipynb` files live in GitHub.',
    },
  },
  'computer-simulation': {
    category: {
      fa: 'مدل‌سازی آماری و شبیه‌سازی مونت‌کارلو',
      en: 'Statistical Modeling & Monte Carlo Simulation',
    },
    deliveryStatus: {
      fa: 'مخزن نوت‌بوک‌های دانشگاهی و تحلیل Python روی GitHub',
      en: 'University Python & Jupyter notebooks on GitHub',
    },
    overview: {
      introduction: {
        fa: 'پروژه‌های شبیه سازی کامپیوتری دو مطالعه دانشگاهی است که به مدل‌سازی سری زمانی بازدید روزانه وب‌سایت و مقایسه دقیق سرعت همگرایی روش‌های Monte Carlo و Importance Sampling می‌پردازد.',
        en: 'Two academic simulation projects covering multivariate regression & time-series modeling of daily website traffic alongside convergence analysis comparing standard Monte Carlo and Importance Sampling.',
      },
      purposeAndNeed: {
        fa: 'تحلیل رفتار داده‌های زمانی پرنوسان و برآورد دقیق احتمال رویدادهای نادر با روش‌های نمونه‌گیری کم‌واریانس در مدل‌سازی ریاضی و مهندسی.',
        en: 'Forecasting noisy daily traffic trends and estimating rare-event probabilities efficiently using variance-reduction sampling methods.',
      },
      audienceAndUseCase: {
        fa: 'دانشجویان و پژوهشگران حوزه‌های آمار محاسباتی، سری‌های زمانی و شبیه‌سازی تصادفی.',
        en: 'Students and practitioners reviewing time-series residual diagnostics and variance reduction in stochastic simulation.',
      },
      distinctiveHighlight: {
        fa: 'تحلیل هم‌زمان باقیمانده‌ها (Residuals) در رگرسیون سری زمانی و مقایسه تجربی واریانس بین شبیه‌سازی مونت‌کارلو و نمونه‌گیری با اهمیت.',
        en: 'Pairs rigorous residual diagnostics in time-series modeling with empirical variance comparison between Monte Carlo and Importance Sampling.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'خروجی نمودارهای واقعی شبیه‌سازی شامل روند ترافیک روزانه وب‌سایت و منحنی مقایسه همگرایی نمونه‌گیری.',
        en: 'Actual rendered plots from the simulation notebooks depicting daily website traffic fits and sampling convergence.',
      },
      viewNote: {
        fa: 'تصویر نمودارهای واقعی تولیدشده توسط Matplotlib در نوت‌بوک‌ها؛ نسخه تحت وب زنده ندارد.',
        en: 'Actual Matplotlib visualization output from repository notebooks; no hosted web URL exists.',
      },
    },
    contributorRoles: {
      'sam-ghorbani': {
        fa: 'مدل‌سازی ریاضی، پیاده‌سازی رگرسیون چندمتغیره و تحلیل سری زمانی، کدنویسی آزمایش‌های مونت‌کارلو و رسم نمودارهای تحلیلی.',
        en: 'Sole author implementing multivariate regression, time-series residual checks, Monte Carlo / Importance Sampling estimators, and Matplotlib diagnostics.',
      },
    },
    technologiesExplained: {
      Python: {
        fa: 'پیاده‌سازی الگوریتم‌های شبیه‌سازی تصادفی و پردازش بردارهای سری زمانی.',
        en: 'Core scientific scripting language executing stochastic simulations and data regressions.',
      },
      'Jupyter Notebook': {
        fa: 'مستندسازی معادلات، فرض‌های آماری، کد آزمایش و نمودارهای مقایسه همگرایی.',
        en: 'Interactive notebook format presenting mathematical setup, execution cells, and output plots.',
      },
      Pandas: {
        fa: 'مدیریت سری‌های زمانی بازدید روزانه، نمایه‌سازی تاریخ و مرتب‌سازی مشاهدات.',
        en: 'Handles date-indexed daily traffic records and tabular observation prep.',
      },
      NumPy: {
        fa: 'تولید سریع نمونه‌های تصادفی برداری برای آزمایش‌های پرتعداد شبیه‌سازی.',
        en: 'Generates vectorized random draws across high-iteration Monte Carlo runs.',
      },
      SciPy: {
        fa: 'استفاده از توزیع‌های احتمالاتی دقیق، چگالی توزیع هدف و توابع آماری.',
        en: 'Provides continuous probability distributions and density calculations for Importance Sampling.',
      },
      statsmodels: {
        fa: 'برآورد مدل‌های رگرسیون چندمتغیره و استخراج آماره‌های آزمون و تحلیل باقیمانده‌ها.',
        en: 'Fits statistical regression models and computes diagnostic residual tests.',
      },
      Matplotlib: {
        fa: 'ترسیم نمودارهای سری زمانی، باقیمانده‌ها و مقایسه بصری نرخ همگرایی روش‌ها.',
        en: 'Plots traffic trajectories, residual distributions, and estimator convergence charts.',
      },
    },
    features: [
      {
        title: {
          fa: 'مدل‌سازی رگرسیون و سری زمانی ترافیک وب',
          en: 'Website Traffic Regression & Time-Series Modeling',
        },
        detail: {
          fa: 'برازش رگرسیون چندمتغیره روی بازدید روزانه و بررسی دقیق فروض آماری از طریق باقیمانده‌ها.',
          en: 'Models daily visit series with multivariate regression and verifies assumptions via residual analysis.',
        },
      },
      {
        title: {
          fa: 'برآورد احتمال با مونت‌کارلو و Importance Sampling',
          en: 'Monte Carlo vs. Importance Sampling Study',
        },
        detail: {
          fa: 'مقایسه عددی و تصویری دقت و سرعت کاهش واریانس میان دو روش نمونه‌گیری.',
          en: 'Compares convergence rate and estimator variance between naive Monte Carlo and Importance Sampling.',
        },
      },
      {
        title: { fa: 'تحلیل بصری باقیمانده‌ها و همگرایی', en: 'Diagnostic & Convergence Plotting' },
        detail: {
          fa: 'تولید نمودارهای واضح Matplotlib برای تایید رفتار مدل و مقایسه تجربی خطا.',
          en: 'Generates Matplotlib charts illustrating estimator stabilization across sample counts.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'ساختار مبتنی بر دو نوت‌بوک علمی مجزا با استفاده از کتابخانه‌های استاندارد آمار محاسباتی پایتون.',
        en: 'Two dedicated scientific Python notebooks leveraging the SciPy/statsmodels ecosystem.',
      },
      dataAndRouting: {
        fa: 'داده سری زمانی بازدید با Pandas بارگذاری شده و آزمایش‌های تصادفی با توزیع‌های NumPy/SciPy اجرا می‌شوند.',
        en: 'Pandas loads empirical traffic data while NumPy/SciPy drive synthetic probability sampling.',
      },
      interfaceAndConstraints: {
        fa: 'پروژه دانشگاهی مبتنی بر نوت‌بوک است و رابط کاربری وب یا استقرار آنلاین ندارد.',
        en: 'Academic computational notebook suite with no web UI or hosted demo link.',
      },
    },
    sourceGapsNote: {
      fa: 'فقط مخزن کد و نمودارهای خروجی نوت‌بوک موجود است (اپلیکیشن وب زنده ندارد).',
      en: 'Notebook repository with real generated plots; no external web deployment exists.',
    },
  },
  'milou-email': {
    category: {
      fa: 'سرویس پیام‌رسانی ایمیل متنی (Java CLI + ORM)',
      en: 'CLI Email Service (Java, Hibernate & MySQL)',
    },
    deliveryStatus: {
      fa: 'مخزن کد منبع در دسترس (برنامه خط فرمان بدون پیش‌نمایش وب)',
      en: 'Java CLI source repository (no web UI or screenshot)',
    },
    overview: {
      introduction: {
        fa: 'Milou Email Service یک سرویس ایمیل متنی در محیط خط فرمان (CLI) است که جریان‌های کامل پیام‌رسانی شامل ثبت‌نام، ورود، ارسال، خواندن، پاسخ و ارسال مجدد (Forward) ایمیل را روی پایگاه داده رابطه ای پیاده‌سازی می‌کند.',
        en: 'Milou Email Service is a Java command-line email platform supporting user registration, login, sending, reading, replying, and forwarding messages backed by Hibernate ORM and MySQL.',
      },
      purposeAndNeed: {
        fa: 'پیاده‌سازی چرخه کامل ارتباط پیام‌رسان با نگهداری رابطه چندبه‌چند و یک‌به‌چند بین کاربران، صندوق پیام‌ها و زنجیره‌های پاسخ بدون اتکا به رابط گرافیکی.',
        en: 'Models complete multi-user email workflows, reply/forward chains, and relational message persistence cleanly inside a structured Java CLI architecture.',
      },
      audienceAndUseCase: {
        fa: 'ارزیابی طراحی مدل‌های رابطه‌ای در Java، نگاشت شیء به رابطه (ORM) با Hibernate و کار با پایگاه داده MySQL.',
        en: 'Evaluators and engineers reviewing object-relational mapping in Java with Hibernate, MySQL, and interactive CLI menus.',
      },
      distinctiveHighlight: {
        fa: 'پشتیبانی کامل از تمام جریان‌های پیام ایمیل (ارسال، پاسخ و ارسال مجدد) روی مدل رابطه‌ای Hibernate و MySQL.',
        en: 'Implements full inbox/outbox, reply, and forward messaging flows mapped cleanly onto MySQL tables via Hibernate.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'نمای ترمینال PRISM4 برای سرویس خط فرمان Milou Email Service (تصویر اسکرین‌شات در مخزن ثبت نشده است).',
        en: 'PRISM4 terminal specimen for Milou Email Service (CLI application; no screenshot recorded in repo).',
      },
      viewNote: {
        fa: 'این پروژه در محیط خط فرمان Java اجرا می‌شود؛ تصویر یا لینک دمو تحت وب در مخزن وجود ندارد.',
        en: 'Executed as a Java console application against MySQL; inspect classes and ORM entities in GitHub.',
      },
    },
    contributorRoles: {
      'sam-ghorbani': {
        fa: 'طراحی و توسعه کامل سرویس؛ مدل‌سازی کاربران و ایمیل‌ها در MySQL، پیکربندی Hibernate ORM و پیاده‌سازی منوهای تعاملی CLI.',
        en: 'Sole author designing relational user/email entities, configuring Hibernate ORM & MySQL persistence, and building CLI navigation menus.',
      },
    },
    technologiesExplained: {
      Java: {
        fa: 'زبان شیءگرای اصلی برای مدل‌سازی کاربران، ایمیل‌ها، منطق صندوق پیام و منوهای خط فرمان.',
        en: 'Object-oriented language driving domain entities, service logic, and CLI interaction flows.',
      },
      Hibernate: {
        fa: 'لایه‌ ORM برای نگاشت خودکار کلاس‌های کاربر و پیام به جداول پایگاه داده و مدیریت نشست‌ها.',
        en: 'ORM framework mapping User and Email objects seamlessly to relational database tables and transactions.',
      },
      MySQL: {
        fa: 'پایگاه داده رابطه‌ای برای ذخیره پایدار حساب‌های کاربری و پیام‌های ارسالی و دریافتی.',
        en: 'Relational SQL engine storing user credentials, inbox records, and message history.',
      },
      CLI: {
        fa: 'رابط کاربری متنی با منوهای شماره‌گذاری‌شده برای ورود، خواندن صندوق پیام و ارسال پاسخ.',
        en: 'Interactive console menu hierarchy guiding authentication, reading, replying, and forwarding.',
      },
    },
    features: [
      {
        title: { fa: 'ثبت‌نام و ورود حساب‌های کاربری', en: 'User Registration & Authentication' },
        detail: {
          fa: 'مدیریت حساب‌های مجزا در MySQL تا هر کاربر تنها به صندوق پیام‌های خود دسترسی داشته باشد.',
          en: 'Persists separate user accounts in MySQL so each user accesses their own mailbox.',
        },
      },
      {
        title: {
          fa: 'ارسال، مطالعه، پاسخ (Reply) و ارسال مجدد (Forward)',
          en: 'Send, Read, Reply & Forward Flows',
        },
        detail: {
          fa: 'پشتیبانی کامل از عملیات اصلی ایمیل با ذخیره موضوع، متن و گیرندگان در پایگاه داده.',
          en: 'Full email lifecycle storing sender, recipients, subjects, bodies, and reply/forward relations.',
        },
      },
      {
        title: { fa: 'مدل‌سازی رابطه‌ای با Hibernate', en: 'Hibernate ORM Persistence' },
        detail: {
          fa: 'تعریف موجودیت‌ها و روابط پایگاه داده با Hibernate برای جداسازی کوئری از منطق منو.',
          en: 'Decouples business workflows from raw SQL using mapped Hibernate entities.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'معماری لایه‌ای جاوا شامل مدل‌های موجودیت (Entities)، لایه دسترسی داده با Hibernate و لایه تعامل منوی خط فرمان.',
        en: 'Layered Java architecture separating Hibernate entity models, persistence sessions, and CLI controllers.',
      },
      dataAndRouting: {
        fa: 'جداول رابطه‌ای MySQL برای کاربران و ایمیل‌ها توسط Hibernate همگام و مدیریت می‌شوند و منوهای CLI کاربر را هدایت می‌کنند.',
        en: 'MySQL schema persistence handled via Hibernate sessions while interactive console prompts route commands.',
      },
      interfaceAndConstraints: {
        fa: 'سرویس محلی/تست با رابط CLI است و سرور SMTP/IMAP واقعی یا پنل وب ندارد.',
        en: 'Local CLI email simulation project using MySQL storage rather than external SMTP servers.',
      },
    },
    sourceGapsNote: {
      fa: 'به دلیل اجرای برنامه در محیط کنسول جاوا، تصویر اسکرین‌شات یا دمو تحت وب ندارد.',
      en: 'Console application without a web preview or stored screenshots.',
    },
  },
  todolist: {
    category: {
      fa: 'سرویس مدیریت پروژه و وظایف (DDD + API + CLI)',
      en: 'Task Manager (DDD, FastAPI & CLI)',
    },
    deliveryStatus: {
      fa: 'مخزن کد منبع در دسترس (بدون پیش‌نمایش وب/اسکرین‌شات)',
      en: 'Backend/CLI source repository on GitHub',
    },
    overview: {
      introduction: {
        fa: 'ToDoList یک سامانه مدیریت پروژه و وظایف مبتنی بر معماری دامنه محور (DDD) و الگوی Repository است که هم‌زمان دو رابط خط فرمان (CLI) و REST API مبتنی بر FastAPI را روی پایگاه داده PostgreSQL ارائه می‌دهد.',
        en: 'ToDoList is a project and task management system built with Domain-Driven Design (DDD) and the Repository pattern, exposing both a FastAPI REST API and CLI interface backed by PostgreSQL.',
      },
      purposeAndNeed: {
        fa: 'مدیریت پروژه‌ها، وضعیت وظایف و مهلت‌ها به‌گونه‌ای که منطق کسب‌وکار مستقل از نوع رابط کاربری (CLI یا HTTP API) و مستقل از جزئیات پایگاه داده بماند.',
        en: 'Organizes projects, task statuses, and deadlines while keeping core domain rules decoupled from both HTTP/CLI interfaces and PostgreSQL storage.',
      },
      audienceAndUseCase: {
        fa: 'توسعه‌دهندگان بک‌اند و تیم‌های فنی برای بررسی پیاده‌سازی تمیز Domain-Driven Design، Repository Pattern و Migrationهای Alembic در Python.',
        en: 'Backend engineers reviewing clean DDD boundaries, Repository abstractions, and Alembic database migrations in Python.',
      },
      distinctiveHighlight: {
        fa: 'اشتراک یک هسته دامنه واحد بین دو رابط متفاوت (CLI و REST API FastAPI) همراه با Migrationهای نسخه‌بندی‌شده Alembic.',
        en: 'Shares one unified domain and Repository core simultaneously between a FastAPI REST API and a CLI client with Alembic migrations.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'نمای ترمینال و API برای سامانه ToDoList (تصویر رابط گرافیکی در مخزن ثبت نشده است).',
        en: 'PRISM4 terminal & API specimen for ToDoList (backend/CLI project without stored screenshots).',
      },
      viewNote: {
        fa: 'پروژه متشکل از سرویس FastAPI و ابزار CLI است و تصویری در دارایی‌های تصویری پروژه ذخیره نشده است.',
        en: 'Backend API and CLI repository; no frontend screenshot or hosted URL is recorded.',
      },
    },
    contributorRoles: {
      'sam-ghorbani': {
        fa: 'معماری دامنه محور (DDD)، پیاده‌سازی Repository Pattern، مدل‌سازی PostgreSQL و Alembic، توسعه FastAPI REST API و رابط CLI.',
        en: 'Sole author designing the DDD domain core, PostgreSQL Repositories, Alembic migrations, FastAPI endpoints, and CLI interface.',
      },
    },
    technologiesExplained: {
      Python: {
        fa: 'نگارش لایه دامنه، سرویس‌ها، الگوهای Repository و دستورات خط فرمان.',
        en: 'Implements domain entities, business invariants, repository interfaces, and service orchestration.',
      },
      FastAPI: {
        fa: 'ارائه اندپوینت‌های REST API برای ایجاد و مدیریت پروژه‌ها، وظایف و مهلت‌ها.',
        en: 'Exposes clean HTTP REST endpoints for managing projects, tasks, statuses, and due dates.',
      },
      PostgreSQL: {
        fa: 'ذخیره پایدار و رابطه‌ای پروژه‌ها و وظایف با حفظ یکپارچگی ارجاعی.',
        en: 'Stores project and task entities persistently with relational foreign-key integrity.',
      },
      Alembic: {
        fa: 'مدیریت تغییرات ساختار جداول PostgreSQL به صورت گام‌به‌گام و قابل بازگشت.',
        en: 'Tracks and applies incremental schema migrations on the PostgreSQL database.',
      },
      'REST API': {
        fa: 'رابط استاندارد HTTP برای ارتباط سرویس‌های بیرونی یا تست از طریق مستندات تعاملی FastAPI.',
        en: 'Provides standard HTTP CRUD endpoints ready for external clients or API tools.',
      },
      CLI: {
        fa: 'رابط خط فرمان برای مدیریت سریع پروژه‌ها و وظایف از ترمینال.',
        en: 'Enables terminal-based task creation, updates, and deadline checks.',
      },
    },
    features: [
      {
        title: {
          fa: 'مدیریت پروژه‌ها، وظایف و مهلت زمانی',
          en: 'Projects, Task Statuses & Deadlines',
        },
        detail: {
          fa: 'پشتیبانی از تعریف پروژه، افزودن وظایف، تغییر وضعیت و ثبت مهلت انجام کار.',
          en: 'Supports grouping tasks under projects with explicit status tracking and deadlines.',
        },
      },
      {
        title: {
          fa: 'معماری دامنه محور (DDD) و الگوی Repository',
          en: 'Domain-Driven Design & Repository Pattern',
        },
        detail: {
          fa: 'جداسازی قواعد دامنه از لایه دیتابیس به کمک انتزاع مخزن (Repository).',
          en: 'Keeps core domain models isolated from database queries behind explicit Repository interfaces.',
        },
      },
      {
        title: {
          fa: 'رابط دوگانه FastAPI و CLI با Migration',
          en: 'Dual FastAPI + CLI Interfaces & Migrations',
        },
        detail: {
          fa: 'دسترسی هم‌زمان از طریق REST API و خط فرمان همراه با اسکریپت‌های Alembic برای PostgreSQL.',
          en: 'Accessible via both HTTP REST API and CLI while Alembic manages PostgreSQL schema versions.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'ساختار چندلایه مبتنی بر DDD (Domain، Repositories، Services، API/CLI Adapters) برای جلوگیری از وابستگی منطق اصلی به فریمورک.',
        en: 'Layered DDD structure separating domain entities, repository interfaces, application services, and delivery adapters.',
      },
      dataAndRouting: {
        fa: 'ذخیره‌سازی در PostgreSQL با Migrationهای Alembic و نگاشت مسیرهای REST در FastAPI در کنار دستورات CLI.',
        en: 'PostgreSQL tables evolve cleanly via Alembic migrations while FastAPI routers and CLI handlers map operations.',
      },
      interfaceAndConstraints: {
        fa: 'پروژه سمت سرور و CLI است و رابط وب یا نسخه میزبانی‌شده عمومی ندارد.',
        en: 'Backend API + CLI codebase; no frontend web app or live deployment URL is recorded.',
      },
    },
    sourceGapsNote: {
      fa: 'اسکرین‌شات و لینک نسخه آنلاین ثبت نشده است؛ کد کامل در مخزن GitHub قابل مطالعه است.',
      en: 'No UI screenshot or live web host exists; inspect the full DDD + FastAPI codebase on GitHub.',
    },
  },
  'url-shortener': {
    category: {
      fa: 'سرویس بک‌اند کوتاه‌کننده لینک (REST API)',
      en: 'Backend URL Shortener REST Service',
    },
    deliveryStatus: {
      fa: 'مخزن کد منبع در دسترس (مستندسازی شده با اسکرین‌شات Postman)',
      en: 'Backend repository verified with real Postman API screenshot',
    },
    overview: {
      introduction: {
        fa: 'URL Shortener یک سرویس بک‌اند مبتنی بر FastAPI و معماری لایه‌ای است که نشانی‌های وب بلند را به کدهای کوتاه یکتا تبدیل کرده و درخواست‌های ورودی را به URL اصلی هدایت (Redirect) می‌کند.',
        en: 'URL Shortener is a layered FastAPI backend service that turns long URLs into unique short codes, resolves redirects to original destinations, and exposes full link CRUD endpoints.',
      },
      purposeAndNeed: {
        fa: 'اشتراک‌گذاری و مدیریت نشانی‌های بلند وب در شبکه‌ها و APIها نیازمند تولید کد کوتاه یکتا، بازیابی سریع و مدیریت خطای دقیق در وضعیت‌های ناموجود یا نامعتبر است.',
        en: 'Sharing and tracking unwieldy URLs requires unique short-code generation, fast HTTP redirects, deletion management, and clean error responses.',
      },
      audienceAndUseCase: {
        fa: 'توسعه‌دهندگان بک‌اند و برنامه‌های مصرف‌کننده API که به سرویس کوتاه‌سازی و مدیریت لینک نیاز دارند.',
        en: 'Backend engineers and client apps needing reliable link-shortening and redirect REST endpoints.',
      },
      distinctiveHighlight: {
        fa: 'جداسازی دقیق لایه مدل، مخزن (Repository) و کنترلر API همراه با Migrationهای Alembic و تست واقعی درخواست/پاسخ در Postman.',
        en: 'Clean separation across model, repository, and router layers with Alembic schema migrations and verified Postman API captures.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'تصویر واقعی ارسال درخواست و دریافت پاسخ REST API سرویس کوتاه‌کننده لینک در ابزار Postman.',
        en: 'Real Postman screenshot capturing an API request and response cycle against the URL Shortener service.',
      },
      viewNote: {
        fa: 'شواهد تصویری واقعی از پاسخ API در مخزن وجود دارد؛ سرویس روی سرور عمومی مستقر نیست.',
        en: 'Authentic Postman API request/response screenshot included in repository; no public live URL is hosted.',
      },
    },
    contributorRoles: {
      'sam-ghorbani': {
        fa: 'طراحی REST API، پیاده‌سازی الگوریتم کد یکتا و منطق Redirect، لایه‌بندی مدل و مخزن و تنظیم Alembic.',
        en: 'Sole author implementing FastAPI endpoints, unique short-code redirect logic, layered models/repositories, and Alembic migrations.',
      },
    },
    technologiesExplained: {
      Python: {
        fa: 'پیاده‌سازی منطق تولید کد یکتا، اعتبارسنجی آدرس و هندلرهای هدایت HTTP.',
        en: 'Core backend language driving short-code generation, validation, and redirect logic.',
      },
      FastAPI: {
        fa: 'تعریف اندپوینت‌های ایجاد لینک کوتاه، بازیابی، حذف و Redirect همراه با مستندات OpenAPI.',
        en: 'Exposes endpoints for link creation, resolution/redirect, retrieval, and deletion with OpenAPI docs.',
      },
      Alembic: {
        fa: 'مدیریت تغییرات ساختار جداول ذخیره‌سازی لینک‌ها و کدهای کوتاه.',
        en: 'Manages schema migrations for the URL mapping persistence tables.',
      },
      'REST API': {
        fa: 'قرارداد استاندارد درخواست و پاسخ JSON همراه با کدهای وضعیت HTTP برای هدایت و خطاها.',
        en: 'Clean HTTP REST design handling JSON payloads, HTTP redirects, and 4xx error states.',
      },
    },
    features: [
      {
        title: {
          fa: 'تولید کد کوتاه یکتا و Redirect خودکار',
          en: 'Unique Short-Code Generation & Redirects',
        },
        detail: {
          fa: 'تبدیل نشانی‌های بلند به کد کوتاه منحصربه‌فرد و هدایت HTTP به نشانی مقصد.',
          en: 'Generates collision-safe short tokens and resolves incoming requests via HTTP redirect.',
        },
      },
      {
        title: {
          fa: 'مدیریت کامل چرخه لینک (ایجاد، بازیابی، حذف)',
          en: 'Full Link Lifecycle CRUD Endpoints',
        },
        detail: {
          fa: 'امکان ایجاد لینک کوتاه جدید، مشاهده اطلاعات لینک و حذف آدرس‌های غیرلازم.',
          en: 'Supports creating shortened URLs, retrieving records, and deleting links cleanly.',
        },
      },
      {
        title: {
          fa: 'معماری لایه‌ای با مدیریت خطای دقیق',
          en: 'Layered Architecture & Error Handling',
        },
        detail: {
          fa: 'تفکیک لایه مدل و مخزن از روترها برای کنترل شفاف خطاهای ورودی یا کد ناموجود.',
          en: 'Decouples database repositories from HTTP routing with explicit 404/validation error responses.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'معماری سه‌لایه در FastAPI شامل مدل داده، لایه Repository برای عملیات ذخیره و لایه روترهای REST.',
        en: 'Three-tier FastAPI backend dividing models, data repositories, and REST endpoint handlers.',
      },
      dataAndRouting: {
        fa: 'ذخیره نگاشت کد کوتاه به URL اصلی با پشتیبانی Migrationهای Alembic و هدایت در مسیر ریشه/کد.',
        en: 'Database persistence managed via Alembic migrations feeding HTTP redirect and CRUD endpoints.',
      },
      interfaceAndConstraints: {
        fa: 'پروژه تماما بک‌اند (API-only) است و توسط Postman تست شده؛ نسخه مستقر عمومی در وب ندارد.',
        en: 'API-only backend verified locally via Postman; no hosted public URL is published.',
      },
    },
    sourceGapsNote: {
      fa: 'دامنه مستقر آنلاین ندارد و پیش‌نمایش تصویری بر اساس شات واقعی Postman است.',
      en: 'No public hosted endpoint is recorded; preview shows real Postman API verification.',
    },
  },
  'cinema-reservation': {
    category: {
      fa: 'سامانه رزرواسیون و تراکنش هم‌زمان (Django)',
      en: 'Cinema Ticket Booking & Concurrency System',
    },
    deliveryStatus: {
      fa: 'مخزن کد منبع در دسترس (بدون پیش‌نمایش آنلاین/اسکرین‌شات)',
      en: 'Django + PostgreSQL repository on GitHub',
    },
    overview: {
      introduction: {
        fa: 'سامانه رزرو سینما یک وب‌اپلیکیشن بک‌اند محور با Django و PostgreSQL است که نمایش سینماها، فیلم‌ها و سانس‌ها را همراه با سیستم حساب کاربری، کیف پول مالی، کد پیگیری و جلوگیری از فروش بیش از ظرفیت پیاده‌سازی می‌کند.',
        en: 'Cinema Reservation System is a Django & PostgreSQL web application implementing cinema/film showtime listings, user accounts, digital wallet balances, tracking codes, and transaction-safe seat reservation.',
      },
      purposeAndNeed: {
        fa: 'در خرید بلیت آنلاین، درخواست‌های هم‌زمان آخرین صندلی‌های یک سانس می‌توانند باعث بیش‌فروشی (Overbooking) شوند؛ حل این مسئله نیازمند تراکنش‌های اتمیک و قفل سطح پایگاه داده است.',
        en: 'Concurrent ticket purchases for remaining seats risk race-condition overbooking; preventing this requires atomic database transactions and row-level database locks.',
      },
      audienceAndUseCase: {
        fa: 'تماشاگران سینما برای رزرو ایمن بلیت و مهندسان بک‌اند جهت بررسی الگوی مدیریت هم‌زمانی در Django و PostgreSQL.',
        en: 'Cinema patrons booking seats safely and backend engineers inspecting transactional concurrency locking in Django + PostgreSQL.',
      },
      distinctiveHighlight: {
        fa: 'ترکیب مدل کیف پول مالی کاربران با قفل تراکنشی پایگاه داده در PostgreSQL جهت تضمین عدم فروش بیش از ظرفیت سانس.',
        en: 'Combines wallet balance deductions with PostgreSQL row-level locking inside atomic transactions to guarantee zero overbooking.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'نمای ماتریس صندلی PRISM4 برای سامانه رزرو سینما (اسکرین‌شات رابط کاربری در مخزن ثبت نشده است).',
        en: 'PRISM4 seat-matrix specimen for the Cinema Reservation System (no screenshot stored in repo assets).',
      },
      viewNote: {
        fa: 'مخزن کامل بک‌اند Django و تنظیمات پنل مدیریت در GitHub موجود است؛ پیش‌نمایش زنده آنلاین ندارد.',
        en: 'Backend Django repository without hosted live preview or saved UI screenshots.',
      },
    },
    contributorRoles: {
      'sam-ghorbani': {
        fa: 'طراحی مدل‌های پایگاه داده سینما، سانس، کیف پول و رزرو؛ پیاده‌سازی تراکنش و قفل هم‌زمانی PostgreSQL و تنظیم پنل مدیریت Django.',
        en: 'Sole developer modeling cinemas, showtimes, wallets, and bookings with Django, PostgreSQL transaction locks, and admin panels.',
      },
    },
    technologiesExplained: {
      Python: {
        fa: 'پیاده‌سازی منطق رزرو، محاسبه موجودی کیف پول و تولید کدهای پیگیری یکتا.',
        en: 'Drives booking validation, wallet balance checks, and unique tracking code generation.',
      },
      Django: {
        fa: 'معماری MVT شامل مدل‌های ORM، قالب‌های وب و پنل مدیریت آماده برای اپراتورهای سینما.',
        en: 'Provides ORM models, transactional views, templating, and ready-to-use Django Admin controls.',
      },
      PostgreSQL: {
        fa: 'موتور پایگاه داده پشتیبان تراکنش‌های ACID و قفل ردیف‌ها برای جلوگیری از رزرو تکراری.',
        en: 'ACID relational database supporting atomic locking to eliminate concurrent overbooking.',
      },
      SQL: {
        fa: 'مدل‌سازی روابط جداول فیلم، سانس، صندلی و تراکنش‌های مالی کیف پول.',
        en: 'Underpins multi-table joins across films, halls, showtimes, wallets, and reservations.',
      },
      HTML: {
        fa: 'قالب‌های سمت سرور Django برای مرور فیلم‌ها، سانس‌ها و مشاهده کد پیگیری بلیت.',
        en: 'Server-rendered Django templates displaying movies, showtimes, and booking receipts.',
      },
    },
    features: [
      {
        title: {
          fa: 'مدل حساب کاربری و کیف پول داخلی',
          en: 'User Accounts & Digital Wallet Model',
        },
        detail: {
          fa: 'بررسی و کسر خودکار هزینه بلیت از موجودی کیف پول کاربر هم‌زمان با ثبت رزرو.',
          en: 'Validates and deducts ticket charges atomically against user wallet balances.',
        },
      },
      {
        title: {
          fa: 'تراکنش و قفل هم‌زمانی بدون Overbooking',
          en: 'Concurrency-Safe Atomic Seat Locking',
        },
        detail: {
          fa: 'استفاده از تراکنش و قفل پایگاه داده هنگام انتخاب سانس تا ظرفیت سانس هرگز منفی یا بیش‌فروش نشود.',
          en: 'Wraps seat capacity checks and ticket creation in database locks to prevent race conditions.',
        },
      },
      {
        title: {
          fa: 'صدور کد پیگیری و پنل مدیریت Django',
          en: 'Tracking Codes & Django Admin Management',
        },
        detail: {
          fa: 'ارائه کد پیگیری برای هر رزرو و امکان مدیریت سینماها، فیلم‌ها و سانس‌ها از پنل ادمین.',
          en: 'Issues unique booking tracking codes while letting admins manage films and halls via Django Admin.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'معماری استاندارد Django با جداسازی اپلیکیشن‌های حساب، سینما/سانس و رزرو همراه با پایگاه داده PostgreSQL.',
        en: 'Modular Django project splitting user/wallet logic, showtime models, and transactional booking flows.',
      },
      dataAndRouting: {
        fa: 'قالب‌های HTML رندرشده در سرور توسط URL Dispatcher جنگو هدایت می‌شوند و عملیات نوشتن درون بلوک‌های تراکنشی امن اجرا می‌گردند.',
        en: 'Django URL routing serves views backed by atomic PostgreSQL queries and row locks.',
      },
      interfaceAndConstraints: {
        fa: 'پروژه سرور-محور بدون استقرار آنلاین عمومی است و پرداخت از طریق شبیه‌ساز کیف پول داخلی انجام می‌شود.',
        en: 'Server-rendered application using an internal wallet model rather than external bank gateways; no public live URL.',
      },
    },
    sourceGapsNote: {
      fa: 'اسکرین‌شات محیط اجرا و لینک سرور آنلاین در مخزن ثبت نشده است.',
      en: 'No screenshots or public live deployment URL exist for this Django repository.',
    },
  },
  'skip-list': {
    category: {
      fa: 'ساختمان داده و الگوریتم (++C)',
      en: 'Probabilistic Data Structure in C++',
    },
    deliveryStatus: {
      fa: 'مخزن کد منبع ++C در دسترس (پروژه الگوریتمی)',
      en: 'C++ source repository on GitHub',
    },
    overview: {
      introduction: {
        fa: 'پروژه Skip List یک پیاده‌سازی کارآمد و دقیق از ساختمان داده احتمالاتی Skip List در زبان ++C است که علاوه‌بر عملیات استاندارد جستجو، درج و حذف، از عملیات مبتنی بر رتبه (Rank-based queries) نیز پشتیبانی می‌کند.',
        en: 'An algorithmic C++ implementation of the probabilistic Skip List supporting fast search, insertion, deletion, and O(log n) expected rank-based queries using span metadata.',
      },
      purposeAndNeed: {
        fa: 'دستیابی به کارایی لگاریتمی در مجموعه مرتب پویا بدون پیچیدگی چرخش‌های درخت‌های متوازن، همراه با امکان یافتن سریع عنصر با اندیس/رتبه مشخص.',
        en: 'Achieves expected O(log n) search and ordered rank indexing across dynamic sorted sets without complex self-balancing tree rotations.',
      },
      audienceAndUseCase: {
        fa: 'دانشجویان و مهندسان الگوریتم که به بررسی ساختمان‌داده‌های احتمالاتی، حافظه‌نگاری اشاره‌گرها و پرس‌وجوهای مرتب نیاز دارند.',
        en: 'Computer science students and algorithmic engineers studying probabilistic multi-level linked structures and rank indexing.',
      },
      distinctiveHighlight: {
        fa: 'نگهداری اطلاعات طول پرش (Span/Length) در گره‌های چندسطحی برای اجرای عملیات مبتنی بر رتبه (Select/Rank) با کارایی بالا.',
        en: 'Augments multi-level forward pointers with span length tracking so rank/order-statistic queries resolve efficiently.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'نمای گراف چندسطحی PRISM4 برای ساختار Skip List (پروژه کتابخانه‌ای/الگوریتمی ++C بدون تصویر اسکرین‌شات).',
        en: 'PRISM4 multi-level node specimen depicting Skip List levels (C++ algorithmic implementation without UI screenshot).',
      },
      viewNote: {
        fa: 'پیاده‌سازی الگوریتمی در ++C است و رابط گرافیکی وب ندارد.',
        en: 'Pure C++ algorithmic implementation; no web UI or static screenshot applies.',
      },
    },
    contributorRoles: {
      'sam-ghorbani': {
        fa: 'طراحی و پیاده‌سازی کامل ساختار گره‌های چندسطحی، تولید ارتفاع احتمالاتی، نگهداری طول مسیر برای عملیات رتبه و تحلیل پیچیدگی در ++C.',
        en: 'Sole author implementing multi-level C++ nodes, probabilistic level generation, span lengths for rank queries, and complexity analysis.',
      },
    },
    technologiesExplained: {
      'C++': {
        fa: 'پیاده‌سازی مستقیم گره‌ها، آرایه اشاره‌گرهای سطوح مختلف و مدیریت حافظه ساختار داده.',
        en: 'Implements multi-level node pointers, span counters, and deterministic memory cleanup directly.',
      },
      'Data Structures': {
        fa: 'طراحی لیست پیوندی چندلایه به عنوان جایگزین احتمالاتی درخت‌های جستجوی متوازن.',
        en: 'Layered probabilistic linked architecture achieving balanced search tree complexity.',
      },
      Algorithms: {
        fa: 'الگوریتم‌های جستجو، درج، حذف، تعیین ارتفاع تصادفی و محاسبه رتبه عناصر.',
        en: 'Search traversal, randomized level coin-flip insertion, node splicing, and rank calculations.',
      },
    },
    features: [
      {
        title: {
          fa: 'عملیات استاندارد جستجو، درج و حذف مرتب',
          en: 'Ordered Search, Insertion & Deletion',
        },
        detail: {
          fa: 'حفظ ترتیب صعودی عناصر در تمام سطوح با پیمایش سریع از بالاترین سطح به پایین.',
          en: 'Traverses top-to-bottom express lanes to insert, locate, and remove keys cleanly.',
        },
      },
      {
        title: { fa: 'پرس‌وجوی مبتنی بر رتبه (Rank Operations)', en: 'Span-Backed Rank Queries' },
        detail: {
          fa: 'ذخیره طول هر یال برای پیدا کردن سریع جایگاه یا عنصر kام در مجموعه مرتب.',
          en: 'Tracks edge step spans on each level to answer order-statistic rank lookups efficiently.',
        },
      },
      {
        title: { fa: 'تعیین ارتفاع احتمالاتی متعادل', en: 'Probabilistic Level Balancing' },
        detail: {
          fa: 'افزایش سطح گره‌ها با توزیع احتمالاتی برای دستیابی به پیچیدگی مورد انتظار O(log n).',
          en: 'Generates randomized node heights keeping average path lengths logarithmic.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'ساختار گره‌محور ++C که هر گره آرایه‌ای از اشاره‌گرهای بعدی و مقادیر طول پرش را در سطوح متغیر نگه می‌دارد.',
        en: 'C++ node architecture encapsulating variable-height forward pointer arrays and level span lengths.',
      },
      dataAndRouting: {
        fa: 'تمام عملیات به‌صورت حافظه‌محور و درون‌حافظه‌ای با پیمایش اشاره‌گرها بدون سربار فریمورک انجام می‌شود.',
        en: 'In-memory pointer traversal updating update-vectors across affected express levels.',
      },
      interfaceAndConstraints: {
        fa: 'کتابخانه و برنامه کنسولی الگوریتمی ++C است و دمو تحت وب ندارد.',
        en: 'C++ command-line/library project without a browser demo.',
      },
    },
    sourceGapsNote: {
      fa: 'پروژه الگوریتمی ++C است و خروجی گرافیکی وب در مخزن ثبت نشده است.',
      en: 'Command-line C++ data structure repository; inspect source code directly on GitHub.',
    },
  },
  autocomplete: {
    category: {
      fa: 'موتور پیشنهاد واژه با درخت Trie (++C)',
      en: 'Frequency-Ranked Trie Autocomplete in C++',
    },
    deliveryStatus: {
      fa: 'مخزن کد منبع ++C در دسترس (پروژه الگوریتمی)',
      en: 'C++ algorithmic repository on GitHub',
    },
    overview: {
      introduction: {
        fa: 'Autocomplete یک سامانه پیشنهاد خودکار واژه در زبان ++C است که با استفاده از ساختمان داده درخت پیشوندی (Trie)، واژگان را ذخیره کرده و پنج پیشنهاد مرتبط را بر اساس فراوانی جستجو رتبه‌بندی می‌کند.',
        en: 'Autocomplete is a C++ prefix-suggestion engine built with a Trie data structure that inserts words, updates usage frequencies, and returns the top five frequency-ranked completions.',
      },
      purposeAndNeed: {
        fa: 'موتورهای جستجو و ویرایشگرها باید با هر حرف تایپ‌شده فورا پیشنهادهای پرتکرار و مرتبط را بدون اسکن خطی کل فرهنگ لغت پیدا کنند.',
        en: 'Search bars need sub-linear prefix matching that prioritizes popular terms rather than scanning whole dictionaries linearly.',
      },
      audienceAndUseCase: {
        fa: 'بررسی کاربرد عملی درخت Trie در پردازش رشته، جستجوی پیشوندی و رتبه‌بندی پیشنهادها بر اساس وزن تکرار.',
        en: 'Engineers and CS reviewers studying Trie prefix traversal and frequency-weighted ranking in C++.',
      },
      distinctiveHighlight: {
        fa: 'ترکیب جستجوی سریع پیشوندی Trie با به‌روزرسانی پویای فراوانی واژه‌ها و محدودسازی هوشمند به پنج پیشنهاد برتر.',
        en: 'Combines O(L) Trie prefix lookup with dynamic frequency updates and top-5 ranked result sorting.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'نمای درختی PRISM4 برای سامانه Autocomplete (پروژه الگوریتمی ++C بدون تصویر اسکرین‌شات).',
        en: 'PRISM4 algorithmic graph specimen for Autocomplete (C++ implementation without UI screenshot).',
      },
      viewNote: {
        fa: 'پیاده‌سازی به زبان ++C بدون رابط کاربری وب است؛ سورس کد روی GitHub قرار دارد.',
        en: 'C++ algorithm project; full implementation files reside in the GitHub repository.',
      },
    },
    contributorRoles: {
      'sam-ghorbani': {
        fa: 'طراحی ساختار درخت Trie، پیاده‌سازی درج و به‌روزرسانی فراوانی کلمات، الگوریتم مرتب‌سازی و استخراج پنج پیشنهاد برتر در ++C.',
        en: 'Sole creator implementing the C++ Trie node tree, frequency updates, sorting logic, and top-5 suggestion extraction.',
      },
    },
    technologiesExplained: {
      'C++': {
        fa: 'پیاده‌سازی سریع گره‌های درخت پیشوندی، پیمایش رشته‌ها و مرتب‌سازی لیست کاندیداها.',
        en: 'Implements memory-efficient Trie traversal, string prefix slicing, and top-k candidate sorting.',
      },
      'Data Structures': {
        fa: 'استفاده از درخت Trie (درخت پیشوندی) برای اشتراک پیشوندهای مشترک و جستجوی سریع.',
        en: 'Trie prefix tree sharing common character stems across stored vocabulary.',
      },
      Algorithms: {
        fa: 'پیمایش زیر‌درخت پیشوند و رتبه‌بندی واژگان یافت‌شده بر اساس فراوانی تکرار.',
        en: 'Depth-first/subtree collection from prefix endpoints paired with frequency-based sorting.',
      },
    },
    features: [
      {
        title: {
          fa: 'درج و به‌روزرسانی فراوانی واژه‌ها',
          en: 'Word Insertion & Frequency Tracking',
        },
        detail: {
          fa: 'ثبت واژه‌های جدید در درخت و افزایش خودکار امتیاز تکرار هنگام استفاده مجدد.',
          en: 'Stores vocabulary stems in the Trie and increments word frequencies on updates.',
        },
      },
      {
        title: { fa: 'جستجوی پیشوندی سریع', en: 'Fast Prefix Matching' },
        detail: {
          fa: 'پیمایش مستقیم به گره انتهای پیشوند تایپ‌شده در زمانی متناسب با طول پیشوند.',
          en: 'Traverses straight to the prefix node in time proportional to prefix character length.',
        },
      },
      {
        title: { fa: 'نمایش پنج پیشنهاد برتر مرتب‌شده', en: 'Top-5 Ranked Suggestions' },
        detail: {
          fa: 'مرتب‌سازی نتایج زیردرخت بر اساس فراوانی و برگرداندن پنج مورد مرتبط‌تر.',
          en: 'Ranks matching completions by frequency and returns the top five results.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'ساختار گره‌محور Trie در ++C که در هر گره اشاره‌گر به حروف بعدی، نشانگر پایان کلمه و شمارنده فراوانی نگهداری می‌شود.',
        en: 'C++ Trie structure storing character branch pointers, terminal word flags, and frequency counts.',
      },
      dataAndRouting: {
        fa: 'ورودی پیشوند کاربر مسیر گره را طی کرده و واژگان زیردرخت جهت مرتب‌سازی جمع‌آوری می‌شوند.',
        en: 'Prefix strings navigate character nodes directly before gathering and sorting descendant words.',
      },
      interfaceAndConstraints: {
        fa: 'ابزار الگوریتمی/کنسولی ++C است و دارای دمو یا تصویر وب نیست.',
        en: 'C++ console/algorithmic repository without web preview hosting.',
      },
    },
    sourceGapsNote: {
      fa: 'تصویر رابط وب ندارد زیرا پیاده‌سازی متنی و الگوریتمی در ++C است.',
      en: 'Algorithmic C++ repository with no web deployment or screenshot.',
    },
  },
  'rss-reader': {
    category: {
      fa: 'جمع‌آوری و خواننده خوراک خبر (Java CLI)',
      en: 'Java CLI RSS Feed Aggregator',
    },
    deliveryStatus: {
      fa: 'مخزن کد منبع Java در دسترس (ابزار خط فرمان)',
      en: 'Java CLI repository on GitHub (no web demo)',
    },
    overview: {
      introduction: {
        fa: 'RSS Reader یک برنامه خط فرمان به زبان Java است که نشانی منابع RSS را از فایل پیکربندی می‌خواند، محتوای XML خوراک‌های خبری را با Jsoup پردازش می‌کند و پنج خبر آخر هر وب‌سایت را نمایش می‌دهد.',
        en: 'RSS Reader is a Java command-line aggregator that reads feed URLs from a local file, parses XML RSS feeds via Jsoup, and outputs the latest five articles per source.',
      },
      purposeAndNeed: {
        fa: 'دنبال کردن آخرین مطالب چند وب‌سایت خبری یا فنی از یک نقطه متمرکز بدون نیاز به باز کردن پیاپی مرورگر.',
        en: 'Aggregates fresh headlines from multiple websites into one concise terminal view without visiting each site individually.',
      },
      audienceAndUseCase: {
        fa: 'کاربران خط فرمان و بررسی کار با فایل، پردازش XML و کتابخانه Jsoup در Java.',
        en: 'Terminal users and Java developers inspecting XML parsing, file I/O, and Jsoup integration.',
      },
      distinctiveHighlight: {
        fa: 'پردازش تمیز اسناد XML خوراک‌های RSS با Jsoup و محدودسازی دقیق خروجی به آخرین پنج مطلب هر منبع.',
        en: 'Clean Jsoup XML feed parsing extracting and formatting the five most recent items per configured RSS URL.',
      },
    },
    visualPresentation: {
      caption: {
        fa: 'نمای خط فرمان PRISM4 برای RSS Reader (تصویر اسکرین‌شات در مخزن ثبت نشده است).',
        en: 'PRISM4 terminal specimen for RSS Reader (CLI utility; no screenshot recorded).',
      },
      viewNote: {
        fa: 'نرم‌افزار کنسولی Java است؛ کد منبع و منطق پردازش XML روی GitHub موجود است.',
        en: 'Java CLI tool without web hosting or image assets in this repository.',
      },
    },
    contributorRoles: {
      'sam-ghorbani': {
        fa: 'طراحی ساختار برنامه خط فرمان، خواندن فایل URLها، پیاده‌سازی پارسر XML با Jsoup و قالب‌بندی نمایش خبرها.',
        en: 'Sole author writing file URL ingestion, Jsoup XML RSS parsing, and CLI headline formatting in Java.',
      },
    },
    technologiesExplained: {
      Java: {
        fa: 'زبان اصلی پیاده‌سازی مدیریت فایل URLها، منطق دریافت فیدها و خروجی ترمینال.',
        en: 'Handles file I/O, network feed retrieval loops, and terminal text output.',
      },
      Jsoup: {
        fa: 'کتابخانه پارس کردن اسناد XML/HTML خوراک RSS برای استخراج عنوان و لینک خبرها.',
        en: 'Parses fetched XML RSS documents cleanly to extract article titles and metadata.',
      },
      XML: {
        fa: 'قالب ساختاری اسناد خوراک خبری دریافت‌شده از وب‌سایت‌ها.',
        en: 'Structured syndication document format parsed across feed channels and item tags.',
      },
      RSS: {
        fa: 'پروتکل استاندارد انتشار آخرین خبرها و مقالات وب‌سایت‌ها.',
        en: 'Web syndication standard supplying ordered headline feeds.',
      },
      CLI: {
        fa: 'محیط متنی اجرا و مشاهده خلاصه پنج خبر اخیر هر منبع.',
        en: 'Command-line interface printing concise latest-five summaries per source.',
      },
    },
    features: [
      {
        title: { fa: 'خواندن فهرست منابع از فایل محلی', en: 'File-Based Feed URL Configuration' },
        detail: {
          fa: 'دریافت نشانی چندین وب‌سایت از فایل متنی برای اضافه‌کردن آسان منابع جدید.',
          en: 'Loads target RSS endpoints from an external URL file without recompiling code.',
        },
      },
      {
        title: { fa: 'پردازش اسناد XML با Jsoup', en: 'Jsoup XML Feed Parsing' },
        detail: {
          fa: 'تجزیه دقیق تگ‌های آیتم خبری از خوراک RSS و استخراج اطلاعات کلیدی.',
          en: 'Parses XML channel items reliably using Jsoup selectors.',
        },
      },
      {
        title: { fa: 'نمایش آخرین پنج مطلب هر منبع', en: 'Latest Five Headlines Per Source' },
        detail: {
          fa: 'خلاصه‌سازی خروجی ترمینال با نمایش پنج عنوان جدید هر وب‌سایت.',
          en: 'Caps terminal output cleanly at the five newest entries for each subscribed feed.',
        },
      },
    ],
    implementation: {
      architecture: {
        fa: 'برنامه سبک جاوا شامل بخش خواندن فایل، کلاینت/پارسر XML مبتنی بر Jsoup و چاپ خروجی کنسول.',
        en: 'Focused Java utility bridging file reading, Jsoup XML parsing, and formatted stdout output.',
      },
      dataAndRouting: {
        fa: 'خواندن خط‌به‌خط نشانی‌ها از فایل و فراخوانی پارسر XML برای استخراج لیست مطالب.',
        en: 'Streams configured URLs from local file storage and fetches live XML feeds over HTTP.',
      },
      interfaceAndConstraints: {
        fa: 'ابزار خط فرمان محلی بدون رابط وب یا سرور آنلاین.',
        en: 'Console-only Java utility without web deployment.',
      },
    },
    sourceGapsNote: {
      fa: 'اسکرین‌شات خروجی کنسول و پیش‌نمایش آنلاین برای این ابزار خط فرمان ثبت نشده است.',
      en: 'No terminal screenshots or live web URL recorded; source files are on GitHub.',
    },
  },
}
