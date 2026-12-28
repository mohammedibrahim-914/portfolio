"use client";

import { useState, type FormEvent } from "react";
import { portfolio } from "@/data/portfolio";

type TerminalEntry = {
  id: number;
  command: string;
  lines: string[];
};

const QUICK_COMMANDS = ["whoami", "projects", "stack", "research", "contact"] as const;

function runCommand(raw: string): string[] {
  const cmd = raw.trim().toLowerCase();
  switch (cmd) {
    case "whoami":
      return [
        `${portfolio.name} — CS Engineering @ Presidency University`,
        `Focus: Full-stack products, workflow engines & applied AI`,
        `Location: ${portfolio.location} · Expected Grad: 2028`,
      ];
    case "projects":
    case "ls":
    case "ls projects":
      return portfolio.projects.map(
        (p) => `${p.number}  ${p.name.padEnd(14, " ")} [${p.status}]  ${p.stack.join(", ")}`
      );
    case "stack":
    case "skills":
      return [
        "Languages   : Python, TypeScript, JavaScript, SQL",
        "Frameworks  : Next.js, React, FastAPI",
        "Data        : PostgreSQL, SQLite, SQLAlchemy",
        "Tooling     : Git, GitHub, Linux, Shell, VS Code",
      ];
    case "research":
      return [
        `Paper: ${portfolio.research.title}`,
        `Venue: ${portfolio.research.venue} · ${portfolio.research.date}`,
        `Status: ${portfolio.research.status} (MS #${portfolio.research.manuscript})`,
      ];
    case "contact":
      return [
        `Email  : ${portfolio.email}`,
        `GitHub : ${portfolio.github}`,
        `LinkedIn: ${portfolio.linkedin}`,
      ];
    case "help":
      return [
        "Available commands:",
        "  whoami     — quick profile summary",
        "  projects   — list featured builds",
        "  stack      — languages, frameworks & infra",
        "  research   — accepted conference paper",
        "  contact    — email & social links",
        "  clear      — reset terminal output",
      ];
    case "date":
      return [new Date().toUTCString()];
    default:
      return [`command not found: ${raw.trim()}  (try "help")`];
  }
}

export function HeroTerminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      id: 1,
      command: "whoami",
      lines: [
        `${portfolio.name} · AI Software Builder`,
        `B.E. Computer Science @ Presidency University`,
        `Shipping full-stack apps, workflow OS & AI prototypes`,
      ],
    },
    {
      id: 2,
      command: "cat status.json",
      lines: [
        `{ "openTo": "internships & collabs", "paper": "NQComp 2027" }`,
      ],
    },
  ]);

  const execute = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    if (trimmed.toLowerCase() === "clear") {
      setHistory([]);
      setInput("");
      return;
    }
    const next: TerminalEntry = {
      id: Date.now() + Math.random(),
      command: trimmed,
      lines: runCommand(trimmed),
    };
    setHistory((prev) => [...prev.slice(-4), next]);
    setInput("");
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    execute(input);
  };

  return (
    <div className="hero-terminal" aria-label="Interactive developer terminal">
      <div className="terminal-chrome">
        <div className="terminal-dots" aria-hidden="true">
          <span className="dot-red" />
          <span className="dot-yellow" />
          <span className="dot-green" />
        </div>
        <span className="terminal-title">mohammed@portfolio:~</span>
        <span className="terminal-badge">zsh</span>
      </div>

      <div className="terminal-body" role="log" aria-live="polite">
        {history.map((entry) => (
          <div className="terminal-entry" key={entry.id}>
            <div className="terminal-cmd">
              <span className="prompt-arrow">❯</span>
              <span>{entry.command}</span>
            </div>
            <div className="terminal-out">
              {entry.lines.map((line, i) => (
                <div key={`${entry.id}-${i}`}>{line}</div>
              ))}
            </div>
          </div>
        ))}

        <form className="terminal-input-row" onSubmit={handleSubmit}>
          <span className="prompt-arrow" aria-hidden="true">❯</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type a command (e.g. help)"
            aria-label="Terminal command input"
            autoComplete="off"
            spellCheck={false}
          />
        </form>
      </div>

      <div className="terminal-quick" aria-label="Quick terminal commands">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            type="button"
            key={cmd}
            onClick={() => execute(cmd)}
            className="terminal-chip"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
