<<<<<<< HEAD
# قرارداد زیرساخت مشترک

وضعیت: پیشنهاد قابل اجرا برای شروع توسعه؛ تأیید انسانی تیم هنوز ثبت نشده است.

## مدل‌ها و ارتباط‌ها

مرجع TypeScript: `src/shared/types/content.ts`.

- Member: شناسهٔ پایدار id، slug یکتا برای URL، نام، نقش، معرفی، مهارت، تجربه، تحصیلات، لینک‌ها و PDF اختیاری تا هنگام آماده‌شدن فایل واقعی.
- Project: id یکتا برای URL، عنوان، خلاصه، مسئله، راه‌حل، آموخته‌ها، tags و memberIds. هر memberId باید به یک عضو موجود اشاره کند. برای تحویل، حداقل یکی از links.live یا links.repository لازم است.
- Article: slug یکتا، عنوان، خلاصه، authorId موجود، تاریخ ISO مانند YYYY-MM-DD، tags و paragraphs به‌صورت متن ساده. HTML خام render نشود. تغییر قالب محتوا به Markdown باید با D هماهنگ شود.
- نام نویسنده یا سازنده در پروژه و مقاله کپی نشود؛ از اعضا استخراج شود. selectorهای مشترک برای یافتن موجودیت و محتوای هر عضو آماده‌اند.
- داده‌های production فعلاً خالی‌اند. شناسهٔ نمونه، رزومهٔ جعلی یا نام‌های فرضی وارد این آرایه‌ها نشود. نبود داده باعث 404 مسیرهای جزئیات می‌شود؛ این رفتار عمدی است.
- slug/id مسیرها کوتاه، پایدار و شامل حروف کوچک لاتین، عدد و خط تیره باشند. id اعضا از slug مستقل است. ایمیل و اطلاعات شخصی فقط با دادهٔ واقعی ارائه‌شده توسط عضو ثبت شوند.
- resumePdf مسیر فایل واقعی داخل public/resumes است؛ در تحویل نهایی هر چهار نفر باید آن را داشته باشند. لینک دانلود بدون فایل واقعی نمایش داده نشود.

## قرارداد کارت‌ها

مرجع: `src/shared/components/card-contracts.ts`. فعلاً فقط Props تعریف شده‌اند تا ظاهر و پیاده‌سازی کامل متعلق به مسئول حوزه بماند.

| کارت        | ورودی                     | مالک | رفتار مورد انتظار                              |
| ----------- | ------------------------- | ---- | ---------------------------------------------- |
| MemberCard  | member                    | B    | لینک به /team/:slug، نام، نقش و مهارت‌ها       |
| ProjectCard | project و اعضای سازندهٔ آن | C    | لینک به /projects/:id، خلاصه، tags و لینک اعضا |
| ArticleCard | article و نویسندهٔ آن      | D    | لینک به /blog/:slug، خلاصه، نویسنده و تاریخ    |

کارت‌ها از props استفاده کنند و آرایه‌های داده را مستقیماً import نکنند. صفحهٔ مصرف‌کننده داده را آماده کند. Home از همین کارت‌ها استفاده خواهد کرد. لینک‌های جداگانه داخل کارت نباید در یک لینک والد تودرتو شوند.

## استایل و Layout

- CSS ساده با CSS variables در shared/styles/tokens.css؛ بدون نصب کتابخانهٔ UI یا تعهد به طراحی نهایی.
- CSS سراسری فقط برای reset، tokenها و اجزای مشترک. سبک اختصاصی Feature با CSS Modules یا کلاس نام‌گذاری‌شدهٔ محدود نوشته شود.
- از margin-inline و padding-inline برای RTL استفاده شود؛ focus-visible حذف نشود.
- SiteLayout یک Header، منوی wrap‌شونده، main و Footer موقت دارد. A آن را به طراحی نهایی و منوی جمع‌شوندهٔ موبایل تبدیل می‌کند.
- یک h1 در هر صفحه، لینک عبور به محتوا و focus عنوان پس از تغییر مسیر وجود دارد.
- تغییر token یا Props مشترک باید با مالک حوزه و مصرف‌کنندگان آن بازبینی شود.

## Routing و مرز مسئولیت

مسیرهای خانه، اعضا، رزومه، پروژه‌ها و جزئیات، وبلاگ و جزئیات و catch-all ثبت شده‌اند. جزئیات فعلاً با پیدا کردن موجودیت، عنوان موقت یا 404 نشان می‌دهند؛ این پیاده‌سازی کامل قابلیت‌ها نیست.

React Router در Data Mode استفاده شده است. مسیرها در app/router/routes.tsx و RouterProvider در App.tsx قرار دارند. shared هیچ وابستگی به app یا features ندارد. صفحهٔ خطای غیرمنتظره جزئیات داخلی خطا را به کاربر نشان نمی‌دهد.

