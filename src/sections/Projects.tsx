import { useRef, useState } from "react";
import { projects } from "../constants/projects";
import { FiLock, FiMaximize2, FiX } from "react-icons/fi";

type Project = (typeof projects)[number];
function ProjectCopy({ p }: { p: Project }) {
  return (
    <div className="copy">
      <b>{p.tech}</b>
      <h3>{p.title}</h3>
      <p>{p.description}</p>
      <div className="row">
        {p.confidential && (
          <small>
            <FiLock className="inline" aria-hidden="true" /> Confidential · In
            progress
            <br />
            Code and demo are private.
          </small>
        )}
        {p.github && <a href={p.github}>GitHub ↗</a>}
        {p.demo && (
          <a href={p.demo}>
            {p.demo.startsWith("#") ? "Thesis details ↓" : "Live demo ↗"}
          </a>
        )}
      </div>
    </div>
  );
}
export default function Projects() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Project>();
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
              <button
                className="expand"
                aria-label={"Expand " + p.title}
                aria-haspopup="dialog"
                onClick={() => {
                  setSelected(p);
                  dialog.current?.showModal();
                }}
              >
                <FiMaximize2 />
              </button>
              <img
                loading="lazy"
                src={"/projects/" + p.image + ".png"}
                alt={p.title + " interface"}
              />
              <ProjectCopy p={p} />
            </article>
          ))}
      </div>
      <dialog
        ref={dialog}
        aria-label={selected?.title}
        onClose={() => setSelected(undefined)}
        onClick={(e) => {
          if (
            e.target === e.currentTarget ||
            (e.target as Element).closest('a[href^="#"]')
          )
            dialog.current?.close();
        }}
      >
        <div className="detail">
          <div className="detail-bar">
            {selected && (
              <a
                href={"/projects/" + selected.image + ".png"}
                target="_blank"
                rel="noopener noreferrer"
              >
                Full-size image ↗
              </a>
            )}
            <button
              aria-label="Close project"
              onClick={() => dialog.current?.close()}
            >
              <FiX />
            </button>
          </div>
          {selected && (
            <>
              <img
                src={"/projects/" + selected.image + ".png"}
                alt={selected.title + " interface"}
              />
              <ProjectCopy p={selected} />
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}
