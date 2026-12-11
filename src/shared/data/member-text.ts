import type { Experience, Member } from '../types/content'

interface LocalizedMemberSummary {
  name: string
  projectRole: string
  role: string
  bio: string
}

const englishMembers: Record<string, LocalizedMemberSummary> = {
  'arman-gholamali': {
    name: 'Arman Gholamali',
    projectRole: 'Home page and UI design',
    role: 'Front-end developer | React.js specialist',
    bio: 'Front-end developer focused on building modern, responsive, user-friendly interfaces. Interested in developing web products with React.js, improving user experience, and implementing maintainable architectures.',
  },
  'armin-panahi': {
    name: 'Armin Panahi',
    projectRole: 'Team lead, team pages and resumes',
    role: 'Software engineer | Front-end developer',
    bio: 'Software engineer and web developer focused on building modern, scalable, optimized web applications. Interested in software architecture, clean code, user experience, open-source development, and educational content creation.',
  },
  'sam-ghorbani': {
    name: 'Sam Ghorbani',
    projectRole: 'Projects, search and testing',
    role: 'Software engineer | Full-stack developer',
    bio: 'Undergraduate computer science student at Amirkabir University of Technology and software developer at Amirkabir Science and Technology Park. Focused on front-end web development, with server-side development experience and an interest in data mining and machine learning.',
  },
  'amirhossein-feizi': {
    name: 'Amirhossein Feizi',
    projectRole: 'Blog and project deployment',
    role: 'Software engineer | Front-end developer',
    bio: 'Seventh-semester computer science student at Tehran Central University with an interest in front-end development. After starting a full-stack marketplace project and stopping before completion, I shifted my focus to front-end development. I began learning front-end development through a bootcamp, and my project experience includes a supermarket project and the final team project.',
  },
}

const englishExperienceText: Record<string, string> = {
  'توسعه دهنده فرانت اند': 'Front-end developer',
  'درحال فعالیت تخصصی در حوزه فرانت اند.': 'Currently specializing in front-end development.',
  'کارشناسی مهندسی کامپیوتر': 'Bachelor’s degree in Computer Engineering',
  'دانشگاه آزاد اسلامی': 'Islamic Azad University',
  'در حال تحصیل. محل تحصیل: دانشکده مهارت و کارآفرینی پاسداران شریعتی، واحد یادگار امام خمینی.':
    'Currently studying at the Pasdaran Shariati Faculty of Skills and Entrepreneurship, Yadegar-e Imam Khomeini Branch.',
  'کاردانی شبکه های کامپیوتری و مخابرات':
    'Associate degree in Computer Networks and Telecommunications',
  'مدرس برنامه نویسی نرم افزار': 'Software programming instructor',
  'پاره وقت، حضوری، لاهیجان، گیلان. آموزش مفاهیم برنامه نویسی و مبانی توسعه وب، راهنمایی دانشجویان، هدایت تمرین های عملی و پروژه ها و کمک به حل مسئله و اشکال زدایی.':
    'Part-time, on-site, Lahijan, Gilan. Teaching programming concepts and web development fundamentals, mentoring students, guiding practical exercises and projects, and helping with problem-solving and debugging.',
  'مهندس نرم افزار': 'Software engineer',
  'تمام وقت، حضوری، استان گیلان.': 'Full-time, on-site, Gilan Province.',
  'تمام وقت، حضوری، لاهیجان، گیلان. توسعه با Vue.js.':
    'Full-time, on-site, Lahijan, Gilan. Development with Vue.js.',
  'توسعه دهنده فول استک': 'Full-stack developer',
  'پارک علم و فناوری امیرکبیر': 'Amirkabir Science and Technology Park',
  'پاره وقت، ترکیبی، تهران. توسعه و نگهداری سرویس های وب با Django و JavaScript خام؛ مشارکت در توسعه قابلیت ها، یکپارچه سازی سیستم، اشکال زدایی و نگهداری.':
    'Part-time, hybrid, Tehran. Developing and maintaining web services with Django and vanilla JavaScript; contributing to feature development, system integration, debugging, and maintenance.',
  'دستیار آموزشی درس داده کاوی': 'Teaching assistant — Data Mining',
  'دانشگاه صنعتی امیرکبیر': 'Amirkabir University of Technology',
  'استاد درس: دکتر یوسفی مهر.': 'Course instructor: Dr. Yousefimehr.',
  'دستیار آموزشی درس برنامه نویسی پیشرفته': 'Teaching assistant — Advanced Programming',
  'دو نیم سال متوالی؛ استاد: دکتر روح الله احمدیان.':
    'Two consecutive semesters; instructor: Dr. Rouhollah Ahmadian.',
  'دستیار آموزشی درس ساختمان داده و الگوریتم ها':
    'Teaching assistant — Data Structures and Algorithms',
  'استاد: دکتر قربانعلی.': 'Instructor: Dr. Ghorbanali.',
  'استاد: دکتر مهدی قاطعی؛ با نظارت دکتر بهنام یوسفی مهر.':
    'Instructor: Dr. Mehdi Ghatei, under the supervision of Dr. Behnam Yousefimehr.',
  'کارشناسی علوم کامپیوتر': 'Bachelor’s degree in Computer Science',
  'دانشگاه صنعتی امیرکبیر (پلی تکنیک تهران)':
    'Amirkabir University of Technology (Tehran Polytechnic)',
  'در حال تحصیل. معدل: ۱۷٫۷.': 'Currently studying. GPA: 17.7.',
  'پشتیبانی فناوری اطلاعات': 'IT support',
  'بیمارستان پاستورنو': 'Pasteur No Hospital',
  'یک سال فعالیت در بخش فناوری اطلاعات؛ انجام امور پسیو شبکه و پشتیبانی هلپ دسک سیستم های کاربران.':
    'One year in the IT department, carrying out passive network infrastructure tasks and providing help desk support for user systems.',
  'دانشجوی رشته کامپیوتر': 'Computer science student',
  'دانشگاه تهران مرکز': 'Tehran Central University',
  'در حال تحصیل در ترم هفتم.': 'Currently in the seventh semester.',
}

