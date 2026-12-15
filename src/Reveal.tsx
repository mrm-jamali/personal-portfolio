import { useEffect, useRef, useState, type ReactNode } from 'react'

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${on ? 'in' : ''} ${className}`}>{children}</div>
}

export function useTyping(words: string[]) {
  const [text, setText] = useState('')
  const [w, setW] = useState(0)
  const [del, setDel] = useState(false)
  useEffect(() => {
    const word = words[w % words.length]
    const id = setTimeout(() => {
      if (!del) { setText(word.slice(0, text.length + 1)); if (text.length + 1 === word.length) setTimeout(() => setDel(true), 1300) }
      else { setText(word.slice(0, text.length - 1)); if (text.length - 1 === 0) { setDel(false); setW(w + 1) } }
    }, del ? 40 : 90)
    return () => clearTimeout(id)
  }, [text, del, w, words])
  return text
}
