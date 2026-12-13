import type { Article } from '../../types/content'
import cover from '../../../assets/articles/type-safe-router.svg'

export const typeSafeRouterArticle: Article = {
  cover,
  slug: 'type-safe-router',
  authorId: 'arman-gholamali',
  publishedAt: '2026-12-10',
  title: 'روتری که غلط املایی را قبل از اجرا می‌گیرد',
  summary:
    'ساخت روتر امن در تایپ‌اسکریپت با Template Literal Types و infer برای استخراج پارامترهای مسیر و جلوگیری از خطای املایی لینک‌ها پیش از اجرا.',
  tags: ['React', 'TypeScript'],
  paragraphs: [
    'یک حرف اشتباه در آدرس /usrs/42 می‌تواند کاربر را به صفحه ۴۰۴ بفرستد. TypeScript می‌تواند مسیرهای نامعتبر را پیش از اجرا تشخیص دهد.',
    'ابتدا مسیرهای معتبر را به صورت union از string literal تعریف می‌کنیم تا autocomplete و بررسی نوع داشته باشیم. سپس با Template Literal Types و infer پارامترهای بعد از دونقطه را استخراج می‌کنیم.',
    'ExtractParams برای مسیر /users/:id/posts/:postId نوعی با دو فیلد id و postId از نوع string می‌سازد. این محاسبه نوع در زمان کامپایل انجام می‌شود.',
    'تابع buildUrl پارامترها را با encodeURIComponent جایگزین می‌کند و TypedLink مسیر و پارامترها را به هم مرتبط می‌کند. در مسیرهای پارامتردار، نام اشتباه یا پارامتر جاافتاده در نمونه‌های مستقیم خطای نوع می‌دهد.',
    'اگر مسیر تغییر کند، کامپایلر به پیدا کردن لینک‌های وابسته کمک می‌کند. نوع‌های بازگشتی بسیار عمیق ممکن است کامپایلر را کند کنند. برای تمرین ExtractParams را خودت بنویس و سپس TanStack Router را بررسی کن.',
  ],
  english: {
    title: 'A router that catches typos before runtime',
    summary:
      'Use TypeScript template literal types and infer to extract URL route parameters at compile time and catch broken links or typos before runtime.',
    tags: ['React', 'TypeScript'],
    paragraphs: [
      'A typo such as /usrs/42 can send a reader to a 404 page. TypeScript can catch invalid route patterns before runtime.',
      'First define valid paths as a union of string literals for autocomplete and type checking. Then use template literal types and infer to extract parameters after colons.',
      'ExtractParams turns /users/:id/posts/:postId into an object type with string fields id and postId. This type computation happens at compile time.',
      'buildUrl substitutes encoded parameter values, and TypedLink connects a route to its parameters. For parameterized routes, missing or misspelled properties in direct examples produce type errors.',
      'When a route changes, the compiler helps locate dependent links. Very deep recursive types can slow compilation. Try implementing ExtractParams yourself, then explore TanStack Router.',
    ],
    codeCaption: 'TypeScript example',
  },
  codeExample: {
    caption: 'نمونه کد TypeScript',
    code: `type RoutePath =
  | "/about"
  | "/users/:id"
  | "/users/:id/posts/:postId"

type ExtractParams<Path extends string> =
  Path extends \`\${string}:\${infer Param}/\${infer Rest}\`
    ? { [K in Param | keyof ExtractParams<Rest>]: string }
    : Path extends \`\${string}:\${infer Param}\`
      ? { [K in Param]: string }
      : {}

function buildUrl<P extends RoutePath>(path: P, params: ExtractParams<P>) {
  return path.replace(/:(\\w+)/g, (_, key: string) =>
    encodeURIComponent((params as Record<string, string>)[key])
  )
}

function TypedLink<P extends RoutePath>(props: { to: P; params: ExtractParams<P> }) {
  return <a href={buildUrl(props.to, props.params)}>Go</a>
}

<TypedLink to="/users/:id/posts/:postId" params={{ id: "7", postId: "42" }} />

// Error: missing postId
// <TypedLink to="/users/:id/posts/:postId" params={{ id: "7" }} />`,
  },
  playgrounds: [
    {
      id: 'typed-route-builder',
      language: 'javascript',
      title: 'آزمایش سازنده مسیر و تشخیص پارامتر جاافتاده',
      englishTitle: 'Interactive Route Builder & Param Validator',
      description:
        'مسیرها و پارامترها را تغییر دهید و خروجی آدرس ساخته شده و خطاهای پارامتر را ببینید.',
      englishDescription:
        'Test route parameter substitution, URL encoding, and runtime missing-param checks.',
      previewMode: 'console',
      initialCode: `const ROUTES = ['/about', '/users/:id', '/users/:id/posts/:postId']

function buildSafeUrl(pattern, params) {
  if (!ROUTES.includes(pattern)) {
    throw new Error('Unknown route pattern: ' + pattern)
  }
  return pattern.replace(/:(\\w+)/g, (_, key) => {
    if (!(key in params) || String(params[key]).trim() === '') {
      throw new Error('Missing required param "' + key + '" for ' + pattern)
    }
    return encodeURIComponent(String(params[key]))
  })
}

console.log('Valid user post:', buildSafeUrl('/users/:id/posts/:postId', { id: 7, postId: 'react router' }))
console.log('Static page    :', buildSafeUrl('/about', {}))

try {
  buildSafeUrl('/users/:id/posts/:postId', { id: 7 })
} catch (err) {
  console.warn('Caught typo/missing param:', err.message)
}`,
    },
  ],
}
