
import {
  useEffect,
  useState,
  type MouseEvent,
  type ElementType,
} from 'react'
import { links, skills, tr, type Lang } from './data'
import { Reveal, useTyping } from './Reveal'
import Slider from './Slider'
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaCode,
  FaDatabase,
  FaBootstrap,
  FaTools,
  FaGithub,
  FaPaintBrush,
  FaNetworkWired,
} from "react-icons/fa";

import {
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiReactquery,
  SiRedux,

  SiMui,
  SiCssmodules,
  SiGraphql,
  SiAxios,
  SiPostman,
  SiFigma,
} from "react-icons/si";

const skillIcons: Record<
  string,
  { icon: ElementType; color: string }
> = {
  React: { icon: FaReact, color: "#61DAFB" },
  "Next.js": { icon: SiNextdotjs, color: "#FFFFFF" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  "JavaScript (ES6+)": { icon: FaJs, color: "#F7DF1E" },
  HTML5: { icon: FaHtml5, color: "#E34F26" },
  CSS3: { icon: FaCss3Alt, color: "#1572B6" },

  "React Query": { icon: SiReactquery, color: "#FF4154" },

  "Redux Toolkit": { icon: SiRedux, color: "#764ABC" },
  "Context API": { icon: FaCode, color: "#A78BFA" },

  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  "Material UI": { icon: SiMui, color: "#007FFF" },
  Bootstrap: { icon: FaBootstrap, color: "#7952B3" },
  "CSS Modules": { icon: SiCssmodules, color: "#FFFFFF" },

  REST: { icon: FaNetworkWired, color: "#34D399" },
  GraphQL: { icon: SiGraphql, color: "#E10098" },
  Axios: { icon: SiAxios, color: "#5A29E4" },
  Postman: { icon: SiPostman, color: "#FF6C37" },
  Git: { icon: FaGitAlt, color: "#F05032" },
  GitHub: { icon: FaGithub, color: "#FFFFFF" },
  Figma: { icon: SiFigma, color: "#F24E1E" },
};


export default function App() {
  const [lang, setLang] = useState<Lang>('en')
  const [scrolled, setScrolled] = useState(false)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const t = tr[lang]
  const role = useTyping(t.roles)
  const ids = ['about', 'skills', 'projects', 'experience', 'contact']
  const all = skills.flatMap((s) => s.items)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr'
  }, [lang])
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })

  return (
    <div onMouseMove={move} className="relative">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 transition-[background] duration-300"
        style={{ background: `radial-gradient(500px circle at ${pos.x}px ${pos.y}px, rgba(124,58,237,.18), transparent 60%)` }} />

      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'glass py-3' : 'py-6'}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
         <a href="https://www.linkedin.com/in/maryam-jamalii/" className="flex items-center">
  <img
    src="public/mj-logo-badge.svg"
    alt="MJ Logo"
    className="h-10 w-10 object-contain"
  />
</a>
          <nav className="hidden gap-8 md:flex">
  {t.nav.map((n, k) => (
    <a
      key={n}
      href={`#${ids[k]}`}
      className="relative text-base font-semibold text-amber-300 transition-colors duration-300 hover:text-amber-100 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-amber-300 after:transition-all hover:after:w-full"
    >
      {n}
    </a>
  ))}
</nav>
          <button onClick={() => setLang(lang === 'en' ? 'fa' : 'en')} className="btn btn-ghost !px-4 !py-1.5 text-sm">{t.other}</button>
        </div>
      </header>

      <main className="relative z-10">
        <section
  id="top"
  className="relative flex min-h-screen items-center overflow-hidden px-6"
>
  <div
    aria-hidden="true"
    className="absolute -top-20 left-[-10%] h-96 w-96 animate-float rounded-full bg-violet-600/40 blur-3xl"
  />

  <div
    aria-hidden="true"
    className="absolute bottom-0 right-[-5%] h-80 w-80 animate-float-slow rounded-full bg-gold-500/25 blur-3xl"
  />

 <div
  aria-hidden="true"
  className="pointer-events-none absolute inset-0 overflow-hidden"
