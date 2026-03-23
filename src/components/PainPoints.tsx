import RevealOnScroll from "./RevealOnScroll";

const cards = [
  { icon: "😮‍💨", text: "Está exausta de tentar coisas que funcionam pra todo mundo, menos pro seu bebê" },
  { icon: "🎯", text: "Quer uma orientação de alguém que olhe só pra você, não pra um caso genérico" },
  { icon: "🗺️", text: "Sente que precisa de direcionamento claro, não de mais informação pra interpretar sozinha" },
  { icon: "⏱️", text: "Está no limite e quer resolver isso agora, com quem realmente entende" },
  { icon: "🤯", text: "Cansou de receber opiniões diferentes de pessoas diferentes e não saber em quem confiar" },
  { icon: "✅", text: "Quer sair de uma conversa sabendo exatamente o que fazer, sem mais achismo" },
];

const PainPoints = () => (
  <section className="py-[88px]">
    <div className="max-w-[880px] mx-auto px-8">
      <RevealOnScroll><p className="text-[11px] font-bold tracking-[0.18em] uppercase text-primary mb-3.5">Essa consulta é pra você que...</p></RevealOnScroll>
      <RevealOnScroll delay={0.1}><h2 className="font-serif text-[clamp(28px,3.8vw,44px)] leading-[1.2] tracking-tight text-foreground mb-4">Você se identifica com <em className="not-italic text-primary">alguma dessas</em> situações?</h2></RevealOnScroll>
      <RevealOnScroll delay={0.2}><p className="text-[17px] text-ink-soft leading-[1.75] font-light max-w-[560px]">Se sim, essa hora com a Day pode ser exatamente o que você está precisando.</p></RevealOnScroll>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-12">
        {cards.map((c, i) => (
          <RevealOnScroll key={i} delay={Math.floor(i / 2) * 0.1}>
            <div className={`bg-card border border-border rounded-2xl p-5 flex items-start gap-3.5 transition-all hover:shadow-[0_8px_28px_rgba(42,138,152,0.1)] hover:-translate-y-0.5 border-l-[3px] ${i % 2 === 0 ? 'border-l-primary' : 'border-l-accent'}`}>
              <span className="text-xl flex-shrink-0 mt-0.5">{c.icon}</span>
              <p className="text-sm leading-relaxed text-ink-mid">{c.text}</p>
            </div>
          </RevealOnScroll>
        ))}
      </div>

      <RevealOnScroll>
        <div className="mt-12 bg-accent-pale border-l-4 border-accent rounded-r-[20px] py-[30px] px-[36px]">
          <p className="text-base leading-[1.85] text-ink-mid font-light mb-3.5">A maternidade não avisa quando vai apertar. De repente você está no meio da madrugada, exausta, buscando resposta em algum lugar enquanto o bebê chora, ou aguentando dor toda mamada sem entender o que está errado.</p>
          <p className="text-base leading-[1.85] text-ink-mid font-light mb-3.5">Você não está errando. Você só ainda não teve alguém que parasse, te ouvisse com atenção e olhasse pro que está acontecendo com o seu bebê, de verdade.</p>
          <p className="text-base leading-[1.85] text-ink-mid font-light"><strong className="text-foreground font-semibold">É exatamente isso que acontece nessa hora.</strong></p>
        </div>
      </RevealOnScroll>
    </div>
  </section>
);

export default PainPoints;
