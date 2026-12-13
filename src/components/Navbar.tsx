import { useState } from "react";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <nav
        className="wrap"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <a href="#home" className="brand pixel">
          <i className="heart" /> ZFS.
        </a>
        <div id="links" className={open ? "open" : ""}>
          {["Projects", "About", "Skills", "Experience"].map((s) => (
            <a key={s} href={"#" + s.toLowerCase()}>
              {s}
            </a>
          ))}
        </div>
        <a className="btn" href="#contact">
          Get in touch <FiArrowUpRight />
        </a>
        <button
          aria-expanded={open}
          aria-controls="links"
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>
    </header>
  );
}
