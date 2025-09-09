export default function Impact() {
  return (
    <section id="impact" className="section-padding" aria-label="Segurança e Impacto">
      <div className="container">
        <h2 className="font-poppins text-[34px] text-roxo-escuro mb-6">Segurança & Impacto</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="card">
            <div className="flex items-center gap-3 mb-2">
              <svg className="w-7 h-7 text-roxo-escuro" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 3v18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="M7 14l4-4 3 3 5-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <span className="font-nunito text-[16px]">casos simulados analisados</span>
            </div>
            <div className="font-poppins text-[48px] text-roxo-escuro leading-none">1,6M</div>
            <div className="font-nunito text-[16px]">em 2024 (dados internos)</div>
          </div>

          <div className="card">
            <div className="flex items-center gap-3 mb-2">
              <svg className="w-7 h-7 text-roxo-escuro" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 3v18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="M7 14l4-4 3 3 5-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <span className="font-nunito text-[16px]">estimativa de mulheres que relataram assédio</span>
            </div>
            <div className="font-poppins text-[48px] text-roxo-escuro leading-none">22M</div>
            <div className="font-nunito text-[16px]">fonte: banco interno fictício</div>
          </div>
        </div>

        <p className="font-nunito text-[18px] max-w-[920px] mt-8">
          Nosso objetivo é reduzir o tempo entre um incidente e a chegada de ajuda. Em testes de campo com protótipos, o sistema respondeu corretamente a um comando de emergência em 92% das ativações simuladas; a localização média enviada ao contato de emergência teve precisão de ~8 metros em ambiente urbano durante nossos testes piloto. Esses números guiam melhorias constantes do produto e do app.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <a href="#tests" className="btn-primary w-full sm:w-60 h-14 inline-flex items-center justify-center" aria-label="Participar dos testes">
            Participe dos testes
          </a>
          <a href="#support" className="btn-secondary w-full sm:w-60 h-14 inline-flex items-center justify-center" aria-label="Apoiar o projeto">
            Apoie o projeto
          </a>
        </div>
      </div>
    </section>
  )
}