const jalaliMonths: Record<string, { month: string; yearOffset: number }> = {
  فروردین: { month: 'Apr', yearOffset: 621 },
  اردیبهشت: { month: 'May', yearOffset: 621 },
  خرداد: { month: 'Jun', yearOffset: 621 },
  تیر: { month: 'Jul', yearOffset: 621 },
  مرداد: { month: 'Aug', yearOffset: 621 },
  شهریور: { month: 'Sep', yearOffset: 621 },
  مهر: { month: 'Oct', yearOffset: 621 },
  آبان: { month: 'Nov', yearOffset: 621 },
  آذر: { month: 'Dec', yearOffset: 621 },
  دی: { month: 'Jan', yearOffset: 622 },
  بهمن: { month: 'Feb', yearOffset: 622 },
  اسفند: { month: 'Mar', yearOffset: 622 },
}

function toEnglishDate(value: string): string {
  const trimmed = value.trim()
  if (!trimmed) return trimmed
  if (trimmed === 'پایان ثبت نشده') return 'End date not recorded'
  if (trimmed === 'تاکنون') return 'Present'
  const parts = trimmed
    .replace(/[۰-۹٠-٩]/g, (digit) =>
      String(digit.charCodeAt(0) - (digit.charCodeAt(0) >= 1776 ? 1776 : 1632)),
    )
    .split(/\s+/)
  const yearToken = parts.at(-1)
  if (!yearToken || !/^\d{4}$/.test(yearToken)) return value
  const year = Number(yearToken)
  if (parts.length === 1) return String(year + 621)
  const monthInfo = parts[0] ? jalaliMonths[parts[0]] : undefined
  return parts.length === 2 && monthInfo
    ? `${monthInfo.month} ${year + monthInfo.yearOffset}`
    : value
}

export function memberText(member: Member, english: boolean): LocalizedMemberSummary {
  const localized = english ? englishMembers[member.id] : undefined
  return (
    localized ?? {
      name: member.name,
      projectRole: member.projectRole ?? '',
      role: member.role,
      bio: member.bio,
    }
  )
}

export function localizeExperiences(
  items: readonly Experience[],
  english: boolean,
): readonly Experience[] {
  if (!english) return items
  return items.map((item) => ({
    ...item,
    title: englishExperienceText[item.title] ?? item.title,
    organization: englishExperienceText[item.organization] ?? item.organization,
    ...(item.description === undefined
      ? {}
      : { description: englishExperienceText[item.description] ?? item.description }),
    startDate: toEnglishDate(item.startDate),
    ...(item.endDate === undefined ? {} : { endDate: toEnglishDate(item.endDate) }),
  }))
}
