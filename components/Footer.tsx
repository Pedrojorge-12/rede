import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#060a0f] border-t border-white/5">
      <div className="px-[6%] py-16 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/5">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-7 h-7 bg-[#c8861a] flex items-center justify-center rounded-sm">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M2 8L8 2L14 8" stroke="#060a0f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 13L8 7L14 13" stroke="#060a0f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="font-bold text-[14px] text-white/80">Rede Licitacoes</span>
          </div>
          <p className="font-[family-name:var(--font-playfair)] italic text-[13px] text-white/30 leading-relaxed mb-6">
            Conquiste mais licitacoes, preocupe-se menos.
          </p>
          <p className="text-[12px] text-white/20 leading-loose mb-6">
            Assessoria completa em licitacoes publicas em todo o Brasil. Desde 2019.
          </p>
          <div className="flex gap-3">
            <a href="#" className="w-8 h-8 border border-white/10 flex items-center justify-center text-[11px] font-bold text-white/30 hover:border-[#c8861a] hover:text-[#dfa03a] transition-all">F</a>
            <a href="https://www.instagram.com/rede.licitacoes" target="_blank" className="w-8 h-8 border border-white/10 flex items-center justify-center text-[11px] font-bold text-white/30 hover:border-[#c8861a] hover:text-[#dfa03a] transition-all">I</a>
            <a href="https://wa.me/5583988613922" target="_blank" className="w-8 h-8 border border-white/10 flex items-center justify-center text-[11px] font-bold text-white/30 hover:border-[#c8861a] hover:text-[#dfa03a] transition-all">W</a>
            <a href="#" className="w-8 h-8 border border-white/10 flex items-center justify-center text-[11px] font-bold text-white/30 hover:border-[#c8861a] hover:text-[#dfa03a] transition-all">L</a>
          </div>
        </div>

        <div>
          <h4 className="text-[10px] font-bold tracking-[2.5px] uppercase text-white/30 mb-5">Empresa</h4>
          <ul className="flex flex-col gap-3">
            <li><Link href="/sobre" className="text-[13px] text-white/35 hover:text-[#dfa03a] transition-colors">Quem somos</Link></li>
            <li><Link href="/servicos" className="text-[13px] text-white/35 hover:text-[#dfa03a] transition-colors">Servicos</Link></li>
            <li><Link href="/como-funciona" className="text-[13px] text-white/35 hover:text-[#dfa03a] transition-colors">Como funciona</Link></li>
            <li><Link href="/faq" className="text-[13px] text-white/35 hover:text-[#dfa03a] transition-colors">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] font-bold tracking-[2.5px] uppercase text-white/30 mb-5">Recursos</h4>
          <ul className="flex flex-col gap-3">
            <li><Link href="/faq" className="text-[13px] text-white/35 hover:text-[#dfa03a] transition-colors">Duvidas frequentes</Link></li>
            <li><a href="https://auniao.pb.gov.br/doe" target="_blank" className="text-[13px] text-white/35 hover:text-[#dfa03a] transition-colors">Noticias do setor</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] font-bold tracking-[2.5px] uppercase text-white/30 mb-5">Contato</h4>
          <ul className="flex flex-col gap-3">
            <li><a href="https://wa.me/5583988613922" target="_blank" className="text-[13px] text-white/35 hover:text-[#dfa03a] transition-colors">WhatsApp</a></li>
            <li><a href="mailto:redelicitacaopj@gmail.com" className="text-[13px] text-white/35 hover:text-[#dfa03a] transition-colors">E-mail</a></li>
            <li><Link href="/contato" className="text-[13px] text-white/35 hover:text-[#dfa03a] transition-colors">Solicitar orcamento</Link></li>
          </ul>
        </div>
      </div>
      <div className="px-[6%] py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-[12px] text-white/20">
        <span>2025 Rede Licitacoes. Todos os direitos reservados.</span>
        <span>Campina Grande, PB - Brasil</span>
        <span className="font-[family-name:var(--font-playfair)] italic">Conquiste mais licitacoes, preocupe-se menos.</span>
      </div>
    </footer>
  )
}
