"use client";

import { useEffect, useState } from "react";

/**
 * A walkthrough of the Blog Agent's real LangGraph graph.
 * Agent steps advance on a timer. "you" steps wait for a click, exactly
 * where the real graph calls interrupt(). Nothing here calls a model.
 */
type Step = {
  lane: "agent" | "you";
  label: [string, string];
  title: string;
  text: string;
  action?: string;
};

const steps: Step[] = [
  {
    lane: "agent",
    label: ["Read links", "and PDFs"],
    title: "Reading your references",
    text: "Any links and PDFs you attached go in first.",
  },
  {
    lane: "agent",
    label: ["Plan the", "sections"],
    title: "Planning the sections",
    text: "It proposes an outline. No research has started yet.",
  },
  {
    lane: "you",
    label: ["Approve", "the plan"],
    title: "Waiting for you: approve the plan",
    text: "In the app you can rename, reorder, add or remove sections here.",
    action: "Approve the plan",
  },
  {
    lane: "agent",
    label: ["Research", "in parallel"],
    title: "Researching every section at once",
    text: "One worker per section. If the sources are thin, that worker searches again.",
  },
  {
    lane: "agent",
    label: ["Write", "the draft"],
    title: "Writing the draft",
    text: "Sources are numbered, and every citation links back to one.",
  },
  {
    lane: "agent",
    label: ["Review its", "own work"],
    title: "Reviewing its own work",
    text: "The draft is checked and revised before you see it.",
  },
  {
    lane: "you",
    label: ["Mark up", "the draft"],
    title: "Waiting for you: review the draft",
    text: "Select a passage and ask for a change, or accept it as it is.",
    action: "Accept the draft",
  },
  {
    lane: "agent",
    label: ["Draw", "pictures"],
    title: "Drawing pictures",
    text: "Only if you added an image model. Otherwise the post stays text only.",
  },
  {
    lane: "you",
    label: ["Choose", "the output"],
    title: "Waiting for you: choose the output",
    text: "Post it to your own account, or keep the file.",
    action: "Post as a draft",
  },
  {
    lane: "agent",
    label: ["Export", "or post"],
    title: "Sending it out",
    text: "Finishing the run.",
  },
];

const IDLE = -1;
const DONE = steps.length;
const RESEARCH = 3;
const REVIEW = 6;
const OUTPUT = 8;

