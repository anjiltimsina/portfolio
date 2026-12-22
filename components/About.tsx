const background = [
  {
    title: "Computer Engineering, B.E.",
    text: "Pulchowk Campus, Institute of Engineering. In progress.",
  },
  {
    title: "Building Jachao",
    text: "An AI health platform for Nepali users, from architecture to deployment.",
  },
  {
    title: "Backend development",
    text: "Production APIs with FastAPI, PostgreSQL and Docker.",
  },
  {
    title: "AI and ML work",
    text: "LLM pipelines, RAG systems and computer vision, taken through to deployment.",
  },
];

export default function About() {
  return (
    <section id="about" className="border-t border-line">
      <div className="wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="title">About</h2>
          <div className="mt-6 max-w-[36rem] space-y-5 text-xl leading-normal">
            <p>
              I got into AI because I wanted to build software that solves real problems,
              not just demo projects. What held my interest was everything around the
              model: how it works with an API, a database and a deployment to become
              something people use.
            </p>
            <p>
              These days I spend my time on FastAPI backends, LLM applications and RAG
              systems. I care that they are solid, and that they are useful to the people
              who end up depending on them.
            </p>
          </div>
        </div>

        <ul className="self-end border-t border-ink">
          {background.map((b) => (
            <li key={b.title} className="border-b border-line py-4">
              <h3 className="font-semibold">{b.title}</h3>
              <p className="text-muted">{b.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
