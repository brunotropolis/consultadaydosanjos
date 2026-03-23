import RevealOnScroll from "./RevealOnScroll";
import dayBio from "@/assets/day-bio.jpg";

const stats = [
  { val: "+21k", lbl: "alunas" },
  { val: "782k", lbl: "YouTube" },
  { val: "615k", lbl: "Instagram" },
  { val: "651k", lbl: "TikTok" },
];

const Bio = () => (
  <section className="py-[88px] bg-card">
    <div className="max-w-[1080px] mx-auto px-8">
      <div className="grid grid-cols-1 md:grid-cols-[400px_1fr] gap-16 items-start">
        <RevealOnScroll className="hidden md:block relative">
          <img className="w-full h-[500px] object-cover object-top rounded-[160px_20px_160px_20px]" src={dayBio} alt="Dayane dos Anjos" />
          <div className="absolute -top-3.5 -left-3.5 right-3.5 bottom-3.5 rounded-[160px_20px_160px_20px] border-2 border-muted -z-10" />
        </RevealOnScroll>

        <RevealOnScroll delay={0.1} className="pt-5">
          <p className="text-xs font-bold tracking-[0.15em] uppercase text-primary mb-3">Quem vai te atender</p>
          <h2 className="font-serif text-[clamp(28px,3vw,38px)] tracking-tight text-foreground mb-6 leading-[1.2]">Dayane dos Anjos</h2>
          <p className="text-[15px] leading-[1.85] text-ink-mid font-light mb-4">Sou mãe, e antes de ser consultora, fui uma mãe perdida — sentindo dor ao amamentar sem entender por quê, sem saber a quem recorrer, cheia de opiniões ao redor e sem clareza sobre nada.</p>
          <p className="text-[15px] leading-[1.85] text-ink-mid font-light mb-4">Foi vivendo isso que entendi que informação genérica não resolve. <strong className="text-foreground font-semibold">O que resolve é alguém que olha pra você, pro seu bebê e pro que está acontecendo na sua casa.</strong></p>
          <p className="text-[15px] leading-[1.85] text-ink-mid font-light">É isso que faço em cada consulta.</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-px mt-9 overflow-hidden rounded-2xl border border-border">
            {stats.map((s, i) => (
              <div key={i} className="py-[18px] px-2 text-center bg-card">
                <span className="font-serif text-[22px] text-primary block">{s.val}</span>
                <span className="text-[11px] text-ink-soft font-medium mt-1">{s.lbl}</span>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </div>
  </section>
);

export default Bio;