export default function AgentRun() {
  const [step, setStep] = useState(IDLE);
  const [revising, setRevising] = useState(false);
  const [download, setDownload] = useState(false);

  const current = steps[step];
  const working = revising || current?.lane === "agent";

  useEffect(() => {
    if (!working) return;
    const timer = setTimeout(() => {
      if (revising) setRevising(false);
      else setStep((s) => s + 1);
    }, 1300);
    return () => clearTimeout(timer);
  }, [step, revising, working]);

  let title = "It stops three times and waits for a person";
  let text = "Start a run and make the three decisions yourself.";
  let action = "Start a run";

  if (revising) {
    title = "Revising";
    text = "It changes only what you asked for, then comes back to you.";
  } else if (step === DONE) {
    title = download ? "Done. The file is yours." : "Done. The draft is waiting in your account.";
    text = download
      ? "Markdown and HTML are both available."
      : "It arrives as a draft on dev.to or WordPress, so publishing is still your call.";
    action = "Run it again";
  } else if (current) {
    title = current.title;
    text = current.text;
    action = current.action ?? "";
  }

  function next() {
    if (working) return;
    if (step === OUTPUT) setDownload(false);
    setStep(step === DONE ? 0 : step + 1);
  }

  return (
    <div className="mt-14">
      <Diagram step={step} revising={revising} vertical={false} />
      <Diagram step={step} revising={revising} vertical />
      <ol className="sr-only">
        {steps.map((s) => (
          <li key={s.title}>
            {s.lane === "you" ? "You: " : "Agent: "}
            {s.label.join(" ")}
          </li>
        ))}
      </ol>

      <div className="mt-8 flex flex-col justify-between gap-6 border-t border-ink pt-6 md:flex-row md:items-center">
        <div aria-live="polite" className="min-h-[7rem] md:min-h-[4rem]">
          <p className="text-2xl leading-tight font-semibold">{title}</p>
          <p className="mt-1.5 text-muted">{text}</p>
        </div>

        <div className="flex min-h-[3.25rem] shrink-0 flex-wrap items-center gap-x-6 gap-y-3 md:flex-row-reverse">
          {/* Stays mounted while the agent works, so keyboard focus is never lost */}
          <button
            type="button"
            onClick={next}
            aria-disabled={working}
            className={`min-w-44 px-6 py-3 font-semibold ${
              working
                ? "cursor-default bg-line text-muted"
                : current
                  ? "bg-roof text-paper hover:brightness-90"
                  : "bg-window text-paper hover:bg-window-dark"
            }`}
          >
            {working ? "Working" : action}
          </button>
          {step === REVIEW && !revising && (
            <button type="button" className="link" onClick={() => setRevising(true)}>
              Ask for a change
            </button>
          )}
          {step === OUTPUT && (
            <button
              type="button"
              className="link"
              onClick={() => {
                setDownload(true);
                setStep(OUTPUT + 1);
              }}
            >
              Download the file
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

type Point = { x: number; y: number };

/** Two lanes, agent and you. Runs left to right on desktop, top to bottom on phones. */
function Diagram({
  step,
  revising,
  vertical,
}: {
  step: number;
  revising: boolean;
  vertical: boolean;
}) {
  const at = (i: number): Point => {
    const you = steps[i].lane === "you";
    return vertical
      ? { x: you ? 190 : 26, y: 62 + i * 54 }
      : { x: 118 + i * 107, y: you ? 176 : 84 };
  };

  // The research step is three workers side by side, everything else is one node.
  const nodes = (i: number): Point[] => {
    const p = at(i);
    if (i !== RESEARCH) return [p];
    return [-18, 0, 18].map((d) =>
      vertical ? { x: p.x + d + 4, y: p.y } : { x: p.x, y: p.y + d },
    );
  };

  const curve = (a: Point, b: Point) => {
    if (vertical) {
      const m = (a.y + b.y) / 2;
      return `M${a.x} ${a.y}C${a.x} ${m} ${b.x} ${m} ${b.x} ${b.y}`;
    }
    const m = (a.x + b.x) / 2;
    return `M${a.x} ${a.y}C${m} ${a.y} ${m} ${b.y} ${b.x} ${b.y}`;
  };

  return (
    <svg
      aria-hidden
      viewBox={vertical ? "0 0 340 580" : "0 0 1140 250"}
      className={vertical ? "mx-auto w-full max-w-md lg:hidden" : "hidden w-full lg:block"}
    >
      {vertical ? (
        <>
          <text x="6" y="22" className="fill-muted text-[16px]">Agent</text>
          <text x="180" y="22" className="fill-roof text-[16px]">You</text>
        </>
      ) : (
        <>
          <text x="0" y="90" className="fill-muted text-[17px]">Agent</text>
          <text x="0" y="182" className="fill-roof text-[17px]">You</text>
          <line x1="0" x2="1140" y1="130" y2="130" className="stroke-line" />
        </>
      )}

      {steps.slice(1).flatMap((_, i) =>
        nodes(i).flatMap((a, ai) =>
          nodes(i + 1).map((b, bi) => (
            <g key={`${i}-${ai}-${bi}`} fill="none" strokeWidth="2.5">
              <path d={curve(a, b)} className="stroke-[#a9c0c8]" />
              <path
                d={curve(a, b)}
                pathLength={1}
                strokeDasharray="1 1"
                strokeDashoffset={step > i ? 0 : 1}
                className={`stroke-window transition-[stroke-dashoffset] ease-out ${
                  step > i ? "duration-500" : "opacity-0 duration-0"
                }`}
              />
            </g>
          )),
        ),
      )}

      {steps.map((s, i) => {
        const p = at(i);
        const you = s.lane === "you";
        const active = step === i;
        const reached = step >= i;
        const tone = you ? "stroke-roof" : "stroke-window";
        const fill = reached ? (you ? "fill-roof" : "fill-window") : "fill-paper";

        return (
          <g key={s.title}>
            {active && !revising && i !== RESEARCH && (
              <circle cx={p.x} cy={p.y} r="17" fill="none" strokeWidth="2" className={tone} />
            )}
            {nodes(i).map((n) =>
              you ? (
                <rect
                  key={n.y}
                  x={n.x - 9}
                  y={n.y - 9}
                  width="18"
                  height="18"
                  strokeWidth="2.5"
                  className={`${tone} ${fill}`}
                />
              ) : (
                <circle
                  key={`${n.x}-${n.y}`}
                  cx={n.x}
                  cy={n.y}
                  r={i === RESEARCH ? 6 : 9}
                  strokeWidth="2.5"
                  className={`${tone} ${fill}`}
                />
              ),
            )}

            {vertical ? (
              <text
                x={p.x + (i === RESEARCH ? 42 : 26)}
                y={p.y + 5}
                className={`text-[16px] ${active ? "fill-ink font-semibold" : "fill-ink"}`}
              >
                {s.label.join(" ")}
              </text>
            ) : (
              <text
                textAnchor="middle"
                className={`text-[16px] ${active ? "fill-ink font-semibold" : "fill-ink"}`}
              >
                <tspan x={p.x} y={you ? p.y + 38 : 28}>{s.label[0]}</tspan>
                <tspan x={p.x} dy="19">{s.label[1]}</tspan>
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
