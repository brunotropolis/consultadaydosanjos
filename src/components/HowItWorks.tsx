import RevealOnScroll from "./RevealOnScroll";

const steps = [
  { title: "Você agenda", desc: "Assim que finalizar a compra, recebe o acesso para agendar direto na minha agenda, no melhor horário pra você." },
  { title: "Você preenche a ficha", desc: "Antes da nossa conversa, você responde uma ficha rápida sobre você, seu bebê e o que está acontecendo. Assim eu já chego preparada pro seu caso." },
  { title: "A gente se encontra", desc: "1 hora de videochamada focada no seu caso. Você faz as perguntas que quiser. Eu analiso, oriento e te entrego um caminho claro." },
  { title: "Você sai sabendo o que fazer", desc: "Sem mais \"mas será que é isso?\". Você sai com orientações práticas pra aplicar hoje, sobre o seu bebê." },
];

const HowItWorks = () => (
  <section className="py-[88px] bg-card" id="como-funciona">
    <div className="max-w-[880px] mx-auto px-8">
      <RevealOnScroll><p className="text-[11px] font-bold tracking-[0.18em] uppercase text-primary mb-3.5">Como funciona</p></RevealOnScroll>
      <RevealOnScroll delay={0.1}><h2 className="font-serif text-[clamp(28px,3.8vw,44px)] leading-[1.2] tracking-tight text-foreground mb-4">1 hora que é <em className="not-italic text-primary">só sua</em></h2></RevealOnScroll>
      <RevealOnScroll delay={0.2}><p className="text-[17px] text-ink-soft leading-[1.75] font-light max-w-[560px]">Sem roteiro fixo. Sono, amamentação, rotina, pega, despertares — o que estiver te travando nesse momento.</p></RevealOnScroll>

      <div className="max-w-[640px] mx-auto mt-12">
        {steps.map((s, i) => (
          <RevealOnScroll key={i} delay={i * 0.1}>
            <div className="grid grid-cols-[72px_1fr] gap-6 pb-9 relative">
              {i < steps.length - 1 && (
                <div className="absolute left-[35px] top-[72px] bottom-0 w-0.5 bg-[repeating-linear-gradient(to_bottom,hsl(var(--muted))_0,hsl(var(--muted))_6px,transparent_6px,transparent_12px)]" />
              )}
              <div className="w-[72px] h-[72px] rounded-full bg-primary text-primary-foreground font-serif text-[26px] flex items-center justify-center flex-shrink-0 relative z-10 shadow-[0_6px_20px_rgba(42,138,152,0.3)]">
                {i + 1}
              </div>
              <div className="pt-3.5">
                <h3 className="font-serif text-[22px] text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-ink-soft leading-[1.75] font-light">{s.desc}</p>
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