>
  {Array.from({ length: 80 }, (_, i) =>  {
    const size = 2 + (i % 5);
    const left = (i * 47.31) % 100;
    const top = (i * 73.17) % 100;
    const duration = 8 + (i % 12);
    const delay = -(i % 15);

    return (
      <span
        key={i}
        className="hero-particle absolute rounded-full"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          left: `${left}%`,
          top: `${top}%`,
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`,
        }}
      />
    );
  })}
</div>

  <div className="mx-auto grid w-full max-w-6xl items-center gap-12 pt-24 md:grid-cols-2">

    {/* Introduction */}
    <div>
      <Reveal>
        <p className="text-lg text-violet-400">{t.hi}</p>
      </Reveal>

      <Reveal delay={120}>
        <h1 className="mt-2 text-5xl font-extrabold leading-tight text-white md:text-7xl">
          {lang === 'fa' ? 'مریم جمالی' : 'Maryam Jamali'}
        </h1>
      </Reveal>

      <Reveal delay={240}>
        <p className="mt-4 h-12 text-2xl font-bold md:text-4xl">
          <span className="grad-text">{role}</span>
          <span className="animate-blink text-gold-400">|</span>
        </p>
      </Reveal>

    <Reveal delay={360}>
  <p
    className={`mt-6 max-w-2xl text-xl font-semibold leading-9 tracking-wide text-amber-300 drop-shadow-[0_0_12px_rgba(251,191,36,0.3)] ${
      lang === "en" ? "font-['Space_Grotesk']" : "font-['Vazirmatn']"
    }`}
  >
    {t.tag}
  </p>
</Reveal>

      <Reveal delay={480}>
      
<div className="mt-10 flex flex-wrap gap-4">
  <a href="#projects" className="btn btn-gold">
    <span className="absolute inset-y-0 w-1/3 -skew-x-12 animate-shine bg-white/40" />
    {t.cta1}
  </a>

  <a href="#contact" className="btn btn-ghost">
    {t.cta2}
  </a>

  <a
    href={`${import.meta.env.BASE_URL}${lang === "fa" ? "resume-fa.pdf" : "resume-en.pdf"}`}
    download
    className="btn btn-ghost inline-flex items-center gap-2"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="m7 10 5 5 5-5" />
      <path d="M12 15V3" />
    </svg>

    {lang === "fa" ? "دانلود رزومه" : "Download Resume"}
  </a>
</div>

      </Reveal>
    </div>

    {/* Profile Image */}
    <Reveal delay={300}>
      <div className="relative mx-auto w-full max-w-sm">
        <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-violet-500 to-amber-400 opacity-40 blur-xl" />

        <div className="relative overflow-hidden rounded-3xl border border-violet-400/40 bg-slate-900 p-2 shadow-2xl">
          <img
            src={`${import.meta.env.BASE_URL}profile.jpg`}
            alt="Maryam Jamali"
            className="h-[350px] w-full rounded-2xl object-cover md:h-[450px]"
          />
        </div>
      </div>
    </Reveal>

  </div>
</section>

        <section id="about" className="mx-auto max-w-6xl px-6 py-24">
          <Reveal><h2 className="text-3xl font-extrabold text-white md:text-4xl">{t.aboutT}</h2></Reveal>
          <div className="mt-10 grid items-center gap-10 md:grid-cols-2">
            <Reveal><p className="text-lg leading-9 text-slate-300">{t.about}</p></Reveal>
            <div className="grid grid-cols-3 gap-4">
              {t.stats.map(([n, l], k) => (
                <Reveal key={l} delay={k * 150}>
                  <div className="glass rounded-2xl p-5 text-center transition duration-500 hover:-translate-y-2 hover:border-gold-400/50">
                    <div className="grad-text text-4xl font-extrabold">{n}</div>
                    <div className="mt-1 text-sm text-slate-400">{l}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="py-24">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal><h2 className="text-3xl font-extrabold text-white md:text-4xl">{t.skillsT}</h2></Reveal>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {skills.map((s, k) => (
                <Reveal key={s.title.en} delay={k * 120}>
                  <div className="glass h-full rounded-2xl p-6 transition duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(124,58,237,.6)]">
                    <h3 className="font-bold text-gold-300">{s.title[lang]}</h3>
                   
<ul className="mt-4 space-y-3 text-sm text-slate-300">
  {s.items.map((it) => {
    const skill = skillIcons[it];
    const Icon = skill?.icon ?? FaTools;

    return (
      <li key={it} className="flex items-center gap-3">
        <Icon
          size={20}
          color={skill?.color ?? "#A78BFA"}
          aria-hidden="true"
          className="shrink-0 transition-transform duration-300 hover:scale-125"
        />

        <span>{it}</span>
      </li>
    );
  })}
</ul>

                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <div dir="ltr" aria-hidden="true" className="mt-14 overflow-hidden border-y border-violet-400/20 py-5">
            <div className="flex w-max animate-marquee gap-10 whitespace-nowrap text-2xl font-extrabold text-white/20">
              {[...all, ...all].map((s, k) => <span key={k} className={k % 2 ? 'text-gold-400/40' : ''}>{s}</span>)}
            </div>
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
          <Reveal><h2 className="mb-10 text-3xl font-extrabold text-white md:text-4xl">{t.projT}</h2></Reveal>
          <Reveal delay={150}><Slider lang={lang} /></Reveal>
        </section>

        <section id="experience" className="mx-auto max-w-4xl px-6 py-24">
          <Reveal><h2 className="text-3xl font-extrabold text-white md:text-4xl">{t.expT}</h2></Reveal>
          <div className="relative mt-10 space-y-8 border-violet-400/30 ps-8 [border-inline-start-width:2px]">
            {t.exp.map((e, k) => (
              <Reveal key={e.co} delay={k * 150}>
                <div className="relative glass rounded-2xl p-6 transition duration-500 hover:-translate-y-1">
                  <i className="absolute -start-[41px] top-8 h-4 w-4 animate-pulse rounded-full bg-gold-400 ring-4 ring-ink" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="text-xl font-bold text-white">{e.co}</h3><span className="text-sm text-gold-300">{e.date}</span></div>
                  <p className="text-violet-400">{e.role}</p>
                  <ul className="mt-3 list-disc space-y-1 ps-5 text-slate-300">{e.pts.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="contact" className="px-6 py-28 text-center">
          <Reveal>
            <h2 className="grad-text text-4xl font-extrabold md:text-6xl">{t.contactT}</h2>
            <p className="mx-auto mt-5 max-w-md text-slate-300">{t.contactP}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a href={`mailto:${links.email}`} className="btn btn-gold">{links.email}</a>
              <a href={links.github} target="_blank" rel="noreferrer" className="btn btn-ghost">GitHub</a>
              <a href={links.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">LinkedIn</a>
            </div>
          </Reveal>
        </section>
      </main>
      <footer className="relative z-10 border-t border-violet-400/15 py-6 text-center text-sm text-slate-500">© {new Date().getFullYear()} Maryam Jamali</footer>
    </div>
  )
}
