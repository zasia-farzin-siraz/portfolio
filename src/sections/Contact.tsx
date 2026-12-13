import { personal as p } from "../constants/personal";
export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap">
        <h2>Get in touch</h2>
        <p>
          Interested in my work with AI or web development? Get in touch to
          discuss a project or opportunity.
        </p>
        <div className="row">
          <a className="btn pink" href={"mailto:" + p.email}>
            {p.email}
          </a>
          <a href={p.github}>GitHub ↗</a>
          <a href={p.linkedin}>LinkedIn ↗</a>
        </div>
      </div>
    </section>
  );
}
