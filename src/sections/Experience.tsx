const items = [
  [
    "15 August 2026 – Present",
    "Intern · Sonali Intellect Limited",
    "Research & Development department. Scheduled to finish on 15 February 2027.",
  ],
  [
    "May 2026",
    "Undergraduate thesis · BRAC University",
    "Combined extended LSTM and CNN layers to estimate ICU mortality risk from MIMIC-III and MIMIC-IV records. The model reached about 91% accuracy in my thesis evaluation.",
  ],
  [
    "2025 – 2026",
    "Team development · LifeLine",
    "Worked in an Agile team to build authentication, community events and location-based resource matching with React, Flask and Google Maps.",
  ],
  [
    "2022 – 2026",
    "BSc in Computer Science and Engineering",
    "BRAC University · Coursework included artificial intelligence, databases, software engineering and human-computer interaction.",
  ],
  [
    "Team project",
    "Gesture-controlled robotic vehicle",
    "Programmed Arduino and STM32 microcontrollers with teammates to turn hand gestures into steering commands in real time.",
  ],
];
export default function Experience() {
  return (
    <section className="wrap split" id="experience">
      <h2>Experience &amp; education</h2>
      <div>
        {items.map(([date, title, body]) => (
          <article key={title}>
            <b>{date}</b>
            <h3>{title}</h3>
            {body && <p>{body}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}
