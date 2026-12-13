const groups = [
  ["Languages", "Python, TypeScript, JavaScript, C++, HTML, CSS"],
  ["Machine learning", "scikit-learn, TensorFlow, NLTK, pandas, NumPy"],
  ["Web development", "React, Flask, Streamlit, Tailwind CSS, Vite"],
  ["Data & tools", "PostgreSQL, SQLite, Firebase, Git, GitHub, Figma, VS Code"],
];
export default function Skills() {
  return (
    <section className="wrap" id="skills">
      <h2>Technical skills</h2>
      <div className="skills">
        {groups.map(([title, list]) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{list}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
