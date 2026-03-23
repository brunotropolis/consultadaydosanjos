import RevealOnScroll from "./RevealOnScroll";
import dayNursery from "@/assets/day-nursery.jpg";
import dayBaby2 from "@/assets/day-baby2.jpg";
import dayBaby1 from "@/assets/day-baby1.jpg";

const PhotoBand = () => (
  <div className="bg-primary relative overflow-hidden py-20">
    <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/65 to-transparent" />
    <div className="max-w-[1080px] mx-auto px-8 grid grid-cols-1 md:grid-cols-[1fr_460px] gap-12 items-center relative z-10">
      <div className="text-primary-foreground">
        <RevealOnScroll><p className="text-[11px] font-bold tracking-[0.18em] uppercase text-primary-foreground/50 mb-3.5">Por que funciona</p></RevealOnScroll>
        <RevealOnScroll delay={0.1}><h2 className="font-serif text-[clamp(28px,3.5vw,44px)] leading-[1.2] tracking-tight mb-4 text-primary-foreground">Informação genérica não resolve. O que resolve é alguém que olha <em className="italic text-primary-foreground/70">só pra você.</em></h2></RevealOnScroll>
        <RevealOnScroll delay={0.2}><p className="text-base leading-[1.8] text-primary-foreground/70 font-light mb-8">Cada bebê é diferente. Cada mãe está num momento diferente. E a Day sabe disso porque viveu antes de ensinar.</p></RevealOnScroll>
        <RevealOnScroll delay={0.3}>
          <a href="#comprar" className="bg-accent text-accent-foreground font-bold text-[15px] px-8 py-4 rounded-full shadow-[0_6px_24px_rgba(217,79,110,0.4)] hover:brightness-90 hover:-translate-y-0.5 transition-all inline-block">
            Agendar minha consulta →
          </a>
        </RevealOnScroll>
      </div>

      <RevealOnScroll delay={0.1} className="hidden md:block relative h-[400px]">
        <img className="absolute w-[260px] h-[260px] rounded-full object-cover border-4 border-primary-foreground/20 right-0 top-5" src={dayNursery} alt="Day no quarto do bebê" />
        <img className="absolute w-[188px] h-[188px] rounded-full object-cover border-4 border-accent/55 right-[200px] bottom-2.5" src={dayBaby1} alt="Day sorrindo" />
        <img className="absolute w-[128px] h-[128px] rounded-full object-cover border-4 border-primary-foreground/40 right-[66px] bottom-12" src={dayBaby2} alt="Day com bebê" />
      </RevealOnScroll>
    </div>
  </div>
);

export default PhotoBand;
