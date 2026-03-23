import RevealOnScroll from "./RevealOnScroll";
import dayBaby2 from "@/assets/day-baby2.jpg";

const items = [
  { bold: "1 hora de consulta", rest: " por videochamada com a Dayane" },
  { bold: "Ficha de pré-avaliação", rest: " do seu caso antes da chamada" },
  { bold: "Orientações práticas e personalizadas", rest: " para a sua situação" },
  { bold: "sono, amamentação, rotina e cuidados", rest: " com bebê de 0 a 12 meses", prefix: "Atende " },
  { bold: "só no seu caso", rest: ", sem protocolo genérico", prefix: "Atenção total, " },
];

const Included = () => (
  <section className="py-[88px] bg-secondary">
    <div className="max-w-[880px] mx-auto px-8">
      <RevealOnScroll><p className="text-[11px] font-bold tracking-[0.18em] uppercase text-primary mb-3.5">O que está incluso</p></RevealOnScroll>
      <RevealOnScroll delay={0.1}><h2 className="font-serif text-[clamp(28px,3.8vw,44px)] leading-[1.2] tracking-tight text-foreground mb-4">Tudo que você precisa.<br/>Nada além disso.</h2></RevealOnScroll>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_380px] gap-16 items-center mt-12">
        <ul className="flex flex-col gap-4">
          {items.map((item, i) => (
            <RevealOnScroll key={i} delay={i * 0.1}>
              <li className="flex items-start gap-3.5 text-[15px] text-ink-mid leading-relaxed">
                <span className="w-7 h-7 rounded-full bg-primary flex-shrink-0 flex items-center justify-center mt-0.5">
                  <svg className="w-3 h-3 stroke-primary-foreground" viewBox="0 0 24 24" fill="none" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                </span>
                <span>{item.prefix}<strong className="font-semibold text-foreground">{item.bold}</strong>{item.rest}</span>
              </li>
            </RevealOnScroll>
          ))}
        </ul>

        <RevealOnScroll delay={0.2} className="hidden md:block relative">
          <img className="w-full h-[360px] object-cover object-top rounded-[20px_20px_100px_20px]" src={dayBaby2} alt="Dayane com bebê" />
          <div className="absolute -bottom-[18px] -left-[18px] w-[108px] h-[108px] rounded-full bg-accent flex flex-col items-center justify-center shadow-[0_8px_28px_rgba(217,79,110,0.35)] text-accent-foreground text-center">
            <strong className="font-serif text-[30px] leading-none">1h</strong>
            <span className="text-[9px] font-bold tracking-[0.06em] mt-0.5 opacity-85 uppercase">SÓ PRA<br/>VOCÊ</span>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  </section>
);

export default Included;
