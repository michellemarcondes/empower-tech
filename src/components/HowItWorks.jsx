const Step = ({ icon, title, text }) => (
  <div className="rounded-2xl bg-lilas-claro p-6">
    <div className="mb-3">{icon}</div>
    <div className="font-poppins text-[16px] font-semibold mb-1">{title}</div>
    <div className="font-nunito text-[14px]">{text}</div>
  </div>
)

export default function HowItWorks() {
  return (
    <section id="how" className="section-padding" aria-label="Como funciona">
      <div className="container">
        <h2 className="font-poppins text-[34px] text-roxo-escuro mb-6">Como funciona</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Step title="Toque" text="Três toques rápidos ativam a pulseira." icon={<Icon name="tap"/>} />
          <Step title="Conexão" text="Bluetooth LE 5.0 com fallback via Wi‑Fi." icon={<Icon name="bluetooth"/>} />
          <Step title="Contato" text="O app notifica e liga para o contato." icon={<Icon name="phone"/>} />
        </div>
      </div>
    </section>
  )
}

function Icon({ name }) {
  const common = "w-16 h-16 text-roxo-escuro";
  switch (name) {
    case 'tap':
      return (<svg className={common} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 11v9m0 0-3-3m3 3 3-3M6 8a6 6 0 1 1 12 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>)
    case 'bluetooth':
      return (<svg className={common} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="m7 7 10 10-5 4V3l5 4L7 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>)
    case 'phone':
      return (<svg className={common} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.09 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.3 1.77.57 2.61a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.47-1.14a2 2 0 0 1 2.11-.45c.84.27 1.71.45 2.61.57A2 2 0 0 1 22 16.92Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>)
    default:
      return null
  }
}


