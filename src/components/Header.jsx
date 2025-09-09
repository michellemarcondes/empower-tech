import logo from '../assets/images/logo.png'

export default function Header() {
  return (
    <header className="h-20 flex items-center bg-off-white/60 backdrop-blur supports-[backdrop-filter]:bg-off-white/70 border-b border-lilas-claro/60">
      <div className="container flex items-center justify-between">
        <a href="#" className="flex items-center gap-3" aria-label="Ir para o início">
          <img src={logo} alt="Logo Empower Tech — mulher estilizada com asas lilás" className="h-12 w-auto" />
        </a>
        <nav className="hidden md:flex items-center gap-7 font-poppins text-[16px] text-preto-suave">
          <a href="#about" className="hover:text-roxo-escuro">Sobre</a>
          <a href="#product" className="hover:text-roxo-escuro">Produto</a>
          <a href="#impact" className="hover:text-roxo-escuro">Impacto</a>
          <a href="#how" className="hover:text-roxo-escuro">Como funciona</a>
          <a href="#contact" className="hover:text-roxo-escuro">Contato</a>
        </nav>
        <button className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border-2 border-roxo-suave text-roxo-escuro" aria-label="Abrir menu">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
      </div>
    </header>
  )
}


