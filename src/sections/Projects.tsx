import AssistantPreview from "../components/AssistantPreview";
import { useState } from "react";
import { projects } from "../constants/projects";
import { FiLock } from "react-icons/fi";
export default function Projects() {
  const [filter, setFilter] = useState("All");
  return (
    <section className="wrap" id="projects">
      <div className="heading">
        <h2>Projects</h2>
        <div className="row">
          {["All", ...new Set(projects.map((p) => p.category))].map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="cards">
        {projects
          .filter((p) => filter === "All" || p.category === filter)
          .map((p) => (
            <article key={p.title}>
              {p.image ? (
                <img
                  loading="lazy"
                  src={"/projects/" + p.image + ".png"}
                  alt=""
                />
              ) : (
                <AssistantPreview />
              )}
              <div className="copy">
                <b>{p.tech}</b>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="row">
                  {p.confidential && (
                    <small>
                      <FiLock className="inline" aria-hidden="true" />{" "}
                      Confidential · In progress
                      <br />
                      Code and demo are private.
                    </small>
                  )}
                  {p.github && <a href={p.github}>GitHub ↗</a>}
                  {p.demo && (
                    <a href={p.demo}>
                      {p.demo.startsWith("#")
                        ? "Thesis details ↓"
                        : "Live demo ↗"}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
      </div>
    </section>
  );
}
