const Navbar = () => (
  <nav className="sticky top-0 z-50 bg-background/96 backdrop-blur-lg border-b border-border px-8">
    <div className="max-w-[1080px] mx-auto flex items-center justify-between h-16">
      <div className="font-serif text-base text-primary flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
        Manual do Recém-Nascido
      </div>
      <a
        href="#comprar"
        className="bg-accent text-accent-foreground text-[13px] font-semibold px-6 py-2.5 rounded-full transition-all hover:brightness-90 hover:-translate-y-0.5"
      >
        Quero minha hora com a Day
      </a>
    </div>
  </nav>
);

export default Navbar;
