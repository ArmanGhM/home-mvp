import type { Article } from '../../types/content'
import cover from '../../../assets/articles/routes.svg'

export const refreshingArticleLinksArticle: Article = {
  cover,
  slug: 'refreshing-article-links',
  authorId: 'amirhossein-feizi',
  publishedAt: '2026-12-06',
  title: 'چرا مقاله با کلیک باز می شود اما با رفرش ۴۰۴ می دهد؟',
  summary:
    'بررسی علت خطای ۴۰۴ هنگام رفرش آدرس مقاله در برنامه‌های React SPA و تشخیص تفاوت خطای تنظیمات میزبان از خطای مسیریاب داخلی برنامه با سه تست عملی.',
  tags: ['React', 'مسیریابی'],
  paragraphs: [
    'فرض کنید در فهرست بلاگ روی یک عنوان می زنید و مقاله را می خوانید. بعد لینک همان مقاله را برای دوستتان می فرستید و او به صفحه خطا می رسد. آدرس را دوباره مقایسه می کنید؛ حتی یک حرفش هم فرق ندارد. تفاوت در این است که وقتی شما روی کارت زدید، برنامه از قبل در مرورگرتان باز بود.',
    'در یک برنامه تک صفحه ای، مسیریاب می تواند کلیک روی لینک داخلی را بگیرد، آدرس را تغییر بدهد و مقاله مناسب را از داده های برنامه پیدا کند. اما وقتی دوستتان لینک را در یک تب تازه باز می کند، مرورگر اول آن مسیر را از سرور می خواهد. اگر میزبان فقط دنبال فایلی با همان نام بگردد، ممکن است قبل از اجرای برنامه پاسخ ۴۰۴ بدهد. رفرش کردن صفحه هم همین مسیر را طی می کند.',
    'برای تشخیص، بخش Network مرورگر را باز کنید و صفحه را رفرش کنید. اولین درخواست از نوع Document را ببینید. اگر همان درخواست خطا دارد، تنظیم سرویس دهی مسیرهای برنامه را بررسی کنید. اگر سند اصلی درست رسیده و بعد صفحه ۴۰۴ با ظاهر خود سایت را می بینید، شناسه انتهای آدرس را با شناسه مقاله در داده ها مقایسه کنید.',
    'بعد از اصلاح تنظیمات میزبان، سه آدرس را امتحان کنید. مقاله واقعی باید هم با کلیک و هم با رفرش باز شود. شناسه یک مقاله خیالی باید به صفحه پیدا نشد برنامه برسد. آدرس یک تصویر گمشده هم باید خطای فایل بدهد. اگر برای تصویر گمشده محتوای HTML دریافت کردید، قاعده بازگرداندن سند اصلی بیش از حد گسترده است.',
  ],
  english: {
    title: 'Why does an article open on click but return 404 on refresh?',
    summary:
      'Diagnose why a React SPA article opens on click but returns 404 on page refresh using three Network checks distinguishing host fallback from routing.',
    tags: ['React', 'Routing'],
    paragraphs: [
      'Suppose you open an article from the blog list, read it and send its address to a friend. Your friend gets an error. You compare the two addresses character by character and they match. One detail differs: when you clicked the card, the application was already running in your browser.',
      'In a single-page application, the router can handle an internal link, update the address bar and look up an article in the data already available to it. When your friend opens a fresh tab, the browser first asks the server for that path. A static host that looks only for a file with that name can return a 404 before the application starts. Refreshing the page makes the same request.',
      "To diagnose it, open the browser network panel and reload. Find the first request whose type is Document. If that request fails, check how the host serves application routes. If the entry document loads successfully and you then see the site's own missing-page design, compare the last segment of the URL with the slug stored for the article.",
      "After adjusting the host, try three addresses. A real article should open from its card and survive a refresh. An invented article slug should reach the application's missing-page view. A missing image should still return a file error. If the image request comes back with HTML, the rule that serves the entry document is catching too many requests.",
    ],
  },
  sources: [
    {
      title: 'React Router — Single Page App mode',
      url: 'https://reactrouter.com/how-to/spa',
    },
  ],
  playgrounds: [
    {
      id: 'spa-refresh-diagnostics',
      language: 'javascript',
      title: 'شبیه ساز پاسخ سرور و مسیریاب در رفرش آدرس',
      englishTitle: 'SPA Host Fallback vs Router 404 Simulator',
      description:
        'مسیرهای واقعی، مقاله ناموجود و فایل تصویری گمشده را آزمایش کنید تا رفتار درست سرور و SPA را ببینید.',
      englishDescription:
        'Test valid article routes, missing slugs, and missing static assets against static-host rewrite rules.',
      previewMode: 'console',
      initialCode: `const articleSlugs = new Set(['impossible-states', 'refreshing-article-links'])

function simulateServerAndRouter(pathname, hostHasSpaFallback) {
  const isStaticAsset = /\\.(svg|png|webp|css|js)$/.test(pathname)
  if (isStaticAsset) {
    return hostHasSpaFallback === 'too-broad'
      ? { httpStatus: 200, source: 'Host mistake: served index.html instead of 404 asset!' }
      : { httpStatus: 404, source: 'Host static 404 (correct for missing image)' }
  }

  if (hostHasSpaFallback === false) {
    return { httpStatus: 404, source: 'Host 404 before React Router started' }
  }

  const slug = pathname.replace('/blog/', '')
  return articleSlugs.has(slug)
    ? { httpStatus: 200, source: 'SPA rendered article: ' + slug }
    : { httpStatus: 200, source: 'SPA rendered in-app NotFoundPage for unknown slug: ' + slug }
}

console.log('Without fallback:', simulateServerAndRouter('/blog/impossible-states', false))
console.log('With fallback   :', simulateServerAndRouter('/blog/impossible-states', true))
console.log('Unknown slug    :', simulateServerAndRouter('/blog/unknown-post', true))
console.log('Missing image   :', simulateServerAndRouter('/assets/missing.webp', true))`,
    },
  ],
}
