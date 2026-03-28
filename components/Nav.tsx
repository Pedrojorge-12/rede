'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const links = [
  { href: '/sobre', label: 'Sobre' },
  { href: '/servicos', label: 'Servicos' },
  { href: '/como-funciona', label: 'Como funciona' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contato', label: 'Contato' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <nav className={
        'fixed top-0 left-0 right-0 z-[900] h-[68px] flex items-center justify-between px-[6%] transition-all duration-500 border-b ' +
        (scrolled ? 'bg-[rgba(6,10,15,0.92)] backdrop-blur-xl border-white/5' : 'bg-transparent border-transparent')
      }>
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 bg-[#c8861a] flex items-center justify-center rounded-sm">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 8L8 2L14 8" stroke="#060a0f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 13L8 7L14 13" stroke="#060a0f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="font-bold text-[15px] text-white/90 group-hover:text-white transition-colors tracking-tight">
            Rede Licitacoes
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link key={l.href} href={l.href}
              className="text-[13px] text-white/45 hover:text-white transition-colors relative group">
              {l.label}
              <span className="absolute -bottom-[3px] left-0 w-0 h-[1px] bg-[#dfa03a] group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
          <a href="https://wa.me/5583988613922" target="_blank"
            className="text-[12px] font-semibold text-[#dfa03a] border border-[#dfa03a]/30 px-5 py-2 rounded-sm hover:bg-[#c8861a] hover:border-[#c8861a] hover:text-black transition-all duration-300">
            Fale Conosco
          </a>
        </div>

        <button className="md:hidden flex flex-col gap-[5px] p-2 z-[1001]"
          onClick={() => setOpen(!open)} aria-label="Menu">
          <span className="block w-[22px] h-[1.5px] bg-white/70 transition-all duration-300"
            style={{ transform: open ? 'translateY(7px) rotate(45deg)' : 'none' }} />
          <span className="block w-[22px] h-[1.5px] bg-white/70 transition-all duration-300"
            style={{ opacity: open ? 0 : 1 }} />
          <span className="block w-[22px] h-[1.5px] bg-white/70 transition-all duration-300"
            style={{ transform: open ? 'translateY(-7px) rotate(-45deg)' : 'none' }} />
        </button>
      </nav>

      <div className="fixed inset-0 z-[850] bg-[#060a0f] flex flex-col justify-end pb-[14vh] px-[8%]"
        style={{
          clipPath: open ? 'circle(150% at 95% 4%)' : 'circle(0% at 95% 4%)',
          transition: 'clip-path 0.8s cubic-bezier(.16,1,.3,1)',
        }}>
        {links.map((l, i) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
            className="font-[family-name:var(--font-playfair)] text-[clamp(36px,7vw,60px)] font-normal italic text-white/25 hover:text-white block leading-[1.2] transition-colors duration-300"
            style={{
              opacity: open ? 1 : 0,
              transform: open ? 'translateY(0)' : 'translateY(24px)',
              transition: 'opacity 0.5s ease ' + (0.08 + i * 0.06) + 's, transform 0.5s ease ' + (0.08 + i * 0.06) + 's',
            }}>
            {l.label}
          </Link>
        ))}
        <a href="https://wa.me/5583988613922" target="_blank"
          onClick={() => setOpen(false)}
          className="text-[14px] text-[#dfa03a] mt-7 pt-7 border-t border-white/[0.07]"
          style={{ opacity: open ? 1 : 0, transition: 'opacity 0.5s ease 0.38s' }}>
          Falar no WhatsApp
        </a>
      </div>
    </>
  )
}
