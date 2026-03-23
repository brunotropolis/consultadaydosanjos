import { useState } from "react";
import RevealOnScroll from "./RevealOnScroll";

const faqs = [
  { q: "Quais assuntos posso tirar dúvidas?", a: "Sono, amamentação, rotina, pega, despertares, desmame, choro, cólica, fases de desenvolvimento. Tudo o que envolve os cuidados com o bebê de 0 a 12 meses. A hora é sua, use como precisar." },
  { q: "Como funciona o agendamento?", a: "Assim que finalizar a compra, você recebe o acesso para agendar a consulta diretamente na minha agenda, escolhendo o dia e horário que funcionar melhor pra você." },
  { q: "A consulta tem acompanhamento depois?", a: "Essa consulta não inclui acompanhamento pós-atendimento. Se você quiser um acompanhamento mais próximo, as consultas de amamentação e sono têm esse formato." },
  { q: "Funciona para bebês de qualquer idade?", a: "Sim, a consulta atende bebês de 0 a 12 meses." },
  { q: "Posso gravar a consulta?", a: "Sim, a gravação fica por sua conta, pelo aplicativo que preferir." },
];

const Faq = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-[88px] bg-card">
      <div className="max-w-[880px] mx-auto px-8">
        <RevealOnScroll><p className="text-[11px] font-bold tracking-[0.18em] uppercase text-primary mb-3.5">Dúvidas</p></RevealOnScroll>
        <RevealOnScroll delay={0.1}><h2 className="font-serif text-[clamp(28px,3.8vw,44px)] leading-[1.2] tracking-tight text-foreground mb-4">Perguntas frequentes</h2></RevealOnScroll>

        <div className="max-w-[640px] mx-auto mt-12">
          {faqs.map((f, i) => (
            <div key={i} className={`border-b border-border ${i === 0 ? 'border-t' : ''}`}>
              <button
                className="w-full flex items-center justify-between gap-5 py-[22px] text-left text-[15px] font-semibold text-foreground hover:text-primary transition-colors"
                onClick={() => setOpen(open === i ? null : i)}
              >
                {f.q}
                <span className={`w-8 h-8 rounded-full border-[1.5px] flex items-center justify-center flex-shrink-0 transition-all duration-300 ${open === i ? 'bg-primary border-primary' : 'border-border'}`}>
                  <svg className={`w-3.5 h-3.5 stroke-[2.5] fill-none transition-transform duration-300 ${open === i ? 'stroke-primary-foreground rotate-45' : 'stroke-primary'}`} viewBox="0 0 24 24">
                    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                </span>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${open === i ? 'max-h-40 pb-5' : 'max-h-0'}`}>
                <p className="text-sm leading-[1.85] text-ink-soft font-light">{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
