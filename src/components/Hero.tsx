import RevealOnScroll from "./RevealOnScroll";
import dayBaby1 from "@/assets/day-baby1.jpg";

const Hero = () => (
  <section className="bg-primary relative overflow-hidden">
    <div className="absolute w-[600px] h-[600px] rounded-full bg-primary-foreground/5 -top-[120px] -right-[120px] pointer-events-none" />
    <div className="absolute w-[400px] h-[400px] rounded-full border border-primary-foreground/10 -top-10 -right-10 pointer-events-none" />

    <div className="max-w-[1080px] mx-auto px-8 grid grid-cols-1 md:grid-cols-[1fr_400px] gap-0 items-end relative z-10">
      <div className="py-20 md:py-[80px] md:pb-[72px]">
        <RevealOnScroll>
          <div className="inline-flex items-center gap-2.5 bg-primary-foreground/10 border border-primary-foreground/20 rounded-full px-4 py-1.5 pl-2 mb-7">
            <div className="w-[26px] h-[26px] rounded-full bg-accent flex items-center justify-center text-[13px]">🤱</div>
            <span className="text-xs font-semibold tracking-[0.1em] uppercase text-primary-foreground/80">Uma hora. Só você e a Day.</span>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <h1 className="font-serif text-[clamp(34px,5vw,58px)] leading-[1.1] tracking-tight text-primary-foreground mb-6">
            Você não precisa
            <em className="block not-italic text-primary-foreground/70">descobrir sozinha</em>
            o que está acontecendo com o seu bebê.
          </h1>
        </RevealOnScroll>

        <RevealOnScroll delay={0.2}>
          <p className="text-[17px] leading-[1.75] text-primary-foreground/75 font-light max-w-[440px] mb-10">
            Em 1 hora por videochamada, a Dayane analisa o seu caso e te entrega orientações práticas, feitas pra você, pro seu bebê e pra sua realidade. <strong className="text-primary-foreground font-semibold">Sem resposta genérica. Com atenção total.</strong>
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.3}>
          <div className="flex items-center gap-4 flex-wrap">
            <a href="#comprar" className="bg-accent text-accent-foreground font-bold text-[15px] px-8 py-4 rounded-full shadow-[0_6px_24px_rgba(217,79,110,0.4)] hover:brightness-90 hover:-translate-y-0.5 transition-all inline-flex items-center gap-2">
              Quero minha hora com a Day
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
            <a href="#como-funciona" className="text-primary-foreground/65 text-sm font-medium inline-flex items-center gap-1.5 hover:text-primary-foreground transition-colors">
              Como funciona
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
            </a>
          </div>
        </RevealOnScroll>
      </div>

      <RevealOnScroll delay={0.2} className="hidden md:block relative self-end">
        <img className="w-full h-[520px] object-cover object-top rounded-t-[200px] brightness-[1.02] contrast-[1.02]" src={dayBaby1} alt="Dayane dos Anjos com bebê" />
        <div className="absolute -left-8 bottom-[52px] bg-card rounded-[18px] p-4 px-5 w-[196px] shadow-[0_12px_40px_rgba(0,0,0,0.15)]">
          <div className="text-[11px] font-bold tracking-[0.1em] uppercase text-primary mb-1">Alunas</div>
          <div className="font-serif text-[28px] text-foreground leading-none mb-0.5">+21.000</div>
          <div className="text-xs text-ink-soft">em mais de 20 países</div>
        </div>
      </RevealOnScroll>
    </div>

    <svg className="block leading-[0] -mt-px" viewBox="0 0 1440 56" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 56L80 46C160 36 320 16 480 10C640 4 800 12 960 22C1120 32 1280 44 1360 50L1440 56V56H0Z" fill="hsl(var(--background))"/>
    </svg>
  </section>
);

export default Hero;
