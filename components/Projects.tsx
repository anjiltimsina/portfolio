import AgentRun from "./AgentRun";

type Link = { label: string; href: string };

const jachaoModules = [
  ["Symptom assessment", "Describe what you feel and get possible causes and next steps."],
  ["Lab reports", "Photograph or upload a report. OCR reads it, the model explains it."],
  ["First aid", "Chat guidance for the minutes before help arrives."],
  ["Menstrual wellness", "Cycle tracking with advice for each phase."],
];

function Links({ items }: { items: Link[] }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-2">
      {items.map((l) => (
        <li key={l.href}>
          <a href={l.href} className="link">
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function BuiltWith({ children }: { children: string }) {
  return (
    <p className="mt-6 text-muted">
      <span className="font-semibold text-ink">Built with</span> {children}
    </p>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-label="Projects">
      <article id="jachao" className="wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="title">Jachao</h2>
          <p className="mt-5 max-w-[34rem] text-xl leading-normal">
            An AI health platform for people in Nepal. It is live on the web and on
            Google Play, with several health modules running today.
          </p>
          <BuiltWith>
            FastAPI, Gemini, prompt engineering, OCR, PostgreSQL and AI workflow
            orchestration.
          </BuiltWith>
          <Links
            items={[
              { label: "Visit jachaoo.com", href: "https://www.jachaoo.com/" },
              {
                label: "Get it on Google Play",
                href: "https://play.google.com/store/apps/details?id=com.jachao.app&hl=en",
              },
            ]}
          />
        </div>

        <dl className="self-end border-t border-ink">
          {jachaoModules.map(([name, text]) => (
            <div
              key={name}
              className="grid gap-x-6 border-b border-line py-4 sm:grid-cols-[11rem_1fr]"
            >
              <dt className="font-semibold">{name}</dt>
              <dd className="text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </article>

      <article id="blog-agent" className="bg-mist py-20 sm:py-28">
        <div className="wrap">
          <div className="grid gap-x-20 gap-y-6 lg:grid-cols-2">
            <div>
              <h2 className="title">Blog Agent</h2>
              <p className="mt-5 max-w-[34rem] text-xl leading-normal">
                Give it a topic. It plans, researches every section in parallel, writes
                a cited draft and posts it to your own dev.to or WordPress. It never
                gets past a decision without you.
              </p>
            </div>
            <div className="lg:pt-3">
              <p className="max-w-[34rem] text-muted">
                The agent is a LangGraph state graph. Each step is saved to Postgres, so
                a run survives a server restart and picks up where it stopped. Users
                bring their own Claude, Gemini, OpenAI or Cerebras key, stored encrypted.
              </p>
              <BuiltWith>
                LangGraph, LangChain, FastAPI, PostgreSQL, Tavily, React, TypeScript and
                Docker.
              </BuiltWith>
              <Links
                items={[
                  {
                    label: "Open the app",
                    href: "https://blog-generating-and-publishing-agent-1.onrender.com",
                  },
                  {
                    label: "Read the code",
                    href: "https://github.com/anjiltimsina/Blog_Generating_and_Publishing_Agent",
                  },
                  {
                    label: "API docs",
                    href: "https://blog-generating-and-publishing-agent.onrender.com/docs",
                  },
                ]}
              />
            </div>
          </div>

          <AgentRun />
        </div>
      </article>

      <article
        id="food-delivery"
        className="wrap grid gap-x-20 gap-y-6 py-20 sm:py-28 lg:grid-cols-2"
      >
        <h2 className="title">Food Delivery API</h2>
        <div>
          <p className="max-w-[34rem] text-xl leading-normal">
            A REST backend for a food delivery platform: accounts, restaurants, menus and
            orders, with access decided by each user&rsquo;s role.
          </p>
          <BuiltWith>
            FastAPI, PostgreSQL, SQLAlchemy, JWT authentication and Docker.
          </BuiltWith>
          <Links
            items={[
              {
                label: "Try the live API docs",
                href: "https://food-delivery-api-y0jq.onrender.com/docs",
              },
              {
                label: "Read the code",
                href: "https://github.com/anjiltimsina/food-delivery-api",
              },
            ]}
          />
        </div>
      </article>
    </section>
  );
}
