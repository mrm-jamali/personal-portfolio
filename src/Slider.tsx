import { useEffect, useState } from "react";
import { projects, tr, type Lang } from "./data";

export default function Slider({ lang }: { lang: Lang }) {
  const [i, setI] = useState(0);
  const [pause, setPause] = useState(false);
  const n = projects.length;
  const t = tr[lang];
  useEffect(() => {
    if (pause) return;
    const id = setTimeout(() => setI((v) => (v + 1) % n), 5000);
    return () => clearTimeout(id);
  }, [i, pause, n]);
  const go = (d: number) => setI((v) => (v + d + n) % n);

  return (
    <div
      onMouseEnter={() => setPause(true)}
      onMouseLeave={() => setPause(false)}
      onFocus={() => setPause(true)}
      onBlur={() => setPause(false)}
    >
      <div className="overflow-hidden rounded-3xl">
        <div
          dir="ltr"
          className="flex transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
          style={{ transform: `translateX(-${i * 100}%)` }}
        >
          {projects.map((p, k) => (
            <article
              key={p.name}
              dir={lang === "fa" ? "rtl" : "ltr"}
              aria-hidden={k !== i}
              className="w-full shrink-0 p-1"
            >
              <div
                className={`glass grid items-center gap-8 rounded-3xl p-6 transition-all duration-700 md:grid-cols-2 md:p-12 ${k === i ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}
              >
                <div>
                  <span className="grad-text text-6xl font-extrabold">
                    0{k + 1}
                  </span>
                  <h3 className="mt-2 text-3xl font-extrabold text-white">
                    {p.name}
                  </h3>
                  <p className="mt-4 leading-8 text-slate-300">{p[lang]}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-gold-400/40 px-3 py-1 text-xs font-bold text-gold-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={k === i ? 0 : -1}
                      className="btn btn-gold"
                    >
                      {t.live}
                    </a>
                    {p.repo && (
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noreferrer"
                        tabIndex={k === i ? 0 : -1}
                        className="btn btn-ghost"
                      >
                        {t.code}
                      </a>
                    )}
                  </div>
                </div>
            <div
  dir="ltr"
  className={`relative h-64 overflow-hidden rounded-2xl bg-gradient-to-br ${p.hue} shadow-2xl`}
>
  <img
    src={`${import.meta.env.BASE_URL}${p.image}`}
    alt={`${p.name} project screenshot`}
    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
  />
</div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between gap-4" dir="ltr">
        <button
          onClick={() => go(-1)}
          aria-label="Previous project"
          className="btn btn-ghost !px-4 !py-2"
        >
          ←
        </button>
        <div className="flex flex-1 flex-col items-center gap-3">
          <div className="flex gap-2">
            {projects.map((p, k) => (
              <button
                key={p.name}
                onClick={() => setI(k)}
                aria-label={p.name}
                className={`h-2.5 rounded-full transition-all duration-500 ${k === i ? "w-10 bg-gold-400" : "w-2.5 bg-violet-400/40"}`}
              />
            ))}
          </div>
          <div className="h-1 w-full max-w-xs overflow-hidden rounded-full bg-white/10">
            <div
              key={i}
              style={{ animationPlayState: pause ? "paused" : "running" }}
              className="h-full animate-progress bg-gradient-to-r from-violet-500 to-gold-400"
            />
          </div>
        </div>
        <button
          onClick={() => go(1)}
          aria-label="Next project"
          className="btn btn-ghost !px-4 !py-2"
        >
          →
        </button>
      </div>
    </div>
  );
}
