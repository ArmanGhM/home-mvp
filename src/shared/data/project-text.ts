import type { Project } from '../types/content'

export interface LocalizedProjectText {
  title: string
  summary: string
  problem: string
  solution: string
  learnings: readonly string[]
  imageAlt?: {
    fa: string
    en: string
  }
}

export const englishProjects: Record<string, LocalizedProjectText> = {
  'sam-market': {
    title: 'Sam Market',
    summary:
      'Persian online grocery store with product search, categories, and shopping cart management.',
    problem: 'Catalog browsing and item selection in an RTL storefront.',
    solution:
      'React interface with cart state management, catalog search, and containerized delivery.',
    learnings: ['Cart state management', 'Catalog search', 'Front-end build & deployment'],
    imageAlt: {
      fa: 'تصویر نمای فروشگاه اینترنتی مواد غذایی سام مارکت',
      en: 'Sam Market grocery storefront screenshot',
    },
  },
  prism4: {
    title: 'PRISM4',
    summary:
      'Collaborative four-member portfolio showcasing team profiles, resumes, projects, and technical articles.',
    problem: 'Presenting four members’ portfolios and package ownership in a single cohesive site.',
    solution:
      'Shared data contracts, reusable cards, React Router infrastructure, URL filters, and static/PDF delivery.',
    learnings: ['Team coordination', 'Routing & shared data', 'CI integration & automated release'],
    imageAlt: {
      fa: 'تصویر صفحه اصلی پورتفولیوی تیمی PRISM4',
      en: 'PRISM4 team portfolio home page screenshot',
    },
  },
  shahrava: {
    title: 'Shahrava',
    summary:
      'Bilingual world city explorer featuring interactive maps, live weather conditions, and data visualizations.',
    problem: 'Combining geographic discovery and real-time weather data for cities.',
    solution:
      'Interactive Leaflet and MapLibre maps paired with D3 charts and a bilingual Persian/English UI.',
    learnings: ['Geospatial visualization', 'Working with public APIs', 'Bilingual UI design'],
    imageAlt: {
      fa: 'تصویر رابط کاربری کاوشگر تعاملی شهرها در شهرآوا',
      en: 'Shahrava interactive city explorer screenshot',
    },
  },
  marto: {
    title: 'MARTO Supermarket',
    summary:
      'RTL online storefront with an API-connected product catalog, search, favorites, and shopping cart.',
    problem: 'Browsing catalog products while preserving route navigation and cart state.',
    solution:
      'React and TypeScript interface powered by Zustand, Fuse.js search, and Docker/Vercel deployment.',
    learnings: ['State management', 'API integration', 'Release workflow'],
    imageAlt: {
      fa: 'تصویر نمای فروشگاه آنلاین سوپرمارکت MARTO',
      en: 'MARTO grocery storefront screenshot',
    },
  },
  'strategic-shop': {
    title: 'Armin Supermarket',
    summary:
      'Persian online store with category browsing, product search, and shopping cart controls.',
    problem: 'Providing fast category access and smooth item quantity adjustments.',
    solution:
      'React and TypeScript frontend with external API data validation, Zustand, and containerized runs.',
    learnings: ['External data validation', 'Shopping state management', 'Docker execution'],
    imageAlt: {
      fa: 'تصویر کاتالوگ محصولات سوپرمارکت آرمین',
      en: 'Armin Supermarket product catalog screenshot',
    },
  },
  sabzkale: {
    title: 'Sabzkale',
    summary:
      'Persian online grocery store built with layered architecture, category filters, and cart management.',
    problem: 'Refining an e-commerce codebase into a cleaner, maintainable layered structure.',
    solution:
      'Evolved React and TypeScript implementation with separated architectural layers and runtime type guards.',
    learnings: ['Layered architecture', 'Strict TypeScript', 'Error handling'],
    imageAlt: {
      fa: 'تصویر صفحه فروشگاه مواد غذایی سبزکاله',
      en: 'Sabzkale grocery storefront screenshot',
    },
  },
  'atlas-workspace': {
    title: 'Atlas Workspace',
    summary:
      'Bilingual corporate portal prototype uniting public service pages with admin dashboards.',
    problem:
      'Bringing company service presentation and internal operational management into one portal.',
    solution:
      'React dashboard components for reports, users, and tasks with dynamic language and theme switching.',
    learnings: ['Bilingual UI', 'Admin dashboard components', 'Data visualization'],
    imageAlt: {
      fa: 'تصویر پرتال شرکتی دوزبانه Atlas Workspace',
      en: 'Atlas Workspace bilingual company portal screenshot',
    },
  },
  'startup-portal': {
    title: 'Startup Digital',
    summary:
      'Digital services web platform prototype with separate user and administrator dashboards.',
    problem:
      'Separating public landing routes, authentication views, and role-specific workspaces.',
    solution:
      'Lazy-loaded React Router routes, protected views, and admin pages with theme/i18n support.',
    learnings: [
      'Client routing',
      'Public vs. private route boundaries',
      'Locale & theme management',
    ],
    imageAlt: {
      fa: 'تصویر پلتفرم خدمات دیجیتال Startup Digital',
      en: 'Startup Digital digital twin platform screenshot',
    },
  },
  kargah: {
    title: 'Kargah',
    summary:
      'Educational marketplace prototype connecting traditional craft masters with apprentices and learners.',
    problem:
      'Enabling artisan discovery, keyword search, and profile inspection in a two-sided platform.',
    solution:
      'HTML and JavaScript frontend integrated with a FastAPI backend, typed data models, and admin views.',
    learnings: ['API design', 'Category modeling', 'Web UI to backend integration'],
  },
  'business-card': {
    title: 'Business Card',
    summary: 'Foundational HTML and CSS exercise crafting a clean personal introduction card.',
    problem: 'Presenting core personal contact and bio details inside a concise single card.',
    solution: 'Custom HTML page styled with CSS, local typography, imagery, and bundled via Vite.',
    learnings: ['CSS layout fundamentals', 'Local web fonts', 'Personal landing card design'],
  },
  nasbyar: {
    title: 'NasbYar',
    summary:
      'Early-stage Persian desktop application for managing Windows software packages through WinGet.',
    problem: 'Simplifying software discovery, installation, and updates for Windows users.',
    solution:
      'Electron desktop app with a React and TypeScript UI wired to WinGet package operations.',
    learnings: ['Desktop architecture', 'Package manager integration', 'Operation state tracking'],
  },
  'molecular-planet': {
    title: 'Molecular Planet',
    summary:
      'Interactive 3D molecular explorer controlled by real-time hand gestures in the browser.',
    problem: 'Enabling natural 3D scene manipulation without relying on a mouse or keyboard.',
    solution:
      'Real-time 3D molecular rendering in Three.js paired with MediaPipe hand-gesture tracking for rotation and zoom.',
    learnings: ['3D WebGL rendering', 'Hand-gesture recognition', 'Spatial interaction design'],
    imageAlt: {
      fa: 'تصویر مصورسازی سه بعدی مولکول ها در سیاره مولکولی',
      en: 'Molecular Planet WebGL molecular visualization',
    },
  },
  'neon-air-hockey': {
    title: 'Neon Air Hockey',
    summary:
      'Browser-based air hockey game supporting single-player CPU matches and local two-player mode.',
    problem:
      'Implementing responsive puck physics and collision mechanics without an external game engine.',
    solution:
      'Custom HTML5 Canvas 2D rendering, paddle physics, CPU opponent logic, and visual hit feedback.',
    learnings: ['Game loop architecture', 'Collision physics', 'Canvas 2D rendering'],
    imageAlt: {
      fa: 'تصویر منوی بازی مرورگری Neon Air Hockey',
      en: 'Neon Air Hockey Canvas game menu screenshot',
    },
  },
  'beauty-clinic': {
    title: 'Dr. Ali Golpour Aesthetic Clinic Website',
    summary:
      'Responsive Persian website presenting an aesthetic clinic, visual identity, and medical services.',
    problem:
      'Delivering clinic identity and service details clearly across mobile and desktop screens.',
    solution:
      'Structured semantic HTML, responsive RTL CSS layouts, and lightweight JavaScript interactions.',
    learnings: ['Mobile-first layout', 'RTL interface craft', 'Web content structuring'],
    imageAlt: {
      fa: 'تصویر بخش اصلی وب سایت کلینیک زیبایی دکتر علی گل پور',
      en: 'Beauty clinic website hero screenshot',
    },
  },
  safirsazan: {
    title: 'Safirsazan Real Estate',
    summary:
      'Multi-page real estate consultancy website with property listing discovery and filtering.',
    problem:
      'Organizing property listings with accessible search and filter controls across pages.',
    solution:
      'Multi-page HTML and CSS architecture backed by structured listing data and JavaScript filtering.',
    learnings: ['Multi-page site structure', 'Client-side listing filters', 'Responsive layout'],
    imageAlt: {
      fa: 'تصویر وب سایت مشاور املاک سفیرسازان',
      en: 'Safirsazan real estate website screenshot',
    },
  },
  'b2b-azad': {
    title: 'B2B Azad',
    summary:
      'Front-end implementation of a B2B trade platform connecting importers and distributors.',
    problem:
      'Highlighting business trade services and commercial partnership opportunities clearly.',
    solution:
      'Responsive landing interface covering company overview, trade services, and contact flows.',
    learnings: ['B2B interface layout', 'Information hierarchy', 'Responsive composition'],
    imageAlt: {
      fa: 'تصویر صفحه فرود پلتفرم تجاری B2B آزاد',
      en: 'B2B Azad marketplace landing page screenshot',
    },
  },
  'armin-portfolio': {
    title: 'Armin Panahi Portfolio',
    summary:
      'Personal portfolio website showcasing experience, technical skills, projects, and contact info.',
    problem: 'Presenting a cohesive professional identity with direct access to shipped work.',
    solution:
      'Bilingual Persian and English static site built with semantic HTML, CSS, and JavaScript.',
    learnings: ['Portfolio design', 'Professional copy structuring', 'RTL typography & layout'],
    imageAlt: {
      fa: 'تصویر صفحه معرفی و محتوای پورتفولیوی آرمین پناهی',
      en: 'Armin Panahi portfolio content screenshot',
    },
  },
  'resume-template': {
    title: 'Personal Resume Template',
    summary:
      'Customizable Persian resume and portfolio template driven from a centralized data file.',
    problem: 'Updating resume sections without manually editing individual HTML blocks.',
    solution:
      'Vite and Tailwind CSS template that generates structured sections from shared configuration data.',
    learnings: ['Data-driven rendering', 'Reusable template systems', 'RTL support'],
    imageAlt: {
      fa: 'تصویر قالب فارسی رزومه شخصی',
      en: 'Persian personal resume template screenshot',
    },
  },
  'nova-calculator': {
    title: 'NOVA Calculator',
    summary:
      'Responsive web calculator featuring calculation history, unit conversion tools, and themes.',
    problem:
      'Providing everyday calculation and unit conversion inside a fast, lightweight interface.',
    solution:
      'Modular JavaScript architecture separating math evaluation, unit conversion, local history storage, and themes.',
    learnings: ['Modular JS separation', 'Local storage persistence', 'PWA design'],
    imageAlt: {
      fa: 'تصویر رابط کاربری ماشین حساب وب NOVA Calculator',
      en: 'NOVA Calculator application screenshot',
    },
  },
  'life-flow': {
    title: 'LifeOS | Life Flow',
    summary:
      'Personal productivity dashboard for organizing daily tasks and tracking activity progress.',
    problem: 'Keeping daily routines structured and surfacing clear progress summaries.',
    solution:
      'Modular task, dashboard, chart, local persistence, and Event Bus modules in vanilla JavaScript.',
    learnings: ['Modular architecture', 'Event-driven messaging', 'Dashboard UI'],
    imageAlt: {
      fa: 'تصویر داشبورد مدیریت وظایف شخصی LifeOS',
      en: 'LifeOS personal productivity dashboard screenshot',
    },
  },
  'gleam-game': {
    title: 'GLEAM',
    summary:
      'Browser-based gem puzzle game featuring live score tracking and quick match restarts.',
    problem: 'Building an engaging playable puzzle experience directly in standard web browsers.',
    solution:
      'Interactive game logic, board state updates, and score feedback crafted with core web technologies.',
    learnings: ['Game state management', 'Interactive feedback', 'Browser game engineering'],
    imageAlt: {
      fa: 'تصویر منوی بازی پازل مرورگری GLEAM',
      en: 'GLEAM jewel puzzle game menu screenshot',
    },
  },
  'arisa-shop': {
    title: 'Arisa Shop',
    summary:
      'Storefront UI prototype built with structured HTML, custom CSS styling, and JavaScript.',
    problem: 'Creating a clean storefront presentation layout on the web.',
    solution:
      'Custom storefront layout and interactive page behaviors implemented with CSS and JavaScript.',
    learnings: ['Storefront layout', 'CSS styling', 'DOM interaction behavior'],
    imageAlt: {
      fa: 'تصویر نمای طراحی فروشگاه آریسا در مخزن پروژه',
      en: 'Arisa Shop storefront design reference from the repository',
    },
  },
  'sam-portfolio': {
    title: 'Sam Ghorbani Portfolio',
    summary:
      'Responsive personal portfolio website presenting background, education, projects, and CV download.',
    problem:
      'Showcasing academic, engineering background, and selected projects in one clear page.',
    solution:
      'Responsive HTML, CSS, and JavaScript site with project links, interactive navigation, and CV access.',
    learnings: ['Portfolio architecture', 'Responsive layout', 'GitHub Pages publishing'],
    imageAlt: {
      fa: 'تصویر صفحه اصلی پورتفولیوی سام قربانی',
      en: 'Sam Ghorbani portfolio home page screenshot',
    },
  },
  'data-mining': {
    title: 'Data Mining Projects',
    summary:
      'Two analytical studies covering housing rent modeling and loan-approval classifier evaluation.',
    problem:
      'Preparing raw tabular datasets and benchmarking machine learning models consistently.',
    solution:
      'Jupyter notebooks for EDA, cleaning, visualization, comparing six classifiers, and cross-validated tuning.',
    learnings: ['Data preprocessing', 'Exploratory data analysis', 'Model evaluation'],
    imageAlt: {
      fa: 'تصویر نقشه همبستگی و نمودارهای ROC از نوت بوک های داده کاوی',
      en: 'Actual correlation heatmap and ROC curves from the data mining notebooks',
    },
  },
  'computer-simulation': {
    title: 'Computer Simulation Projects',
    summary:
      'Academic simulation projects for daily website traffic modeling and Monte Carlo estimation.',
    problem:
      'Analyzing time-series patterns and comparing convergence across stochastic sampling techniques.',
    solution:
      'Multivariate regression, time-series residual checks, and Monte Carlo vs. Importance Sampling benchmarks.',
    learnings: ['Statistical modeling', 'Time-series analysis', 'Monte Carlo sampling'],
    imageAlt: {
      fa: 'تصویر نمودارهای تحلیل ترافیک وب سایت و نمونه گیری در پروژه شبیه سازی',
      en: 'Actual website traffic and sampling plots from the simulation notebooks',
    },
  },
  'milou-email': {
    title: 'Milou Email Service',
    summary:
      'Text-based email service supporting signup, login, sending, reading, replying, and forwarding.',
    problem:
      'Implementing complete core email messaging workflows inside a command-line interface.',
    solution:
      'Java application backed by Hibernate and MySQL with user/message models and interactive CLI menus.',
    learnings: ['Relational data modeling', 'ORM persistence', 'CLI workflow design'],
  },
  todolist: {
    title: 'ToDoList',
    summary:
      'Project and task manager offering both a command-line interface and a FastAPI REST API.',
    problem: 'Coordinating project tasks, statuses, deadlines, and persistent storage cleanly.',
    solution:
      'Domain-driven design with the Repository pattern, PostgreSQL, Alembic migrations, CLI, and REST API.',
    learnings: ['Domain-driven design', 'Repository pattern', 'Database migrations'],
  },
  'url-shortener': {
    title: 'URL Shortener',
    summary:
      'Backend service for generating short links and redirecting users to the original destination URL.',
    problem:
      'Turning long URLs into shareable short links with reliable lookup and deletion endpoints.',
    solution:
      'REST API for unique code creation, retrieval, deletion, and redirects with layered models, repositories, and migrations.',
    learnings: ['REST API design', 'Layered backend architecture', 'Error handling'],
    imageAlt: {
      fa: 'تصویر درخواست و پاسخ API سرویس کوتاه کننده لینک در Postman',
      en: 'Postman API request and response for the URL shortener',
    },
  },
  'cinema-reservation': {
    title: 'Cinema Ticket Reservation System',
    summary:
      'Ticketing platform with cinema and movie listings, showtimes, user wallets, and tracking codes.',
    problem:
      'Managing seat capacity per showtime and preventing double-booking under concurrent requests.',
    solution:
      'Django and PostgreSQL backend with wallet accounts, atomic transactions, and row-level locking on booking.',
    learnings: ['Reservation domain modeling', 'Transactions & concurrency', 'Django admin'],
  },
  'skip-list': {
    title: 'Skip List Data Structure Implementation',
    summary:
      'C++ Skip List implementation supporting search, insertion, deletion, and rank-based queries.',
    problem:
      'Supporting ordered-set lookups and rank queries efficiently via a probabilistic structure.',
    solution:
      'Multi-level linked nodes with probabilistic height generation and span widths for indexed rank lookup.',
    learnings: ['Probabilistic data structures', 'Rank-indexed operations', 'Complexity analysis'],
  },
  autocomplete: {
    title: 'Autocomplete',
    summary:
      'Prefix word suggestion engine built with a Trie structure and frequency-based ranking.',
    problem: 'Retrieving relevant completion candidates rapidly from any input prefix.',
    solution:
      'C++ Trie supporting insertion, frequency updates, sorting, and returning the top five suggestions.',
    learnings: ['Trie data structure', 'Suggestion ranking', 'String prefix processing'],
  },
  'rss-reader': {
    title: 'RSS Reader',
    summary:
      'Java command-line RSS aggregator fetching and displaying the latest articles across feeds.',
    problem: 'Collecting and browsing recent updates from multiple RSS feeds in one terminal view.',
    solution:
      'File-driven feed URL loading, Jsoup XML parsing, and displaying the latest five entries per feed.',
    learnings: ['XML parsing', 'File handling', 'CLI design'],
  },
}

export function projectText(
  project: Project,
  english: boolean,
): LocalizedProjectText & { alt: string } {
  const localized = englishProjects[project.id]
  if (!english) {
    return {
      title: project.title,
      summary: project.summary,
      problem: project.problem,
      solution: project.solution,
      learnings: project.learnings,
      alt: localized?.imageAlt?.fa ?? project.image?.alt ?? project.title,
    }
  }
  return {
    title: localized?.title ?? project.title,
    summary: localized?.summary ?? project.summary,
    problem: localized?.problem ?? project.problem,
    solution: localized?.solution ?? project.solution,
    learnings: localized?.learnings ?? project.learnings,
    alt: localized?.imageAlt?.en ?? project.image?.alt ?? localized?.title ?? project.title,
  }
}
