import Link from "next/link";

export default function About() {
  return (
    <section id="about" className="max-w-wide mx-auto px-7 pt-24 md:pt-28">
      <p className="eyebrow">about</p>

      <div className="space-y-4 text-[15px] leading-relaxed text-ink-soft dark:text-white/80">
        <p>
          I grew up in <span className="text-[#232D4B] dark:text-[#6B7FBF]">Charlottesville</span>, {" "}
          <span className="text-[#E57200] dark:text-[#F5A64D]">Virginia</span>, and have always loved making things,
          from Scratch projects and Snap Circuits to robotics and Arduino. That interest led me to study computer science 
          at Northeastern, where I loved my first CS course in Racket because it focused on understanding what a program 
          is doing, not just getting it to work.
        </p>
        <p>
          I still enjoy figuring out how things work, and applying that understanding to problems that matter. I’ve 
          worked on Android features for Priceline and tools that help local nonprofits coordinate food distribution. I’m 
          now a software engineer co-op at {" "}
          <a href="https://www.whoop.com" rel="noreferrer" className="text-black dark:text-white hover:font-semibold transition-colors" data-cursor-hover target="_blank">WHOOP</a>{" "}
          and Director of Operations at {" "}
          <a href="https://c4cneu.com" rel="noreferrer" className="text-[#605ACD] hover:font-semibold transition-colors" data-cursor-hover target="_blank">Code4Community</a>. 
          These experiences have drawn me toward technology that responds to real needs.
        </p>
        <p>
          Outside of work, I love trying new restaurants (and rating them on Beli), staying
          active, and baking. See what I'm up to right now{" "}
          <a href="/current" className="text-fuchsia hover:font-semibold" data-cursor-hover>here</a>.
        </p>
      </div>
    </section>
  );
}
