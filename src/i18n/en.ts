import type { Dictionary } from './types';

export const en: Dictionary = {
  meta: {
    title: 'PRISM4 | We build digital experiences that move forward',
    description:
      'PRISM4 is a team of four developers and designers building modern, fast and accessible web experiences.',
  },
  a11y: {
    skipToContent: 'Skip to content',
    mainNav: 'Main',
    mobileNav: 'Mobile bottom navigation',
    footerNav: 'Footer',
    menu: 'Menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    switchLanguage: 'Switch language to Persian',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
    socialLinks: 'Social links',
    focusAreas: 'Focus areas',
    technologies: 'Technologies',
    storyVideo: 'PRISM4 story video',
    closeVideo: 'Close video',
  },
  nav: {
    home: 'Home',
    team: 'Team',
    projects: 'Projects',
    insights: 'Insights',
    about: 'About',
    join: 'Join Our Team',
  },
  carousel: {
    previous: 'Previous item',
    next: 'Next item',
    goTo: 'Go to item {n}',
    status: '{current} of {total}',
    hint: 'Swipe or use arrow keys to browse',
  },
  hero: {
    badge: 'Welcome to PRISM4',
    headlineLead: 'We are a team of',
    headlinePhrases: [
      {
        line1: 'Creative Minds.',
        line2: 'Building What’s Next.',
      },
      {
        line1: 'Digital Innovators.',
        line2: 'Crafting Faster Products.',
      },
      {
        line1: 'Future Builders.',
        line2: 'Turning Ideas Into Reality.',
      },
      {
        line1: 'Design Engineers.',
        line2: 'Shaping Modern Interfaces.',
      },
      {
        line1: 'Experience Makers.',
        line2: 'Driven by Craft & Clarity.',
      },
      {
        line1: 'Problem Solvers.',
        line2: 'Shipping Accessible Web.',
      },
    ],
    titleLead: 'We build digital experiences',
    titleConnector: 'that ',
    titleHighlight: 'move forward.',
    description:
      'Four builders crafting modern web experiences that move forward — uniting design craft, reliable engineering, and thoughtful motion.',
    ctaPrimary: 'Explore Our Work',
    ctaSecondary: 'Watch Our Story',
    ctaTalk: 'Let’s Talk',
    visualLabels: {
      studio: 'Creative Studio',
      vision: 'Four Minds. One Vision.',
      craft: 'Ideas Into Experiences',
    },
    stats: {
      members: 'Team members',
      projects: 'Projects shipped',
      years: 'Years together',
    },
    slider: {
      label: 'Meet the PRISM4 team',
      stageHint: 'Use the left and right arrow keys to change slide.',
      previous: 'Previous slide',
      next: 'Next slide',
      pause: 'Pause autoplay',
      play: 'Start autoplay',
      choose: 'Choose a slide',
      show: 'Show {name}, {role}',
      slideLabel: 'Show slide {current} of {total}: {name}',
      announce: 'Slide {current} of {total}: {name}, {role}',
    },
  },
  about: {
    lines: ['Four minds.', 'One vision.', 'Infinite possibilities.'],
    intro:
      'PRISM4 is a team of developers and designers who build modern digital experiences, learn together and solve complex problems. It started as a small idea among friends and grew into four people who love building, learning and sharing what they know.',
    principles: [
      {
        title: 'Design',
        description:
          'Clear, distinctive interfaces that make the work easier before they catch the eye.',
      },
      {
        title: 'Engineering',
        description:
          'Clean, typed, dependable code that stays healthy as the product grows.',
      },
      {
        title: 'Experience',
        description:
          'From the first click to the last detail: fast, accessible and a pleasure to use.',
      },
    ],
  },
  team: {
    title: 'The people behind PRISM4',
    description: 'Four people, four disciplines, one team.',
    viewAll: 'View all members',
    github: '{name} on GitHub',
    linkedin: '{name} on LinkedIn',
    profile: 'View {name}’s profile',
  },
  projects: {
    title: 'Featured projects',
    description: 'A few things we’ve built, from community platforms to AI tools.',
    viewAll: 'View all projects',
    explore: 'Explore project',
  },
  insights: {
    title: 'Latest insights',
    description: 'Ideas, tips and stories from our journey.',
    viewAll: 'View all insights',
    minRead: '{n} min read',
    read: 'Read article',
  },
  contact: {
    eyebrow: 'Have a project in mind?',
    titleLine1: 'Have a Vision?',
    titleLine2: 'Let’s Turn It Into Reality.',
    description:
      'Every great digital experience starts with an idea. We bring creativity, technology, and collaboration together to transform your vision into something meaningful.',
    supportingNote:
      'Let’s create something meaningful — we reply within two working days.',
    cta: 'Start Your Project',
    emailLabel: 'Email',
    locationLabel: 'Location',
    form: {
      label: 'Contact PRISM4',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'you@example.com',
      messagePlaceholder: 'Tell us about your idea or the role you’re interested in',
      submit: 'Send message',
      sending: 'Sending…',
      success: 'Thanks. We’ll get back to you soon.',
      error: 'Something went wrong. Please try again.',
      errors: {
        nameRequired: 'Enter your name.',
        emailRequired: 'Enter your email address.',
        emailInvalid: 'Enter a valid email address, like name@example.com.',
        messageShort: 'Write at least 10 characters so we know how to help.',
      },
    },
  },
  footer: {
    tagline:
      'Together, we build more — a four-person studio crafting fast, accessible web products.',
    ctaTitle: 'Ready to build what comes next?',
    ctaDescription:
      'Start a conversation with our team about your product, design system, or engineering roadmap.',
    ctaAction: 'Start a conversation',
    explore: 'Explore',
    sections: 'On this page',
    contactTitle: 'Get in touch',
    backToTop: 'Back to top',
    rights: '© {year} PRISM4. All rights reserved.',
    credit: 'Designed and built by the PRISM4 team.',
  },
  site: { location: 'Tehran, Iran' },
  pages: {
    placeholder:
      'This page is built in the “{section}” feature. It will render inside this shared layout and use the same design system.',
    notFoundTitle: 'Page not found',
    notFoundDescription: 'The page you’re looking for doesn’t exist or has moved.',
    backHome: 'Back to Home',
  },
  content: {
    team: {
      'sara-ahmadi': {
        name: 'Sara Ahmadi',
        role: 'Frontend Developer',
        bio: 'Turns design systems into fast, accessible interfaces and cares about every pixel and every keystroke.',
      },
      'arman-rahimi': {
        name: 'Arman Rahimi',
        role: 'Backend Developer',
        bio: 'Designs APIs and data models that stay predictable under load and easy to change later.',
      },
      'nika-farahani': {
        name: 'Nika Farahani',
        role: 'UI/UX Designer',
        bio: 'Shapes the visual language of PRISM4, from first sketches to the components developers ship.',
      },
      'ali-hosseini': {
        name: 'Ali Hosseini',
        role: 'DevOps Engineer',
        bio: 'Keeps builds green and deploys boring, with pipelines the whole team can trust.',
      },
    },
    projects: {
      techsphere: {
        title: 'TechSphere',
        summary:
          'A modern tech blog platform with fast search, clean reading and a writer-friendly editor.',
      },
      devconnect: {
        title: 'DevConnect',
        summary: 'A developer community hub for sharing questions, snippets and ideas.',
      },
      taskflow: {
        title: 'TaskFlow',
        summary: 'A smart task management app that keeps small teams in sync.',
      },
      'ai-studio': {
        title: 'AI Studio',
        summary: 'An AI-powered creative tool for generating and refining visual ideas.',
      },
      'prism-ui': {
        title: 'PrismUI',
        summary:
          'A bilingual RTL/LTR token and component kit with dual-theme architecture for modern web apps.',
      },
    },
    articles: {
      'building-scalable-react-apps': {
        title: 'Building scalable React apps',
        excerpt:
          'Feature-based folders, strict TypeScript and the boundaries that keep a codebase calm as it grows.',
        category: 'Engineering',
      },
      'one-design-system-four-people': {
        title: 'One design system, four people',
        excerpt:
          'How we share tokens and components so Team, Projects and Blog still feel like one website.',
        category: 'Design',
      },
      'ci-for-a-student-team': {
        title: 'CI that a small team can trust',
        excerpt:
          'A pragmatic GitHub Actions and Docker setup: fast feedback, reproducible builds and no ceremony.',
        category: 'DevOps',
      },
      'rtl-persian-typography-at-scale': {
        title: 'Bilingual RTL typography & logical layouts',
        excerpt:
          'Practical rules for building Persian and English interfaces with logical CSS, optical font pairing, and zero tracking bugs.',
        category: 'Design',
      },
      'zero-shift-web-performance': {
        title: 'Zero-shift web performance in practice',
        excerpt:
          'How progressive section mounting, preloaded variable fonts, and responsive AVIF/WebP imagery protect Core Web Vitals.',
        category: 'Performance',
      },
    },
    slides: {
      'slide-sara': {
        caption: 'Interfaces that feel fast before they are fast.',
        focus: ['React', 'TypeScript', 'Accessibility'],
      },
      'slide-arman': {
        caption: 'APIs and data models that stay boring in production.',
        focus: ['Node.js', 'PostgreSQL', 'Testing'],
      },
      'slide-nika': {
        caption: 'Design systems that make a product feel like one thing.',
        focus: ['Figma', 'Prototyping', 'Research'],
      },
      'slide-ali': {
        caption: 'Pipelines that ship on a Friday without drama.',
        focus: ['Docker', 'GitHub Actions', 'Monitoring'],
      },
    },
  },
};
