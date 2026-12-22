const groups = [
  {
    name: "Languages",
    items: "Python, SQL, JavaScript, HTML and CSS",
    proof: "Python runs all three projects",
  },
  {
    name: "LLM tooling",
    items: "LangGraph, LangChain, vector databases, retrieval pipelines, fine-tuning",
    proof: "LangGraph runs Blog Agent",
  },
  {
    name: "AI and ML",
    items: "LLMs, RAG, embeddings, prompt engineering, NLP, machine learning, deep learning",
    proof: "LLMs in Jachao and Blog Agent",
  },
  {
    name: "Backend",
    items: "FastAPI, REST APIs, PostgreSQL, SQLAlchemy, Redis, authentication",
    proof: "FastAPI and PostgreSQL in all three",
  },
  {
    name: "Infrastructure",
    items: "Docker, Docker Compose, Linux, Git and GitHub, Render, Vercel",
    proof: "Docker in Blog Agent and Food Delivery API",
  },
];

export default function Skills() {
  return (
    <section id="stack" className="wrap pb-20 sm:pb-28">
      <h2 className="title">Stack</h2>
      <dl className="mt-10 border-t border-ink">
        {groups.map((g) => (
          <div
            key={g.name}
            className="grid gap-x-8 gap-y-1 border-b border-line py-5 lg:grid-cols-[12rem_1fr_18rem] lg:items-baseline"
          >
            <dt className="font-semibold">{g.name}</dt>
            <dd className="text-2xl leading-snug">{g.items}</dd>
            <dd className="text-muted">{g.proof}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
