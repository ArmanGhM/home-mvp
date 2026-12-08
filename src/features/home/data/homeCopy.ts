import type { Locale } from '../../../shared/prism-design/i18n/types'

export interface HomeSectionCopy {
  hero: {
    studioLabel: string
    constellationLabel: string
    memberExploreHint: string
    scrollCue: string
  }
  team: {
    packageLabels: readonly string[]
    swipeHint: string
  }
  projects: {
    countLabel: string
    stackLabel: string
    spotlightLabel: string
    selectProjectLabel: string
  }
  insights: {
    countLabel: string
    readingTimeLabel: string
    coverStoryLabel: string
    latestLabel: string
    archiveLabel: string
    carouselLabel: string
    prevSlide: string
    nextSlide: string
    chooseSlide: string
    slideOf: string
    swipeHint: string
  }
  contact: {
    eyebrow: string
    titleLine1: string
    titleLine2: string
    description: string
    highlights: readonly { label: string; value: string }[]
    exploreLinksLabel: string
    form: {
      label: string
      name: string
      email: string
      subject: string
      message: string
      namePlaceholder: string
      emailPlaceholder: string
      subjectPlaceholder: string
      messagePlaceholder: string
      submit: string
      sending: string
      retry: string
      sendAnother: string
      successTitle: string
      successDetail: string
      errorTitle: string
      errorGeneric: string
      errorNetwork: string
      errors: {
        nameRequired: string
        emailRequired: string
        emailInvalid: string
        subjectRequired: string
        messageShort: string
      }
    }
  }
}

