<<<<<<< HEAD
# Team Portfolio

پروژهٔ تیمی چهار نفرهٔ پایان بوت‌کمپ. این مخزن فعلاً زیرساخت شروع همکاری است؛ صفحات محصول هنوز پیاده‌سازی نشده‌اند.

## شروع کار

این دستورها پس از ادغام PR زیرساخت در `features` قابل استفاده‌اند؛ تا آن زمان فایل‌های آماده‌سازی فقط در محیط محلی هستند.

Node.js 24 و npm نصب باشد. نسخهٔ Node در `.nvmrc` ثبت شده است.
=======
# PRISM4

A four-person frontend bootcamp capstone. This repository currently provides the shared development foundation; product features are still scaffolds.

## Getting started

These instructions apply after the setup PR is merged into `features`. Until then, use the setup branch containing these files.

Install Node.js 24 and npm. The Node.js major version is recorded in `.nvmrc`.
>>>>>>> origin/features

```sh
git clone https://github.com/armin-panahi/PRISM4.git
cd PRISM4
git switch features
npm ci
npm run dev
```

<<<<<<< HEAD
| دستور                  | کاربرد                              |
| ---------------------- | ----------------------------------- |
| `npm run dev`          | سرور توسعه                          |
| `npm run typecheck`    | بررسی TypeScript                    |
| `npm run lint`         | بررسی ESLint                        |
| `npm run format`       | قالب‌بندی فایل‌ها                   |
| `npm run format:check` | بررسی قالب‌بندی                     |
| `npm run build`        | خروجی production در dist            |
| `npm run preview`      | پیش‌نمایش محلی build                |
| `npm run check`        | قالب‌بندی، lint، TypeScript و build |

## جریان شاخه‌ها

شاخه‌های کاری از `features` ساخته می‌شوند و PR اعضا به `features` می‌رود. نسخهٔ آماده با PR از `features` به `main` منتقل می‌شود؛ `main` مبنای deployment production است. دستورهای همکاری و همگام‌سازی در CONTRIBUTING.md آمده‌اند.

## ساختار و مالکیت

- `src/app`: اتصال برنامه، Router و Providerها؛ هماهنگی پکیج B.
- `src/features/home`: پکیج A؛ خانه و هویت تیم.
- `src/features/team`: پکیج B؛ اعضا و رزومه.
- `src/features/projects`: پکیج C؛ پروژه‌ها، جست‌وجو و فیلتر.
- `src/features/blog`: پکیج D؛ وبلاگ.
- `src/shared`: مدل‌ها، داده‌های خالی، selectorها، قرارداد کارت‌ها، Layout و tokenهای پایه.
- `public/resumes`: PDF واقعی هر عضو؛ فایل نمونهٔ جعلی قرار ندهید.

جزئیات همکاری در [CONTRIBUTING.md](CONTRIBUTING.md)، کارهای شروع در [docs/STARTUP.md](docs/STARTUP.md) و تصمیم‌های باز در [docs/DECISIONS.md](docs/DECISIONS.md) است.

## سهم اعضا

مسئولیت‌ها براساس تقسیم کار اعلام‌شدهٔ تیم ثبت شده‌اند. هر عضو PRهای واقعی خودش را اضافه کند؛ تعیین مسئولیت به معنی انجام‌شدن کار نیست.

| عضو | پکیج  | نام                | حوزه                                                               | PRها |
| --- | ----- | ------------------ | ------------------------------------------------------------------ | ---- |
| ۱   | ۱ / A | آرمان غلامعلی      | Home، Design System، Layout و Theme                                | —    |
| ۲   | ۲ / B | آرمین پناهی (لیدر) | Team، Resume، Routing، 404 و نسخهٔ چاپی رزومه                       | —    |
| ۳   | ۳ / C | سام قربانی         | Projects، Search، Filter، زیرساخت Vitest و Command Palette امتیازی | —    |
| ۴   | ۴ / D | امیرحسین فیضی      | Blog، Docker، CI، Deployment و هماهنگی Lighthouse                  | —    |

## وضعیت تحویل

