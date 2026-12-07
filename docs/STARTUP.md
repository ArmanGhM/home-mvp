<<<<<<< HEAD
# کارهای شروع تیم

این فهرست محلی است؛ هنوز Issueهای GitHub ساخته نشده‌اند. برای هر مورد یک Issue کوچک با معیار پذیرش بسازید و به مسئول پکیج مربوطه assign کنید.

## لیدر

- [x] ساخت و انتشار شاخهٔ `features` از `main` با درخواست صریح لیدر.
- [ ] هماهنگی مقصد PR اعضا روی `features` و PR انتشار روی `main`.
- [ ] تنظیم انتشار production فقط از `main` با مسئول D.

- [x] ایجاد commit خالی پایهٔ مخزن.
- [ ] commit و push فایل‌های زیرساخت توسط لیدر و بازکردن PR به features.
- [ ] تأیید پذیرش دعوت هر سه عضو.
- [ ] هماهنگی بررسی زیرساخت توسط یک هم‌تیمی.
- [ ] بعد از اولین اجرای CI، فعال‌کردن محافظت `main` و `features`: PR، یک approval از غیرنویسنده و Quality checks.
- [ ] دریافت موعد قطعی از منتور.
- [x] ثبت نام و پکیج هر چهار عضو در README.
- [ ] ثبت PRهای واقعی اعضا در README.

## جلسهٔ قراردادها

- [x] انتخاب React Router توسط تیم.
- [ ] انتخاب روش استایل با تیم.
- [ ] تصویب مدل‌ها و ارتباط داده‌ها با هماهنگی B.
- [ ] تعیین قرارداد کارت‌های مشترک و مالک هر کارت.

## A — آرمان غلامعلی (عضو ۱)

- [ ] Design Tokens و Layout مشترک، منو و Footer با بررسی موبایل و کیبورد.
- [ ] خانه با داده‌های مشترک و بخش تماس.
- [ ] سپس Slider و حالت تاریک ماندگار طبق اولویت تیم.

## B — آرمین پناهی (عضو ۲، لیدر)

- [x] نصب React Router، صفحه‌های موقت و 404 برای مسیر و موجودیت نامعتبر.
- [ ] مدل Member و کارت عضو؛ هماهنگی ارتباط‌ها با C و D.
- [ ] قالب رزومهٔ مشترک و دانلود PDF واقعی چهار نفر.

## C — سام قربانی (عضو ۳)

- [ ] مدل Project و کارت مشترک پروژه.
- [ ] فهرست و جزئیات پروژه.
- [ ] فیلتر URL با بررسی اشتراک لینک، Reload و Back/Forward.
- [ ] زیرساخت Vitest و تست منطق فیلتر؛ Command Palette پس از الزامات اصلی.

## D — امیرحسین فیضی (عضو ۴)

- [ ] بررسی و توسعهٔ CI پایه با اولین PR.
- [ ] Dockerfile قابل build و اجرا.
- [ ] انتشار اسکلت اولیه و بررسی Reload مسیر داخلی؛ منتظر تکمیل وبلاگ نمانید.
- [ ] مدل Article، کارت مشترک و صفحات وبلاگ.
- [ ] جمع‌آوری چهار نوشته از چهار نفر و بررسی Lighthouse.

## اولین تمرین همکاری

هر نفر پس از توافق مدل Member، دادهٔ واقعی خودش را با یک PR کوچک اضافه و PR یک هم‌تیمی را بررسی کند. سهم و نوشتهٔ افراد به جای آن‌ها ساخته نشود.
=======
# Team startup tasks

This is a local task list, not a record of created GitHub issues. Create focused issues with acceptance criteria and assign them to the relevant package owner.

## Team lead

- [x] Create and publish features from main at the team lead's explicit request.
- [ ] Coordinate development PRs to features and release PRs to main.
- [ ] Configure production deployment from main with D.
- [x] Create the initial empty repository commit.
- [ ] Complete the setup commits, push them and open the setup PR to features.
- [ ] Confirm all three invitations have been accepted.
- [ ] Arrange teammate review of the foundation.
- [ ] After the first CI run, protect main and features with PRs, another member's approval and Quality checks.
- [ ] Confirm the final deadline with the mentor.
- [x] Record all four members and package assignments in README.
- [ ] Record actual member PR links in README.

## Contract review

- [x] Select React Router.
- [ ] Agree on the styling approach.
- [ ] Approve models and relationships with B coordinating.
- [ ] Agree on shared card contracts and ownership.

## A - Arman Gholamali, member 1

- [ ] Design tokens, shared layout, navigation and footer with mobile and keyboard checks.
- [ ] Home sections using shared data, including contact information.
- [ ] Slider and persistent dark mode according to team priorities.

## B - Armin Panahi, member 2 and team lead

- [x] Install React Router, temporary pages and unknown-route/entity 404 handling.
- [ ] Finalize Member and implement the member card; coordinate relationships with C and D.
- [ ] Shared resume template and four actual downloadable PDFs.

## C - Sam Ghorbani, member 3

- [ ] Finalize Project and implement the shared project card.
- [ ] Project list and details.
- [ ] URL filters with sharing, reload and Back/Forward checks.
- [ ] Vitest setup and filter tests; command palette after core requirements.

## D - Amirhossein Feizi, member 4

- [ ] Review and extend baseline CI in the first PR.
- [ ] Dockerfile that builds and runs.
- [ ] Deploy the initial scaffold and verify nested-route reloads without waiting for the blog to be complete.
- [ ] Finalize Article, implement the shared card and blog pages.
- [ ] Collect one article from each member and coordinate Lighthouse checks.

## First collaboration exercise

After agreeing on Member, each person adds their own real data in a small PR and reviews a teammate's PR. Do not fabricate another member's contribution or article.
>>>>>>> origin/features
