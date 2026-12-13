import { useState } from "react";
import { projects } from "../constants/projects";
import { FiHeart, FiUsers } from "react-icons/fi";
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
                <div className="art" aria-hidden="true">
                  {p.github ? <FiHeart /> : <FiUsers />}
                  <strong>{p.github ? "KNN" : "Gradient boosting"}</strong>
                </div>
              )}
              <div className="copy">
                <b>{p.tech}</b>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="row">
                  {p.github && <a href={p.github}>GitHub ↗</a>}
                  {p.demo && (
                    <a href={p.demo}>
                      {p.demo.startsWith("#")
                        ? "Thesis details ↓"
                        : "Live demo ↗"}
                    </a>
                  )}
                  {!p.github && !p.demo && <b>Work in progress</b>}
                </div>
              </div>
            </article>
          ))}
      </div>
    </section>
  );
}
