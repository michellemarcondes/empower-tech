import pulseira from '../assets/images/pulseira.jpg'

const Feature = ({ icon, title, text }) => (
  <div className="card bg-off-white">
    <div className="mb-3 text-roxo-escuro">
      {icon}
    </div>
    <h3 className="font-poppins text-[18px] mb-2">{title}</h3>
    <p className="font-nunito text-[15px]">{text}</p>
  </div>
)

export default function Product() {
  return (
    <section id="product" className="section-padding bg-rosa-pastel/40" aria-label="Produto">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-10 items-center mb-10">
          <div>
            <h2 className="font-poppins text-[34px] text-roxo-escuro mb-2">Pulseira Empower</h2>
            <p className="font-poppins text-roxo-escuro/80 mb-8">Pequena. Discreta. Poderosa.</p>
            <p className="font-nunito text-[18px] max-w-[920px]">
              Uma pulseira inteligente com mecanismo de ativação por toque (três toques rápidos) que aciona o aplicativo no celular, envia alertas sonoros e localiza a usuária para contatos de emergência ou autoridades.
            </p>
          </div>
          <div className="flex justify-center">
            <img 
              src={pulseira} 
              alt="Pulseira Empower: protótipo com acabamento discreto em rosa" 
              className="w-[300px] h-auto rounded-2xl shadow-lg"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Feature title="Ativação física" text="3 toques no botão capacitivo integrados (ou combinação alternativa configurável)." icon={<Icon name="tap"/>} />
          <Feature title="Conexão" text="Bluetooth Low Energy 5.0; fallback via Wi‑Fi quando disponível." icon={<Icon name="bluetooth"/>} />
          <Feature title="Alerta" text="App envia notificação sonora e SMS/ligação ao contato de emergência." icon={<Icon name="volume"/>} />
          <Feature title="Localização" text="Compartilha GPS em tempo real no app e gera link rastreável." icon={<Icon name="gps"/>} />
          <Feature title="Autonomia" text="Bateria recarregável (USB‑C) — 48h uso / 7 dias standby." icon={<Icon name="battery"/>} />
          <Feature title="Privacidade" text="Dados criptografados e opção de apagar históricos." icon={<Icon name="lock"/>} />
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="font-poppins text-[18px] mb-2">Especificações físicas</h3>
            <ul className="font-nunito text-[15px] list-disc pl-5 space-y-1">
              <li>Diâmetro do módulo: 38 mm</li>
              <li>Largura da pulseira: 12 mm</li>
              <li>Espessura: 8.5 mm</li>
              <li>Peso: ~28 g</li>
              <li>Resistência água IP67</li>
            </ul>
          </div>
          <div className="card">
            <h3 className="font-poppins text-[18px] mb-2">Extras do app</h3>
            <ul className="font-nunito text-[15px] list-disc pl-5 space-y-1">
              <li>Dashboard com histórico de alertas</li>
              <li>Botão falso para testes</li>
              <li>Modo “disfarçado” do app</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Icon({ name }) {
  const common = "w-12 h-12 stroke-[2]";
  const color = "text-roxo-escuro";
  switch (name) {
    case 'tap':
      return (<svg className={`${common} ${color}`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 11v9m0 0-3-3m3 3 3-3M6 8a6 6 0 1 1 12 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>)
    case 'bluetooth':
      return (<svg className={`${common} ${color}`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="m7 7 10 10-5 4V3l5 4L7 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>)
    case 'volume':
      return (<svg className={`${common} ${color}`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11 5 6 9H3v6h3l5 4V5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M15 9a3 3 0 0 1 0 6m2-8a7 7 0 0 1 0 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>)
    case 'gps':
      return (<svg className={`${common} ${color}`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2v2m0 16v2M20 12h2M2 12h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2"/></svg>)
    case 'battery':
      return (<svg className={`${common} ${color}`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="7" width="18" height="10" rx="2" stroke="currentColor" strokeWidth="2"/><path d="M22 10v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>)
    case 'lock':
      return (<svg className={`${common} ${color}`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="11" width="16" height="9" rx="2" stroke="currentColor" strokeWidth="2"/><path d="M8 11V8a4 4 0 1 1 8 0v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>)
    default:
      return null
  }
}


