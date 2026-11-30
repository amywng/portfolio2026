import GalleryWall from "@/components/GalleryWall";

export default function Hero() {
  return (
    <section id="hero" className="max-w-wide mx-auto px-7 pt-32 md:pt-36">
      <div className="grid gap-y-8 md:grid-cols-[1.1fr_380px] md:gap-x-14 items-center">
        <div>
          <p className="text-sm text-muted mb-3">
            software engineer & artist
          </p>
          <h1 className="font-display font-medium text-[clamp(3rem,10vw,3.75rem)] md:text-7xl leading-none tracking-[-0.04em] text-ink dark:text-paper">
            Amy Wang
          </h1>
          <div className="w-10 h-px bg-fuchsia my-6" />
          <p className="max-w-xl text-base text-ink-soft dark:text-white/80 leading-relaxed">
            I'm a senior at Northeastern University majoring in Computer Science and Media Arts
            with a minor in Chinese. I like building things, learning new Vim and Unix commands, 
            and following stack traces.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <span>based in — Boston</span>
            <span>currently — SWE Co-op at WHOOP</span>
          </div>
        </div>
        <GalleryWall />
      </div>
    </section>
  );
}
