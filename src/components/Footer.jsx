export default function Footer() {
  return (
    <footer className="bg-roxo-escuro h-[120px] text-off-white flex items-center" aria-label="Rodapé">
      <div className="container flex items-center justify-between">
        <p className="text-[14px]">© {new Date().getFullYear()} Empower Tech. Todos os direitos reservados.</p>
        <div className="flex items-center gap-4">
          <a href="#" aria-label="Instagram" className="w-9 h-9 grid place-items-center rounded-full bg-white/10 hover:bg-white/20">
            <svg className="w-5 h-5 text-off-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
          </a>
          <a href="#" aria-label="Facebook" className="w-9 h-9 grid place-items-center rounded-full bg-white/10 hover:bg-white/20">
            <svg className="w-5 h-5 text-off-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 9h3V6h-3a3 3 0 0 0-3 3v3H8v3h3v6h3v-6h3l1-3h-4V9a1 1 0 0 1 1-1Z" fill="currentColor"/></svg>
          </a>
          <a href="#" aria-label="Twitter" className="w-9 h-9 grid place-items-center rounded-full bg-white/10 hover:bg-white/20">
            <svg className="w-5 h-5 text-off-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 5.8c-.7.3-1.5.6-2.3.7.8-.5 1.4-1.2 1.7-2.1-.8.5-1.7.9-2.6 1.1a3.9 3.9 0 0 0-6.7 3.6A11.1 11.1 0 0 1 3.2 5 3.9 3.9 0 0 0 4.4 10c-.6 0-1.2-.2-1.7-.5 0 1.9 1.3 3.5 3.1 3.9-.5.1-1 .2-1.6.1.4 1.6 1.9 2.8 3.6 2.9A7.9 7.9 0 0 1 2 18.6a11.2 11.2 0 0 0 6 1.8c7.2 0 11.2-6 11.2-11.2v-.5c.8-.6 1.4-1.2 1.8-1.9Z" fill="currentColor"/></svg>
          </a>
        </div>
      </div>
    </footer>
  )
}


