import Image from "next/image";

const work = [
  { href: "#jachao", name: "Jachao", what: "Health app for Nepal, on Google Play" },
  { href: "#blog-agent", name: "Blog Agent", what: "Researches and writes, with your approval" },
  { href: "#food-delivery", name: "Food Delivery API", what: "Orders, menus and roles over REST" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="grid lg:min-h-[min(calc(100svh-4rem),54rem)] lg:grid-cols-[minmax(0,1fr)_40vw]"
    >
      <div className="flex flex-col justify-between gap-14 px-5 py-12 sm:px-8 lg:py-16 lg:pr-14 lg:pl-[max(2rem,calc((100vw-72rem)/2))]">
        <div>
          <h1 className="text-[clamp(2.9rem,6.2vw,5.75rem)] leading-[0.94] font-[680] tracking-[-0.03em] [font-stretch:82%]">
            Anjil Timsina builds AI products and the backends behind them.
          </h1>
          <p className="mt-7 max-w-[34rem] text-xl leading-normal text-muted">
            I study computer engineering at Pulchowk Campus in Kathmandu. Most of my
            work is in Python: LLM agents, FastAPI services and PostgreSQL.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href="mailto:anjiltimsina1234@gmail.com"
              className="bg-window px-6 py-3 font-semibold text-paper hover:bg-window-dark"
            >
              Email me
            </a>
            <a href="https://github.com/anjiltimsina" className="link">
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/anjil-timsina-a45838297/"
              className="link"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <ul className="border-t border-ink">
          {work.map((w) => (
            <li key={w.href} className="border-b border-line">
              <a
                href={w.href}
                className="group grid gap-x-6 py-3 sm:grid-cols-[11rem_1fr] sm:items-baseline"
              >
                <span className="font-semibold group-hover:text-window group-hover:underline group-hover:underline-offset-4">
                  {w.name}
                </span>
                <span className="text-muted">{w.what}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative order-first h-[44svh] max-h-[32rem] lg:order-none lg:h-auto lg:max-h-none">
        <Image
          src="/images/anjil__.jpeg"
          alt="Anjil standing in a garden in front of a house with a red roof and prayer flags"
          fill
          preload
          sizes="(min-width: 1024px) 60vw, 110vw"
          className="object-cover object-[46%_22%] lg:object-[46%_30%]"
        />
      </div>
    </section>
  );
}