قرارداد فیلتر پیشنهادی C: q متن جست‌وجو، member برابر slug عضو و tag برابر برچسب. پارامتر خالی حذف شود. پیاده‌سازی فیلتر و Back/Forward بر عهدهٔ C است.

## انتشار و وظایف D

- Browser Router روی میزبان به fallback مسیرهای SPA به index.html نیاز دارد؛ در غیر این صورت Reload مسیر داخلی 404 میزبان می‌دهد.
- مقدار basename از Vite BASE_URL گرفته می‌شود. اگر GitHub Pages انتخاب شد، base و راهکار fallback باید توسط D تنظیم و آزمایش شوند.
- Dockerfile، تنظیم میزبان و production deploy فقط از main هنوز وظیفهٔ D هستند؛ در این PR انجام‌شده محسوب نمی‌شوند.
- صفحهٔ 404 کلاینت در میزبانی استاتیک لزوماً HTTP status 404 ندارد.

منابع پیاده‌سازی: [React Router routing](https://reactrouter.com/start/data/routing) و [error boundaries](https://reactrouter.com/how-to/error-boundary).
=======
# Shared foundation contracts

Status: an executable proposal for development. Team approval has not been recorded.

## Models and relationships

TypeScript source: `src/shared/types/content.ts`.

- Member: stable id, unique URL slug, name, role, biography, skills, experience, education, links and an optional PDF path until the actual file is ready.
- Project: unique URL id, title, summary, problem, solution, learnings, tags and memberIds. Every memberId must reference an existing member. Final delivery requires at least one of links.live or links.repository.
- Article: unique slug, title, summary, existing authorId, ISO date such as YYYY-MM-DD, tags and plain-text paragraphs. Do not render raw HTML. Coordinate any move to Markdown with D.
- Resolve author and contributor names from members rather than duplicating them. Shared selectors find entities and each member's content.
- Production arrays are intentionally empty. Do not insert fabricated names, resumes or sample identities. Missing records produce detail-page 404s.
- Route slugs and ids should be short, stable and contain lowercase Latin letters, numbers and hyphens. Member ids are independent of slugs. Record personal details only from information provided by members.
- resumePdf points to a real file under `public/resumes`. All four members need one for final delivery. Never display a download link to a nonexistent PDF.

## Card contracts

Member's optional `projectRole` describes responsibility within PRISM4 and appears in the portrait badge. It is separate from the professional `role` and `skills`. When absent, the badge is omitted. Skills belong on the member detail page rather than the directory card.

Source: `src/shared/components/card-contracts.ts`. Only props are defined; the feature owners retain responsibility for full implementations and appearance.

| Card        | Input                                | Owner | Expected behavior                                                                            |
| ----------- | ------------------------------------ | ----- | -------------------------------------------------------------------------------------------- |
| MemberCard  | member                               | B     | Name, role, optional project responsibility, biography, social links and link to /team/:slug |
| ProjectCard | project and its contributing members | C     | Summary, tags, member links and link to /projects/:id                                        |
| ArticleCard | article and its author               | D     | Summary, author, date and link to /blog/:slug                                                |

Cards receive props instead of importing datasets directly. The consuming page prepares the data. Home will reuse these cards. Do not nest individual links inside a parent link.

## Styling and layout

- Use the current plain CSS and variables in `src/shared/styles/tokens.css` as a neutral foundation, not a final design commitment.
- Limit global CSS to resets, tokens and shared elements. Scope feature styles with CSS Modules or specific class names.
- Use logical properties such as margin-inline and padding-inline for RTL support. Preserve focus-visible indicators.
- SiteLayout provides a temporary header, wrapping navigation, main and footer. A owns the final design and collapsible mobile navigation.
- Each page has one h1, a skip link and heading focus after route changes.
- Review token and shared prop changes with the owner and affected consumers.

## Routing and ownership

Home, members, resumes, projects, project details, blog, article details and catch-all routes exist. Detail scaffolds display the record title or 404; they are not complete product features.

React Router uses Data Mode. Routes are in `src/app/router/routes.tsx`; RouterProvider is in `src/App.tsx`. Shared modules do not depend on features or app. Unexpected-error pages do not expose internal error details.

Proposed package C filter contract: q is search text, member is the member slug, and tag is the tag value. Remove empty parameters. C owns filtering and Back/Forward behavior.

## Deployment and package D

- Browser routing needs an SPA fallback to index.html on the host; otherwise nested-route reloads can return hosting 404s.
- Router basename uses Vite BASE_URL. If GitHub Pages is selected, D must configure and test the base path and fallback.
- Dockerfile, hosting configuration and production deployment from main remain D tasks, not completed setup work.
- A client-rendered 404 on static hosting does not necessarily return HTTP status 404.

References: [React Router routing](https://reactrouter.com/start/data/routing) and [error boundaries](https://reactrouter.com/how-to/error-boundary).

Articles may include an optional 'codeExample' with a plain-text caption and code string. The detail page displays it after the paragraphs in a left-to-right code block.
>>>>>>> origin/features
