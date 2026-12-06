import type { Dictionary } from './types'

export const fa: Dictionary = {
  meta: {
    title: 'PRISM4 | ما تجربه‌های دیجیتال می‌سازیم',
    description: 'PRISM4 تیمی چهارنفره از توسعه‌دهندگان و طراحان است که تجربه‌های وب مدرن، سریع و در دسترس می‌سازد.',
  },
  a11y: {
    skipToContent: 'پرش به محتوای اصلی',
    mainNav: 'منوی اصلی',
    footerNav: 'پیوندهای پایین صفحه',
    menu: 'منو',
    openMenu: 'باز کردن منو',
    closeMenu: 'بستن منو',
    switchLanguage: 'تغییر زبان به انگلیسی',
    switchToLight: 'تغییر به تم روشن',
    switchToDark: 'تغییر به تم تاریک',
    socialLinks: 'شبکه‌های اجتماعی',
    focusAreas: 'حوزه‌های تخصص',
    technologies: 'فناوری‌ها',
    storyVideo: 'ویدیوی داستان PRISM4',
    closeVideo: 'بستن ویدیو',
  },
  nav: {
    home: 'خانه',
    team: 'تیم',
    projects: 'پروژه‌ها',
    insights: 'مقالات',
    about: 'درباره ما',
    join: 'به تیم ما بپیوندید',
  },
  hero: {
    badge: 'به PRISM4 خوش آمدید',
    // NBSP (\u00A0) binds the last two words so a line never ends on an orphan, without text-wrap: balance
    titleLead: 'ما تجربه‌های دیجیتال\u00A0می‌سازیم',
    titleConnector: 'که ',
    titleHighlight: 'رو به جلو حرکت\u00A0می‌کنند.',
    description: 'تیمی پرشور از توسعه‌دهندگان، طراحان و حل‌کنندگان مسئله که راهکارهای نوآورانهٔ وب می‌سازند.',
    ctaPrimary: 'کاوش در کارهای ما',
    ctaSecondary: 'داستان ما را ببینید',
    stats: { members: 'عضو تیم', projects: 'پروژه تحویل‌شده', years: 'سال همکاری' },
    slider: {
      label: 'اعضای تیم PRISM4',
      stageHint: 'برای تغییر اسلاید از کلیدهای جهت‌نما استفاده کنید.',
      previous: 'اسلاید قبلی',
      next: 'اسلاید بعدی',
      pause: 'توقف پخش خودکار',
      play: 'شروع پخش خودکار',
      choose: 'انتخاب اسلاید',
      show: 'نمایش {name}، {role}',
      slideLabel: 'نمایش اسلاید {current} از {total}: {name}',
      announce: 'اسلاید {current} از {total}: {name}، {role}',
    },
  },
  about: {
    lines: ['چهار ذهن.', 'یک دیدگاه.', 'بی‌نهایت امکان.'],
    intro:
      'PRISM4 تیمی از توسعه‌دهندگان و طراحان است که تجربه‌های دیجیتال مدرن می‌سازند، با هم یاد می‌گیرند و مسئله‌های پیچیده را حل می‌کنند. همه‌چیز با یک ایدهٔ کوچک میان دوستان شروع شد و به چهار نفری رسید که عاشق ساختن، یادگرفتن و تقسیم دانش‌اند.',
    principles: [
      { title: 'طراحی', description: 'رابط‌هایی روشن و متمایز که پیش از آن‌که چشم را بگیرند، کار را راحت‌تر می‌کنند.' },
      { title: 'مهندسی', description: 'کدی تمیز، تایپ‌شده و قابل‌اتکا که با رشد محصول هم سالم می‌ماند.' },
      { title: 'تجربه', description: 'از اولین کلیک تا آخرین جزئیات؛ سریع، در دسترس و دلنشین برای همه.' },
    ],
  },
  team: {
    title: 'افراد پشت PRISM4',
    description: 'چهار نفر، چهار تخصص، یک تیم.',
    viewAll: 'مشاهده همهٔ اعضا',
    github: '{name} در گیت‌هاب',
    linkedin: '{name} در لینکدین',
    profile: 'مشاهدهٔ پروفایل {name}',
  },
  projects: {
    title: 'پروژه‌های منتخب',
    description: 'چند نمونه از کارهایی که ساخته‌ایم؛ از پلتفرم‌های اجتماعی تا ابزارهای هوش مصنوعی.',
    viewAll: 'مشاهدهٔ همهٔ پروژه‌ها',
    explore: 'مشاهدهٔ پروژه',
  },
  insights: {
    title: 'آخرین نوشته‌ها',
    description: 'ایده‌ها، نکته‌ها و روایت‌هایی از مسیر ما.',
    viewAll: 'مشاهدهٔ همهٔ نوشته‌ها',
    minRead: '{n} دقیقه مطالعه',
    read: 'ادامهٔ مطلب',
  },
  contact: {
    titleLine1: 'یک ایده دارید؟',
    titleLine2: 'بیایید آن را\u00A0بسازیم.',
    description: 'دربارهٔ ایده یا نقشی که به آن علاقه دارید برایمان بنویسید؛ ظرف دو روز کاری پاسخ می‌دهیم.',
    emailLabel: 'ایمیل',
    locationLabel: 'موقعیت',
    form: {
      label: 'فرم تماس با PRISM4',
      name: 'نام',
      email: 'ایمیل',
      message: 'پیام',
      namePlaceholder: 'نام شما',
      emailPlaceholder: 'you@example.com',
      messagePlaceholder: 'دربارهٔ ایده یا نقش مورد نظرتان بنویسید',
      submit: 'ارسال پیام',
      sending: 'در حال ارسال…',
      success: 'ممنون. به‌زودی پاسخ می‌دهیم.',
      error: 'مشکلی پیش آمد. لطفاً دوباره تلاش کنید.',
      errors: {
        nameRequired: 'نام خود را وارد کنید.',
        emailRequired: 'نشانی ایمیل خود را وارد کنید.',
        emailInvalid: 'یک ایمیل معتبر وارد کنید، مثل name@example.com.',
        messageShort: 'دست‌کم ۱۰ نویسه بنویسید تا بدانیم چطور کمک کنیم.',
      },
    },
  },
  footer: {
    tagline: 'با هم، بیشتر می‌سازیم.',
    explore: 'پیمایش',
    contactTitle: 'ارتباط با ما',
    rights: '© {year} PRISM4. همهٔ حقوق محفوظ است.',
    credit: 'طراحی و توسعه توسط تیم PRISM4.',
  },
  site: { location: 'تهران، ایران' },
  pages: {
    placeholder: 'این صفحه در بخش «{section}» ساخته می‌شود و با همین چیدمان و سیستم طراحی نمایش داده خواهد شد.',
    notFoundTitle: 'صفحه پیدا نشد',
    notFoundDescription: 'صفحه‌ای که دنبالش هستید وجود ندارد یا جابه‌جا شده است.',
    backHome: 'بازگشت به خانه',
  },
  content: {
    team: {
      'sara-ahmadi': {
        name: 'سارا احمدی',
        role: 'توسعه‌دهندهٔ فرانت‌اند',
        bio: 'طرح‌های سیستم طراحی را به رابط‌های سریع و در دسترس تبدیل می‌کند و به هر پیکسل و هر کلید اهمیت می‌دهد.',
      },
      'arman-rahimi': {
        name: 'آرمان رحیمی',
        role: 'توسعه‌دهندهٔ بک‌اند',
        bio: 'API و مدل‌های داده‌ای طراحی می‌کند که زیر بار هم قابل‌پیش‌بینی بمانند و بعدها هم راحت تغییر کنند.',
      },
      'nika-farahani': {
        name: 'نیکا فرهانی',
        role: 'طراح UI/UX',
        bio: 'زبان بصری PRISM4 را شکل می‌دهد؛ از اولین طرح‌ها تا کامپوننت‌هایی که توسعه‌دهندگان منتشر می‌کنند.',
      },
      'ali-hosseini': {
        name: 'علی حسینی',
        role: 'مهندس DevOps',
        bio: 'بیلدها را سبز و استقرارها را بی‌دردسر نگه می‌دارد؛ با پایپ‌لاین‌هایی که کل تیم به آن‌ها اعتماد دارد.',
      },
    },
    projects: {
      techsphere: {
        title: 'TechSphere',
        summary: 'پلتفرم مدرن وبلاگ فناوری با جست‌وجوی سریع، خوانش تمیز و ویرایشگری ساده برای نویسندگان.',
      },
      devconnect: { title: 'DevConnect', summary: 'کانون جامعهٔ توسعه‌دهندگان برای اشتراک پرسش، قطعه‌کد و ایده.' },
      taskflow: { title: 'TaskFlow', summary: 'اپلیکیشن هوشمند مدیریت وظایف که تیم‌های کوچک را همگام نگه می‌دارد.' },
      'ai-studio': { title: 'AI Studio', summary: 'ابزار خلاقانهٔ مبتنی بر هوش مصنوعی برای ساخت و پالایش ایده‌های بصری.' },
    },
    articles: {
      'building-scalable-react-apps': {
        title: 'ساخت اپلیکیشن‌های React مقیاس‌پذیر',
        excerpt: 'پوشه‌بندی مبتنی بر فیچر، TypeScript سخت‌گیر و مرزهایی که کدبیس را با رشد، آرام نگه می‌دارند.',
        category: 'مهندسی',
      },
      'one-design-system-four-people': {
        title: 'یک سیستم طراحی، چهار نفر',
        excerpt: 'چطور توکن‌ها و کامپوننت‌ها را به اشتراک می‌گذاریم تا تیم، پروژه‌ها و مقالات هنوز مثل یک وب‌سایت به نظر برسند.',
        category: 'طراحی',
      },
      'ci-for-a-student-team': {
        title: 'CI که یک تیم کوچک بتواند به آن اعتماد کند',
        excerpt: 'راه‌اندازی عملی GitHub Actions و Docker: بازخورد سریع، بیلد قابل‌تکرار و بدون تشریفات اضافه.',
        category: 'دواپس',
      },
    },
    slides: {
      'slide-sara': {
        caption: 'رابط‌هایی که پیش از سریع بودن، سریع حس می‌شوند.',
        focus: ['React', 'TypeScript', 'دسترس‌پذیری'],
      },
      'slide-arman': {
        caption: 'API و مدل‌های داده‌ای که در محیط واقعی بی‌دردسر می‌مانند.',
        focus: ['Node.js', 'PostgreSQL', 'تست'],
      },
      'slide-nika': {
        caption: 'سیستم‌های طراحی که محصول را یکپارچه نشان می‌دهند.',
        focus: ['Figma', 'پروتوتایپ', 'تحقیق کاربر'],
      },
      'slide-ali': {
        caption: 'پایپ‌لاین‌هایی که جمعه‌ها هم بی‌استرس منتشر می‌شوند.',
        focus: ['Docker', 'GitHub Actions', 'مانیتورینگ'],
      },
    },
  },
}