export const homeCopy: Record<Locale, HomeSectionCopy> = {
  fa: {
    hero: {
      studioLabel: 'استودیو و پروژه تیمی PRISM4',
      constellationLabel: 'منشور چهار پکیج مهندسی',
      memberExploreHint: 'مشاهده پروفایل عضو',
      scrollCue: 'مرور بخش ها',
    },
    team: {
      packageLabels: ['پکیج A', 'پکیج B', 'پکیج C', 'پکیج D'],
      swipeHint: 'برای مشاهده اعضای بیشتر بکشید یا انتخاب کنید',
    },
    projects: {
      countLabel: 'پروژه ثبت شده',
      stackLabel: 'فناوری های به کار رفته',
      spotlightLabel: 'پروژه منتخب استودیو',
      selectProjectLabel: 'انتخاب پروژه',
    },
    insights: {
      countLabel: 'مقاله منتشرشده',
      readingTimeLabel: 'دقیقه مطالعه',
      coverStoryLabel: 'نوشته برگزیده شماره',
      latestLabel: 'فهرست اسلایدهای مجله',
      archiveLabel: 'ادامه آرشیو بلاگ',
      carouselLabel: 'گردونه مقاله های فنی PRISM4',
      prevSlide: 'مقاله قبلی',
      nextSlide: 'مقاله بعدی',
      chooseSlide: 'انتخاب مقاله',
      slideOf: 'از',
      swipeHint: 'برای جابجایی بین مقاله ها بکشید یا از دکمه ها استفاده کنید',
    },
    contact: {
      eyebrow: 'ارتباط مستقیم با تیم',
      titleLine1: 'بیایید گفتگوی',
      titleLine2: 'تازه ای را شروع کنیم.',
      description:
        'پرسش، ایده همکاری یا بازخورد فنی دارید؟ پیام خود را مستقیما از همین فرم ارسال کنید تا برای تیم PRISM4 ثبت شود.',
      highlights: [
        { label: 'پاسخگویی', value: 'ارسال مستقیم و آنلاین' },
        { label: 'همکاری', value: 'پروژه ها و فرصت های فرانت اند' },
        { label: 'معماری', value: 'دوزبانه و دسترس پذیر' },
      ],
      exploreLinksLabel: 'مسیرهای مرتبط پیش از ارسال پیام',
      form: {
        label: 'فرم تماس با PRISM4',
        name: 'نام کامل',
        email: 'ایمیل',
        subject: 'موضوع',
        message: 'پیام شما',
        namePlaceholder: 'نام و نام خانوادگی',
        emailPlaceholder: 'you@example.com',
        subjectPlaceholder: 'مثلا همکاری در پروژه یا بازخورد',
        messagePlaceholder: 'درباره ایده، پروژه یا پیام خود بنویسید…',
        submit: 'ارسال پیام',
        sending: 'در حال ارسال پیام…',
        retry: 'تلاش دوباره',
        sendAnother: 'ارسال پیام جدید',
        successTitle: 'پیام شما با موفقیت ارسال شد',
        successDetail:
          'سپاس از پیام شما. درخواست شما ثبت شد و تیم PRISM4 پس از بررسی با شما در ارتباط خواهد بود.',
        errorTitle: 'خطا در ارسال پیام',
        errorGeneric: 'در ارسال پیام مشکلی رخ داد. لطفا دوباره تلاش کنید.',
        errorNetwork:
          'ارتباط با سرور برقرار نشد. اتصال اینترنت خود را بررسی کرده و دوباره تلاش کنید.',
        errors: {
          nameRequired: 'نام کامل خود را وارد کنید.',
          emailRequired: 'نشانی ایمیل خود را وارد کنید.',
          emailInvalid: 'یک ایمیل معتبر وارد کنید، مثل name@example.com.',
          subjectRequired: 'موضوع پیام را بنویسید.',
          messageShort: 'دست کم ۱۰ نویسه درباره پیام خود بنویسید.',
        },
      },
    },
  },
  en: {
    hero: {
      studioLabel: 'PRISM4 Engineering Studio',
      constellationLabel: 'Four-Package Optical Matrix',
      memberExploreHint: 'View member profile',
      scrollCue: 'Explore sections',
    },
    team: {
      packageLabels: ['Package A', 'Package B', 'Package C', 'Package D'],
      swipeHint: 'Swipe or select a member above to browse',
    },
    projects: {
      countLabel: 'Published project',
      stackLabel: 'Verified stack',
      spotlightLabel: 'Featured Case Study',
      selectProjectLabel: 'Select project',
    },
    insights: {
      countLabel: 'Published articles',
      readingTimeLabel: 'min total read',
      coverStoryLabel: 'Featured Edition',
      latestLabel: 'Publication Index',
      archiveLabel: 'More from the publication',
      carouselLabel: 'PRISM4 editorial articles carousel',
      prevSlide: 'Previous article',
      nextSlide: 'Next article',
      chooseSlide: 'Select article',
      slideOf: 'of',
      swipeHint: 'Swipe, click an index card, or use arrow keys to browse articles',
    },
    contact: {
      eyebrow: 'Direct Team Inquiry',
      titleLine1: 'Start a conversation',
      titleLine2: 'with the PRISM4 team.',
      description:
        'Have a project idea, technical question, or collaboration inquiry? Send your message directly through this form.',
      highlights: [
        { label: 'Delivery', value: 'Live Formspree submission' },
        { label: 'Focus', value: 'Frontend craft & UI systems' },
        { label: 'Support', value: 'Bilingual RTL & LTR ready' },
      ],
      exploreLinksLabel: 'Explore before reaching out',
      form: {
        label: 'PRISM4 contact form',
        name: 'Full name',
        email: 'Email',
        subject: 'Subject',
        message: 'Message',
        namePlaceholder: 'Your full name',
        emailPlaceholder: 'you@example.com',
        subjectPlaceholder: 'Project inquiry, feedback, or role',
        messagePlaceholder: 'Tell us about your idea, timeline, or question…',
        submit: 'Send Message',
        sending: 'Sending message…',
        retry: 'Try again',
        sendAnother: 'Send another message',
        successTitle: 'Message sent successfully',
        successDetail:
          'Thank you for reaching out. Your message has been delivered to the PRISM4 team.',
        errorTitle: 'Could not send message',
        errorGeneric: 'Something went wrong while sending your message. Please try again.',
        errorNetwork: 'Network error — please check your connection and try again.',
        errors: {
          nameRequired: 'Enter your full name.',
          emailRequired: 'Enter your email address.',
          emailInvalid: 'Enter a valid email address, like name@example.com.',
          subjectRequired: 'Enter a brief subject for your message.',
          messageShort: 'Write at least 10 characters in your message.',
        },
      },
    },
  },
}
