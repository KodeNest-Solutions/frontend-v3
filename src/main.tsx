import React from "react";
import { createRoot } from "react-dom/client";
import { ClipboardList } from "lucide-react";
import "./styles.css";

type PersonSummary = {
  name: string;
  username: string;
  workedOn: string[];
  followUps: string[];
};

const people: PersonSummary[] = [
  {
    name: "Junhyeok Park",
    username: "junhyeok-park",
    workedOn: ["api-gateway: Added health and summary endpoints", "frontend-v3: Coordinated summary UI contract"],
    followUps: ["Review carryover PRs before Monday"],
  },
  {
    name: "Venkat Reddy",
    username: "venkat-r",
    workedOn: ["frontend-v3: Implemented dashboard card layout"],
    followUps: ["Confirm open PR review status"],
  },
  {
    name: "Ingrid Haugen",
    username: "ingrid-dev",
    workedOn: ["api-gateway: Reviewed integration surface"],
    followUps: ["Call out architecture blockers if any"],
  },
  {
    name: "Trần Thị Bích",
    username: "bich-tran-dev",
    workedOn: ["data-pipeline: Normalized activity events"],
    followUps: ["Confirm data pipeline carryover"],
  },
];

function App() {
  return (
    <main className="page">
      <section className="hero">
        <div className="icon"><ClipboardList size={28} /></div>
        <div>
          <p className="eyebrow">KodeNest Solutions</p>
          <h1>Weekly Team Standup Summary</h1>
          <p className="subtitle">Short GitHub-based summary. Not a ranking. Not surveillance.</p>
        </div>
      </section>

      <section className="grid">
        {people.map((person) => (
          <article className="card" key={person.username}>
            <div className="cardHeader">
              <h2>{person.name}</h2>
              <span>@{person.username}</span>
            </div>
            <h3>Worked on</h3>
            <ul>{person.workedOn.map((item) => <li key={item}>{item}</li>)}</ul>
            <h3>Follow-up</h3>
            <ul>{person.followUps.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </section>

      <footer>This report only reflects visible commits and PRs. Offline work is not captured.</footer>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
