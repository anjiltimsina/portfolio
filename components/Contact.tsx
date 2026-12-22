const links = [
  { label: "WhatsApp", href: "https://wa.me/9779765558344" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/anjil-timsina-a45838297/" },
  { label: "GitHub", href: "https://github.com/anjiltimsina" },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-window-dark text-paper">
      <div className="wrap py-20 sm:py-28">
        <h2 className="title max-w-[18ch]">Hiring, or stuck on something interesting?</h2>
        <p className="mt-5 max-w-[34rem] text-xl leading-normal">
          I&rsquo;m open to backend and AI/ML roles, and to collaborations. Email is the
          best way to reach me.
        </p>
        <a
          href="mailto:anjiltimsina1234@gmail.com"
          className="mt-10 inline-block text-[clamp(1.4rem,4.6vw,3.25rem)] leading-tight font-semibold tracking-tight underline decoration-1 underline-offset-[0.2em] outline-paper hover:decoration-[3px]"
        >
          anjiltimsina1234@gmail.com
        </a>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="underline underline-offset-4 outline-paper hover:decoration-2"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
