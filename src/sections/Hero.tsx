import { personal as p } from "../constants/personal";
import {
  FiArrowDown,
  FiDownload,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiMail,
} from "react-icons/fi";
export default function Hero() {
  return (
    <section id="home">
      <div className="wrap hero">
        <div>
          <a className="status" href="#experience">
            Currently interning
          </a>
          <h1 className="pixel">
            Hi, I’m <span>Zasia!</span>
          </h1>
          <h2>Machine Learning &amp; Web Developer</h2>
          <p>{p.description}</p>
          <div className="row">
            <a className="btn pink" href="#projects">
              View projects <FiArrowDown />
            </a>
            <a className="btn" download href={p.cv}>
              Download CV <FiDownload />
            </a>
          </div>
          <div className="row social">
            <a aria-label="GitHub" href={p.github}>
              <FiGithub />
            </a>
            <a aria-label="LinkedIn" href={p.linkedin}>
              <FiLinkedin />
            </a>
            <a aria-label="Email" href={"mailto:" + p.email}>
              <FiMail />
            </a>
            <small>
              <FiMapPin /> {p.location}
            </small>
          </div>
        </div>
        <figure>
          <div className="bar">
            <b>zasia.jpg</b>
            <span aria-hidden="true">− □ ×</span>
          </div>
          <img src="/zasia.jpg" alt={p.name} />
          <i className="heart" />
          <i className="spark" />
          <i className="spark second" />
        </figure>
      </div>
    </section>
  );
}
