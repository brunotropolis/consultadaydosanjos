import RevealOnScroll from "./RevealOnScroll";

const CtaSection = () => (
  <section className="py-[88px]" id="comprar">
    <div className="max-w-[880px] mx-auto px-8">
      <RevealOnScroll>
        <div className="bg-gradient-to-br from-[hsl(192,40%,19%)] via-primary-dark to-primary rounded-[28px] p-16 md:p-[64px_56px] text-center relative overflow-hidden">
          <div className="absolute w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.05)_0%,transparent_70%)] -top-[150px] -right-[100px] pointer-events-none" />

          <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-primary-foreground/45 mb-4">Investimento</p>
          <h2 className="font-serif text-[clamp(24px,3.2vw,38px)] text-primary-foreground leading-[1.2] tracking-tight mb-3.5">Você vai sair dessa conversa<br/>sabendo exatamente o que fazer.</h2>
          <p className="text-base text-primary-foreground/60 font-light mb-11 max-w-[480px] mx-auto">Sem achismo. Sem mais buscas. Uma hora com atenção total, no seu bebê, na sua realidade.</p>

          <div className="inline-flex flex-col items-center bg-primary-foreground/10 border border-primary-foreground/20 rounded-[20px] py-7 px-12 mb-8 backdrop-blur-sm">
            <p className="text-[13px] text-primary-foreground/50 mb-1.5">à vista por</p>
            <p className="font-serif text-[54px] md:text-[54px] text-[42px] text-primary-foreground leading-none tracking-tight"><sup className="text-2xl align-super">R$</sup>397</p>
            <p className="text-xs text-primary-foreground/40 my-2">ou parcelado em</p>
            <p className="text-sm text-primary-foreground/60"><strong className="text-primary-foreground">12x de R$ 37,xx</strong> no cartão</p>
          </div>

          <br />
          <a href="#" className="inline-flex items-center justify-center gap-2.5 bg-accent text-accent-foreground font-bold text-base py-5 px-[52px] rounded-full shadow-[0_8px_32px_rgba(217,79,110,0.4)] hover:brightness-90 hover:-translate-y-0.5 transition-all">
            Quero minha hora com a Day
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>

          <div className="flex items-center justify-center gap-6 mt-6 flex-wrap">
            {[
              { icon: <><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></>, label: "Compra 100% segura" },
              { icon: <><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></>, label: "Pix e cartão" },
              { icon: <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>, label: "Acesso imediato" },
            ].map((t, i) => (
              <span key={i} className="text-xs text-primary-foreground/40 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 stroke-primary-foreground/40" viewBox="0 0 24 24" fill="none" strokeWidth="2">{t.icon}</svg>
                {t.label}
              </span>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </div>
  </section>
);

export default CtaSection;
