export type Lang = "en" | "fa";
export interface Project {
  name: string;
  stack: string[];
  live: string;
  repo?: string;
  hue: string;
  image: string;
  en: string;
  fa: string;
}

export const projects: Project[] = [
  {
    name: "MeLina",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    live: "https://mrm-jamali.github.io/note-app/login",
    hue: "from-violet-600 to-fuchsia-500",
      image: "projects/melina.png",
    en: "A responsive note dashboard built with the Next.js App Router: CRUD, search, filters, labels, reminders, archive and a trash with restore.",
    fa: "داشبورد مدیریت یادداشت با Next.js App Router: CRUD، جستجو، فیلتر، برچسب، یادآور، آرشیو و سطل زباله با قابلیت بازیابی.",
  },
  {
    name: "Movie Explorer",
    stack: ["React", "TypeScript", "React Query", "Zustand"],
    live: "https://mrm-jamali.github.io/movie-explorer/",
    hue: "from-indigo-600 to-violet-500",
      image: "projects/melina.jpg",
    en: "Movie search over a REST API with React Query caching, loading and error states, and Zustand for state.",
    fa: "جستجوی فیلم با REST API، کش با React Query، مدیریت حالت‌های loading و error و state با Zustand.",
  },
  {
    name: "Admin Dashboard",
    stack: ["React", "Context API", "React Router", "CSS Modules"],
    live: "https://mrm-jamali.github.io/dashboard-admin/",
    hue: "from-amber-500 to-orange-500",
      image: "projects/dashboard-admin.png",
    en: "A scalable multi-page admin dashboard with full CRUD, routing and centralized state that removes prop drilling.",
    fa: "داشبورد مدیریتی چندصفحه‌ای با CRUD کامل، Routing و state متمرکز بدون Prop Drilling.",
  },
  {
    name: "Blog Page",
    stack: ["React", "GraphQL", "React Query", "Material UI"],
    live: "https://mrm-jamali.github.io/my-graphql-project/",
    repo: "https://github.com/mrm-jamali/my-graphql-project",
    hue: "from-purple-600 to-amber-400",
      image: "projects/my-graphql-project.png",
    en: "A GraphQL-powered blog with full loading, error and caching states, fewer API requests and a Material Design UI.",
    fa: "بلاگ مبتنی بر GraphQL با مدیریت کامل loading و error و caching، کاهش درخواست‌های API و رابط Material Design.",
  },
];

export const skills: { title: { en: string; fa: string }; items: string[] }[] =
  [
    {
      title: { en: "Frontend", fa: "فرانت‌اند" },
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript (ES6+)",
        "HTML5",
        "CSS3",
      ],
    },
    {
      title: { en: "State & Data", fa: "state و داده" },
      items: ["React Query", "Zustand", "Redux Toolkit", "Context API"],
    },
    {
      title: { en: "UI & Styling", fa: "رابط کاربری" },
      items: ["Tailwind CSS", "Material UI", "Bootstrap", "CSS Modules"],
    },
    {
      title: { en: "APIs & Tools", fa: "API و ابزارها" },
      items: ["REST", "GraphQL", "Axios", "Postman", "Git", "GitHub", "Figma"],
    },
  ];

const en = {
  nav: ["About", "Skills", "Projects", "Experience", "Contact"],
  hi: "Hi, I'm",
  roles: [
    "Front-End Developer",
    "React Developer",
    "Next.js Builder",
    "TypeScript Fan",
  ],
  tag: "I build fast, responsive and user-focused web apps with React, TypeScript and Next.js.",
  cta1: "View projects",
  cta2: "Contact me",
  aboutT: "About me",
  about:
    "Front-End Developer focused on responsive, user-focused web applications. I enjoy reusable components, clean state management and connecting interfaces to APIs.",
  stats: [
    ["4", "Live projects"],
    ["2", "Companies"],
    ["3", "Years building"],
  ],
  skillsT: "Skills",
  projT: "Selected projects",
  live: "Live demo",
  code: "Source",
  expT: "Experience",
  exp: [
    {
      co: "SINIC Software Company",
      role: "Front-End Developer",
      date: "Apr 2025 – Oct 2025",
      pts: [
        "Built and maintained CMS-based platforms for government entities with React, Node.js and MongoDB.",
        "Resolved issues across the frontend and backend boundary.",
      ],
    },
    {
      co: "Hoshmand System Keyhan",
      role: "Front-End Developer",
      date: "Jun 2023 – Oct 2023",
      pts: [
        "Owned the frontend of a client product independently.",
        "Delivered pixel-perfect responsive UI with HTML, CSS and JavaScript.",
      ],
    },
  ],
  contactT: "Let's work together",
  contactP: "Open to front-end roles. Say hello, I reply fast.",
  email: "Email",
  other: "FA",
};
const fa: typeof en = {
  nav: ["درباره من", "مهارت‌ها", "پروژه‌ها", "تجربه", "تماس"],
  hi: "سلام، من",
  roles: [
    "فرانت‌اند دولوپر",
    "توسعه‌دهندهٔ React",
    "سازندهٔ Next.js",
    "عاشق TypeScript",
  ],
  tag: "اپلیکیشن‌های وب سریع، واکنش‌گرا و کاربرمحور می‌سازم، با React، TypeScript و Next.js.",
  cta1: "دیدن پروژه‌ها",
  cta2: "تماس با من",
  aboutT: "دربارهٔ من",
  about:
    "فرانت‌اند دولوپر با تمرکز بر اپلیکیشن‌های وب واکنش‌گرا و کاربرمحور. عاشق کامپوننت‌های قابل‌استفادهٔ مجدد، مدیریت تمیز state و اتصال رابط کاربری به API هستم.",
  stats: [
    ["۲۴", " پروژه‌ قابل مشاهده"],
    ["۲", "شرکت"],
    ["۳", "سال تجربه"],
  ],
  skillsT: "مهارت‌ها",
  projT: "پروژه‌های منتخب",
  live: "نمایش زنده",
  code: "کد منبع",
  expT: "تجربهٔ کاری",
  exp: [
    {
      co: "شرکت SINIC",
      role: "فرانت‌اند دولوپر",
      date: "اردیبهشت ۱۴۰۴ – شهریور ۱۴۰۴",
      pts: [
        "توسعه و نگهداری پلتفرم‌های CMS برای نهادهای دولتی با React، Node.js و MongoDB.",
        "رفع مشکلات در مرز فرانت‌اند و بک‌اند.",
      ],
    },
    {
      co: "شرکت کیهان هوشمند سیستم",
      role: "فرانت‌اند دولوپر",
      date: "خرداد ۱۴۰۲ – مهر ۱۴۰۲",
      pts: [
        "مسئولیت مستقل توسعهٔ فرانت‌اند یک محصول.",
        "پیاده‌سازی دقیق و واکنش‌گرای رابط کاربری با HTML، CSS و JavaScript.",
      ],
    },
  ],
  contactT: "بیا با هم کار کنیم",
  contactP: "برای موقعیت‌های فرانت‌اند در دسترسم. پیام بده، سریع جواب می‌دم.",
  email: "ایمیل",
  other: "EN",
};
export const tr = { en, fa };
export const links = {
  email: "Mj.Jamali.IT@Gmail.com",
  github: "https://github.com/mrm-jamali",
  linkedin: "https://www.linkedin.com/in/maryam-jamalii/",
};
