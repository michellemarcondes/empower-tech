import pulseira from '../assets/images/pulseira.jpg'

export default function Hero() {
  return (
    <section className="gradient-bg py-12 md:py-12" aria-label="Seção principal">
      <div className="container grid md:grid-cols-2 gap-10 md:gap-6 items-center">
        <div className="md:pl-16">
          <h1 className="font-bangers text-[28px] md:text-[56px] leading-tight tracking-[2px] text-roxo-escuro mb-4">EMPOWER TECH</h1>
          <p className="font-nunito text-[18px] md:text-[22px] leading-snug text-preto-suave/90 max-w-[680px]">"Seguro para elas, seguro para nós."</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a href="#product" className="btn-primary w-full sm:w-40 h-12 inline-flex items-center justify-center" aria-label="Conhecer a pulseira">
              <span>Conheça a pulseira</span>
            </a>
            <a href="#about" className="btn-secondary w-full sm:w-40 h-12 inline-flex items-center justify-center" aria-label="Quero participar do piloto">
              <span>Quero participar do piloto</span>
            </a>
          </div>
        </div>
        <div className="flex justify-center items-center md:pr-16">
          <img 
            src={pulseira} 
            alt="Pulseira Empower: protótipo com acabamento discreto em rosa" 
            className="w-[260px] md:w-[420px] h-auto rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </section>
  )
}


