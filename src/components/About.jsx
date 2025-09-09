import logo from '../assets/images/logo.png'

export default function About() {
  return (
    <section id="about" className="section-padding" aria-label="Sobre nós">
      <div className="container px-2">
        <div className="grid md:grid-cols-2 gap-0.5 items-center">
          <div className="flex justify-center md:justify-start">
            <img src={logo} alt="Logo Empower Tech — mulher estilizada com asas lilás" className="w-[300px] h-auto" />
          </div>
          <div>
            <h2 className="font-poppins text-[34px] text-roxo-escuro mb-6">Sobre nós</h2>
            <p className="font-nunito text-[18px] max-w-[920px]">
              A Empower Tech nasceu dentro da Fundação Bradesco, unindo alunos da 1ª, 2ª e 3ª séries do Ensino Médio para transformar tecnologia em proteção. Somos um time multidisciplinar que combina robótica, programação web e mobile para desenvolver soluções práticas que priorizam a segurança e o bem-estar das mulheres. Acreditamos que inovação e empatia caminham juntas — e por isso criamos dispositivos e aplicativos pensados para prevenir situações de risco e facilitar o acesso a ajuda quando ela é mais necessária.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}


