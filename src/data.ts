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
    name: "Movie Explorer",
    stack: ["React", "TypeScript", "React Query", "Zustand"],
    live: "https://mrm-jamali.github.io/movie-explorer/",
     repo: "https://github.com/mrm-jamali/movie-explorer",
    hue: "from-indigo-600 to-violet-500",
      image: "projects/movie-app.png",
    en: "Movie search over a REST API with React Query caching, loading and error states, and Zustand for state.",
    fa: "جستجوی فیلم با REST API، کش با React Query، مدیریت حالت‌های loading و error و state با Zustand.",
  },
  {
    name: "MeLina-Note-App",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    live: "https://mrm-jamali.github.io/note-app/login",
     repo: "https://github.com/mrm-jamali/note-app",
    hue: "from-violet-600 to-fuchsia-500",
      image: "projects/melina.png",
    en: "A responsive note dashboard built with the Next.js App Router: CRUD, search, filters, labels, reminders, archive and a trash with restore.",
    fa: "داشبورد مدیریت یادداشت با Next.js App Router: CRUD، جستجو، فیلتر، برچسب، یادآور، آرشیو و سطل زباله با قابلیت بازیابی.",
  },
  
  {
    name: "Admin Dashboard",
    stack: ["React", "Context API", "React Router", "CSS Modules"],
    live: "https://mrm-jamali.github.io/dashboard-admin/",
     repo: "https://github.com/mrm-jamali/dashboard-admin",
    hue: "from-amber-500 to-orange-500",
      image: "projects/dashboard-admin.png",
    en: "A scalable multi-page admin dashboard with full CRUD, routing and centralized state that removes prop drilling.",
    fa: "داشبورد مدیریتی چندصفحه‌ای با CRUD کامل، Routing و state متمرکز بدون Prop Drilling.",
  },
    {
    name: "Github-User-Finder",
    stack: ["React", "Context API", "TypeScript","tanstack-query", "react-router-dom","Tailwindcss"],
    live: "https://mrm-jamali.github.io/github-user-finder/",
    
     repo: "https://github.com/mrm-jamali/github-user-finder",
    hue: "from-amber-500 to-orange-500",
      image: "projects/githibfinder.png",
    en: "A modern and responsive GitHub User Finder built with React & TypeScript — search users, explore profiles and repositories, and save your favorite developers.",
    fa: "پروژه‌ای مدرن با React و TypeScript برای جستجوی کاربران گیت‌هاب، مشاهده پروفایل و ریپازیتوری‌ها و ذخیره کاربران موردعلاقه.",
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
  {
    name: "Crypto-App",
    stack: ["React", "REST API" ,"State Management" , "Recharts"],
    live: "https://mrm-jamali.github.io/my-graphql-project/",
    repo: "https://github.com/mrm-jamali/Crypto-App",
    hue: "from-purple-600 to-amber-400",
      image: "projects/Crypto.png",
    en: "A dynamic web application built with React and CoinGecko API to display real-time cryptocurrency prices, charts, and market trends.",
    fa: "اپلیکیشن وب داینامیک ارزهای دیجیتال با React و CoinGecko برای نمایش قیمت ها و چارت ها ",
  },
  {
    name: "Store-App",
    stack: ["React", "Redux Toolkit", "API"],
    live: "https://mrm-jamali.github.io/store-app/Products",
    repo: "https://github.com/mrm-jamali/store-app",
    hue: "from-purple-600 to-amber-400",
      image: "projects/store.png",
    en: "A modern e-commerce application with a responsive design, product filtering, and a seamless shopping experience.",
    fa: "اپلیکیشن فروشگاهی مدرن با طراحی واکنشگرا، فیلترینگ محصولات و تجربه خرید بدون مشکل.",
  },
  {
    name: "Quiz-App",
    stack: ["HTML5", "CSS3", "JavaScript", "Material UI"],
    live: "https://mrm-jamali.github.io/quiz-app/",
    repo: "https://github.com/mrm-jamali/quizapp",
    hue: "from-purple-600 to-amber-400",
      image: "projects/test.png",
    en: "A responsive quiz application with a modern UI and smooth user experience.",
    fa: "اپلیکیشن کوئیز واکنشگرا با رابط کاربری مدرن و تجربه کاربری سریع.",
  },
  {
    name: "Weather-APP",
    stack: ["React", "REST API", "TypeScript"],
    live: "https://mrm-jamali.github.io/Weather-APP-Typescript/",
    repo: "https://github.com/mrm-jamali/Weather-APP-Typescript",
    hue: "from-purple-600 to-amber-400",
      image: "projects/waether.png",
    en: "A weather application with real-time data and a modern UI.",
    fa: "اپلیکیشن هواشناسی با داده‌های بلادرنگ و رابط کاربری مدرن.",
  },
  {
    name: "SayStory-Website",
    stack: ["Html5", "CSS3", "JavaScript", "Bootstrap5","SweetAlert"],
    live: "https://mrm-jamali.github.io/website-en/index.html",
    repo: "https://github.com/mrm-jamali/website-en",
    hue: "from-purple-600 to-amber-400",
      image: "projects/saystory.png",
    en: "Designed and developed a website for users to share and explore personal stories in English.",
    fa: "طراحی و توسعه یک وب سایت مدرن  برای اشتراک گذاری داستان کاربران",
  },
  {
    name: "Calculator-App",
    stack: ["Html5", "CSS3", "JavaScript"],
    live: "https://mrm-jamali.github.io/calculator-app/",
    repo: "https://github.com/mrm-jamali/calculator-app",
    hue: "from-purple-600 to-amber-400",
      image: "projects/Calculator.png",
    en: "An iPhone-inspired calculator with standard operations and a history feature to review or delete recent calculations. Built with HTML, CSS, and JavaScript.",
    fa: "ماشین‌حسابی با طراحی الهام‌گرفته از آیفون، همراه با عملیات محاسباتی استاندارد و قابلیت مشاهده و حذف تاریخچه محاسبات؛ توسعه‌یافته با HTML، CSS و JavaScript.",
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
  tag: "Every great interface starts as a solved problem",
  cta1: "View projects",
  cta2: "Contact me",
  aboutT: "About me",
  about:
    "Front-End Developer focused on building responsive, user-friendly web applications with React and TypeScript. Passionate about clean code, reusable components, API integration, and continuously learning modern technologies, currently exploring Next.js.",
  stats: [
    ["11", "Featured Projects"],
    ["39", "Repositories"],
    ["2", "Companies"],
    ["3", "Years building"],
  ],
  skillsT: "Skills",
  projT: "Featured Projects",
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
  tag: "هر رابط خوب، اول یه مسئله‌ی حل‌شده‌ست",
  cta1: "دیدن پروژه‌ها",
  cta2: "تماس با من",
  aboutT: "دربارهٔ من",
  about:
    "توسعه‌دهنده فرانت‌اند با تمرکز بر ساخت اپلیکیشن‌های وب واکنش‌گرا و کاربرپسند با React و TypeScript؛ علاقه‌مند به کدنویسی تمیز، کامپوننت‌های قابل استفاده مجدد، یکپارچه‌سازی API و یادگیری مداوم فناوری‌های مدرن، با انگیزه برای یادگیری و پیشرفت مستمر در مسیر توسعه وب",
  stats: [
  ["۱۱", "پروژه‌های شاخص"],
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