- سایت زنده: هنوز منتشر نشده.
- چهار رزومه PDF و چهار نوشته: هنوز اضافه نشده.
- Router: React Router نصب شده؛ مسیرهای اولیه، Layout موقت و 404 پیاده‌سازی شده‌اند. صفحات قابلیت‌ها فعلاً اسکلت هستند.
- مدل داده، قرارداد کارت‌ها و استایل پایه: پیاده‌سازی پیشنهادی آمادهٔ بازبینی تیم؛ جزئیات در docs/CONTRACTS.md.
- CI: پیکربندی شده؛ موفقیت اجرای GitHub باید پس از push بررسی شود.
- Docker و استقرار: کار آغازین پکیج D.
- موعد نهایی: در سند اصلی مشخص نیست؛ از منتور دریافت شود.

الزامات اصلی شامل صفحات خانه، اعضا، رزومهٔ مشترک، پروژه‌ها و جزئیات، وبلاگ و جزئیات، 404، نمایش موبایل، دسترس‌پذیری و فیلترهای قابل اشتراک در URL است. هر عضو یک نوشتهٔ حدود ۲۵۰ کلمه و PDF خودش را آماده می‌کند.

Hero Slider انتخاب تیم است. Dark Mode، چاپ رزومه، Vitest، Command Palette، دوزبانه بودن، نوشته‌های اضافه و Lighthouse امتیازی‌اند؛ جای الزامات اصلی را نمی‌گیرند.
=======
| Command                | Purpose                                     |
| ---------------------- | ------------------------------------------- |
| `npm run dev`          | Start the development server                |
| `npm run typecheck`    | Check TypeScript                            |
| `npm run lint`         | Run ESLint                                  |
| `npm run format`       | Format files                                |
| `npm run format:check` | Check formatting                            |
| `npm run build`        | Generate the production build in dist       |
| `npm run preview`      | Preview the production build locally        |
| `npm run check`        | Run formatting, lint, type checks and build |

## Branch workflow

Create task branches from `features` and target `features` in development PRs. Release PRs go from `features` to `main`. Production deployment uses `main`. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Structure and ownership

- `src/app`: application composition, routing and providers; package B.
- `src/features/home`: home page and team identity; package A.
- `src/features/team`: members and resumes; package B.
- `src/features/projects`: projects, search and filters; package C.
- `src/features/blog`: blog; package D.
- `src/shared`: models, empty datasets, selectors, card contracts, layout and base tokens.
- `public/resumes`: real member PDFs only; do not add fabricated resumes.

See [startup tasks](docs/STARTUP.md), [decisions](docs/DECISIONS.md) and [shared contracts](docs/CONTRACTS.md).

## Team responsibilities

Assignments describe ownership, not completed contributions. Each member must add links to their actual PRs. Latin spellings of member names should be confirmed by the members.

| Member | Package | Name                     | Scope                                                                | PRs     |
| ------ | ------- | ------------------------ | -------------------------------------------------------------------- | ------- |
| 1      | A       | Arman Gholamali          | Home, design system, layout and theme                                | Pending |
| 2      | B       | Armin Panahi (team lead) | Team, resumes, routing, 404 and print resumes                        | Pending |
| 3      | C       | Sam Ghorbani             | Projects, search, filters, Vitest setup and optional command palette | Pending |
| 4      | D       | Amirhossein Feizi        | Blog, Docker, CI, deployment and Lighthouse coordination             | Pending |

## Delivery status

- Live site: not deployed.
- Four resume PDFs and four articles: not added.
- React Router: installed with initial routes, temporary layout and 404 handling.
- Data models, card contracts and base styles: proposed implementation awaiting team review.
- CI: configured; verify the GitHub run after pushing.
- Docker and deployment: initial package D tasks.
- Final deadline: unspecified in the original brief; confirm with the mentor.

Required features include home, member list, shared resume template, project list and details, blog list and details, 404 handling, responsive layouts, accessibility and shareable URL filters. Each member provides one article of about 250 words and their own resume PDF.

The hero slider is a team choice. Dark mode, print resumes, Vitest, command palette, bilingual support, extra articles and Lighthouse scores are bonus work, not substitutes for core requirements.
>>>>>>> origin/features
